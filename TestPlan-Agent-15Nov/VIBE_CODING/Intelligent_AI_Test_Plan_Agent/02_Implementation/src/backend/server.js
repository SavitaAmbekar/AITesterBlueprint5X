const path = require("path");
const express = require("express");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

const app = express();
app.use(express.json({ limit: "1mb" }));

const {
  PORT = 3000
} = process.env;

function configFor(req) {
  const config = req.body?.config || {};
  return {
    JIRA_BASE_URL: config.JIRA_BASE_URL || process.env.JIRA_BASE_URL || "",
    JIRA_EMAIL: config.JIRA_EMAIL || process.env.JIRA_EMAIL || "",
    JIRA_TOKEN: config.JIRA_TOKEN || process.env.JIRA_TOKEN || "",
    GROQ_API_KEY: config.GROQ_API_KEY || process.env.GROQ_API_KEY || "",
    GROQ_MODEL: config.GROQ_MODEL || process.env.GROQ_MODEL || "openai/gpt-oss-120b",
    OLLAMA_URL: config.OLLAMA_URL || process.env.OLLAMA_URL || "http://localhost:11434",
    OLLAMA_MODEL: config.OLLAMA_MODEL || process.env.OLLAMA_MODEL || "llama3.1"
  };
}

app.get("/api/settings", (req, res) => {
  res.json({
    jiraEmail: process.env.JIRA_EMAIL || "",
    jiraUrl: process.env.JIRA_BASE_URL || "",
    ollamaUrl: process.env.OLLAMA_URL || "http://localhost:11434",
    ollamaModel: process.env.OLLAMA_MODEL || "llama3.1"
  });
});

function jiraHeaders(config) {
  return {
    Authorization: "Basic " + Buffer.from(`${config.JIRA_EMAIL}:${config.JIRA_TOKEN}`).toString("base64"),
    Accept: "application/json"
  };
}

function adfToText(value) {
  if (typeof value === "string") return value;
  if (!value) return "";
  if (Array.isArray(value)) return value.map(adfToText).filter(Boolean).join("\n");
  if (value.text) return value.text;
  return adfToText(value.content);
}

app.post("/api/test/jira", async (req, res) => {
  const config = configFor(req);
  if (!config.JIRA_BASE_URL || !config.JIRA_EMAIL || !config.JIRA_TOKEN) {
    return res.status(400).json({ error: "JIRA configuration is missing." });
  }
  try {
    const response = await fetch(`${config.JIRA_BASE_URL.replace(/\/$/, "")}/rest/api/3/myself`, { headers: jiraHeaders(config) });
    if (!response.ok) throw new Error(`Jira returned ${response.status}`);
    res.json({ message: "Jira connection successful." });
  } catch (error) {
    res.status(502).json({ error: `Jira connection failed: ${error.message}` });
  }
});

app.post("/api/test/llm", async (req, res) => {
  const config = configFor(req);
  if (!config.GROQ_API_KEY) return res.status(400).json({ error: "Groq API key is missing." });
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${config.GROQ_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: config.GROQ_MODEL, messages: [{ role: "user", content: "Reply OK" }], temperature: 0, max_tokens: 5 })
    });
    if (!response.ok) throw new Error(`Groq returned ${response.status}`);
    res.json({ message: "Groq connection successful." });
  } catch (error) {
    res.status(502).json({ error: `Groq connection failed: ${error.message}` });
  }
});

app.post("/api/test/ollama", async (req, res) => {
  const config = configFor(req);
  if (process.env.VERCEL) {
    return res.status(400).json({ error: "Ollama at localhost is only reachable when running the app locally. Use Groq on Vercel." });
  }
  const baseUrl = String(req.body.url || config.OLLAMA_URL).replace(/\/$/, "");
  try {
    const response = await fetch(`${baseUrl}/api/tags`);
    if (!response.ok) throw new Error(`Ollama returned ${response.status}`);
    res.json({ message: "Ollama connection successful." });
  } catch (error) {
    res.status(502).json({ error: `Ollama connection failed: ${error.message}` });
  }
});

app.post("/api/generate", async (req, res) => {
  const config = configFor(req);
  const issueKey = String(req.body.issueKey || "").trim().toUpperCase();
  if (!/^[A-Z][A-Z0-9]*-[1-9][0-9]*$/.test(issueKey)) {
    return res.status(400).json({ error: "Enter a valid Jira issue ID, for example QA-123." });
  }
  if (!config.JIRA_BASE_URL || !config.JIRA_EMAIL || !config.JIRA_TOKEN) {
    return res.status(400).json({ error: "JIRA configuration is missing." });
  }
  if (!config.GROQ_API_KEY) {
    return res.status(400).json({ error: "Groq API configuration is missing." });
  }

  try {
    const jiraUrl = `${config.JIRA_BASE_URL.replace(/\/$/, "")}/rest/api/3/issue/${encodeURIComponent(issueKey)}?fields=summary,description,labels,issuetype,status,priority,assignee`;
    const jiraResponse = await fetch(jiraUrl, { headers: jiraHeaders(config) });
    if (jiraResponse.status === 404) return res.status(404).json({ error: `Jira issue ${issueKey} was not found or is not accessible.` });
    if (jiraResponse.status === 401 || jiraResponse.status === 403) return res.status(jiraResponse.status).json({ error: "Jira authentication or permission failed." });
    if (!jiraResponse.ok) throw new Error(`Jira returned ${jiraResponse.status}`);

    const issue = await jiraResponse.json();
    const fields = issue.fields || {};
    const source = {
      issueKey,
      title: (fields.summary || "Insufficient information to determine.").slice(0, 500),
      description: (adfToText(fields.description) || "Insufficient information to determine.").slice(0, 4000),
      issueType: fields.issuetype?.name || "Insufficient information to determine.",
      status: fields.status?.name || "Insufficient information to determine.",
      priority: fields.priority?.name || "Insufficient information to determine.",
      labels: fields.labels || []
    };

    const template = `# Test Plan — ${issueKey}: ${source.title}
> Status: **DRAFT — pending human review.** Not approved until a QA owner signs off.
## 1. Scope & Objectives
- **In scope:**
- **Out of scope:**
- **Objective:** what "tested" means for this ticket.
## 2. Gaps & Questions for the author
| # | Area | Finding (⚠️/❌) | Question to author |
|---|------|----------------|--------------------|
| 1 |      |                |                    |
## 3. Test Scenarios
| ID | Priority | Type (pos/neg/boundary) | Scenario | Maps to (AC / gap) |
|----|----------|-------------------------|----------|--------------------|
| TS-1 | P0 |                       |          |                    |
## 4. Test Data & Environment
- **Data:**
- **Environment / flags:**
- **Roles / permissions:**
## 5. Risks & Assumptions
- **Assumptions made:**
- **Risks:**
## 6. Entry / Exit criteria
- **Entry:**
- **Exit:**
## 7. Resource Allocation
## 8. Timelines, Sprint Details
---
## HUMAN REVIEW GATE
- **I assumed:** …
- **I could not confirm:** …
- **Open questions blocking sign-off:** …
- **Approve, or edit, before I write test cases / automation.**`;

    const aiResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${config.GROQ_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: config.GROQ_MODEL,
        temperature: 0,
        messages: [
          { role: "system", content: "You are a QA test plan architect. Use only supplied Jira data. Keep the exact section names and order of the supplied template. If missing, use exactly: Insufficient information to determine. Label proposals. Never invent requirements." },
          { role: "user", content: `Fill this exact template using this Jira source. Source: ${JSON.stringify(source)}\nTemplate:\n${template}` }
        ]
      })
    });
    if (!aiResponse.ok) throw new Error(`Groq returned ${aiResponse.status}`);
    const ai = await aiResponse.json();
    const markdown = ai.choices?.[0]?.message?.content;
    if (!markdown) throw new Error("The AI provider returned no test plan.");

    const html = markdown
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/^### (.*)$/gm, "<h3>$1</h3>")
      .replace(/^## (.*)$/gm, "<h2>$1</h2>")
      .replace(/^# (.*)$/gm, "<h1>$1</h1>")
      .replace(/^\|(.+)$/gm, (row) => `<tr>${row.split("|").slice(1, -1).map(v => `<td>${v.trim()}</td>`).join("")}</tr>`)
      .replace(/<\/tr>\n<tr>/g, "</tr><tr>")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
    res.json({ plan: html });
  } catch (error) {
    res.status(502).json({ error: `Test plan generation failed: ${error.message}` });
  }
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  res.status(error.status === 400 ? 400 : 500).json({
    error: error.status === 400 ? "Request body must be valid JSON." : "Request failed."
  });
});

app.use(express.static(path.resolve(__dirname, "../../dist")));
app.use((req, res, next) => {
  if (req.method === "GET" && !req.path.startsWith("/api/")) {
    return res.sendFile(path.resolve(__dirname, "../../dist/index.html"));
  }
  next();
});

if (require.main === module) app.listen(PORT, () => console.log(`App running at http://localhost:${PORT}`));

module.exports = app;
