import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

async function responseData(response) {
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : { error: `API returned an empty response (${response.status}).` };
  } catch {
    return { error: `API returned a non-JSON response (${response.status}). Check the Vercel API deployment.` };
  }
}

function App() {
  const [page, setPage] = useState("main");
  const [issue, setIssue] = useState("");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [jira, setJira] = useState({ token: "", email: "", url: "" });
  const [groqKey, setGroqKey] = useState("");
  const [ollama, setOllama] = useState({ url: "http://localhost:11434", model: "llama3.1" });
  const [envConfig, setEnvConfig] = useState({});
  const [configMessage, setConfigMessage] = useState("");

  useEffect(() => {
    fetch("/api/settings")
      .then((response) => response.json())
      .then((data) => {
        setJira({ token: "", email: data.jiraEmail || "", url: data.jiraUrl || "" });
        setOllama({ url: data.ollamaUrl || "http://localhost:11434", model: data.ollamaModel || "llama3.1" });
      })
      .catch(() => {});
  }, []);

  async function loadEnvFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    const values = {};
    const allowed = ["JIRA_BASE_URL", "JIRA_EMAIL", "JIRA_TOKEN", "GROQ_API_KEY", "GROQ_MODEL", "OLLAMA_URL", "OLLAMA_MODEL"];
    (await file.text()).split(/\r?\n/).forEach((line) => {
      const match = line.match(/^\s*(?:export\s+)?([A-Z][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
      if (match && allowed.includes(match[1])) values[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2");
    });
    setEnvConfig(values);
    setJira({ token: values.JIRA_TOKEN || "", email: values.JIRA_EMAIL || jira.email, url: values.JIRA_BASE_URL || jira.url });
    setGroqKey(values.GROQ_API_KEY || "");
    setOllama({ url: values.OLLAMA_URL || ollama.url, model: values.OLLAMA_MODEL || ollama.model });
    setConfigMessage("Configuration loaded in this page only; it is not saved.");
  }

  function requestConfig() {
    return {
      ...envConfig,
      JIRA_TOKEN: jira.token,
      JIRA_EMAIL: jira.email,
      JIRA_BASE_URL: jira.url,
      GROQ_API_KEY: groqKey,
      OLLAMA_URL: ollama.url,
      OLLAMA_MODEL: ollama.model
    };
  }

  async function generate() {
    if (loading) return;
    setError("");
    setPlan("");
    setLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ issueKey: issue, config: requestConfig() })
      });
      const data = await responseData(response);
      if (!response.ok) throw new Error(data.error || "Generation failed");
      setPlan(data.plan);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function test(type) {
    setStatus("Testing...");
    try {
      const response = await fetch(`/api/test/${type}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...ollama, config: requestConfig() })
      });
      const data = await responseData(response);
      setStatus(response.ok ? data.message : data.error);
    } catch (err) {
      setStatus(err.message);
    }
  }

  return (
    <main className="shell">
      <section className="panel main-panel">
        <h1>Main page</h1>
        <div className="reply-box">
          {loading ? <p>Generating test plan...</p> :
            error ? <p className="error">{error}</p> :
            plan ? <div className="markdown" dangerouslySetInnerHTML={{ __html: plan }} /> :
            <p>Reply with Test Plan</p>}
        </div>
        <div className="prompt-row">
          <input
            value={issue}
            onChange={(event) => setIssue(event.target.value)}
            placeholder="Prompt (JIRA Ticket)"
            disabled={loading}
            onKeyDown={(event) => event.key === "Enter" && generate()}
          />
          <button onClick={generate} disabled={loading}>Generate</button>
        </div>
        <button className="nav" onClick={() => setPage(page === "main" ? "settings" : "main")}>
          {page === "main" ? "Open Settings" : "Main page"}
        </button>
      </section>

      {page === "settings" && (
        <section className="panel settings-panel">
          <h1>Settings</h1>
          <div className="settings-card env-upload">
            <h2>Load configuration</h2>
            <label htmlFor="env-file">Choose an .env file</label>
            <input id="env-file" type="file" accept=".env,text/plain" onChange={loadEnvFile} />
            <small>Values stay in this page's memory and are sent only when you test or generate. Reloading clears them.</small>
            {configMessage && <p className="status">{configMessage}</p>}
          </div>
          <div className="settings-card">
            <h2>JIRA Connection</h2>
            <label>Token</label>
            <input type="password" placeholder={jira.token ? "Saved token" : "saved on server (leave blank to keep)"}
              value={jira.token} onChange={(event) => setJira({ ...jira, token: event.target.value })} />
            <label>Email</label>
            <input value={jira.email} onChange={(event) => setJira({ ...jira, email: event.target.value })} />
            <label>URL</label>
            <input value={jira.url} onChange={(event) => setJira({ ...jira, url: event.target.value })} />
            <button onClick={() => test("jira")}>Test Connection</button>
          </div>
          <div className="settings-card">
            <h2>LLM Configuration</h2>
            <div className="llm-section">
              <p><b>1.</b> Ollama Connection</p>
              <input aria-label="Ollama URL" value={ollama.url}
                onChange={(event) => setOllama({ ...ollama, url: event.target.value })} />
              <label>Model: <input aria-label="Ollama model" value={ollama.model}
                onChange={(event) => setOllama({ ...ollama, model: event.target.value })} /></label>
              <button onClick={() => test("ollama")}>Test Ollama</button>
            </div>
            <div className="llm-section">
              <p><b>2.</b> <a href="https://groq.com" target="_blank">Groq.com</a> (API Key)</p>
              <input type="password" aria-label="Groq API Key" value={groqKey}
                onChange={(event) => setGroqKey(event.target.value)} placeholder="saved on server" />
              <button onClick={() => test("llm")}>Test Groq.com</button>
            </div>
          </div>
          {status && <p className="status">{status}</p>}
        </section>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
