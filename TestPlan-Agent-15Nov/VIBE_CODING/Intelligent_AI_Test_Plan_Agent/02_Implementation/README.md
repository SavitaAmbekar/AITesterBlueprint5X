# AI Test Plan Generator

A small React and Express application that retrieves a Jira issue and creates a draft test plan using the supplied template and Groq. The plan is a draft and requires human review.

## What was done with Vibe Coding

1. **Reviewed the inputs**
   - Read the Jira/Groq configuration from the parent `.env` file without putting values in source code.
   - Reviewed the supplied UI sketch, test-plan template, and RICEPOT planning material.
2. **Defined the implementation prompt**
   - Used the role, instructions, context, example, parameters, output, and tone structure.
   - Required exact template sections, traceability to Jira, explicit treatment of missing information, and a human review gate.
   - The prompt used for the work is `Prompt_Test_Plan_Creater.md`.
3. **Implemented the application**
   - React frontend for Jira issue entry, generated plan display, and settings.
   - Express backend for Jira read-only issue retrieval and Groq generation.
   - Vercel function entry point and routing configuration.
4. **Added configuration handling**
   - Local development can read the parent `.env`.
   - Settings accepts configuration values or an `.env` file. Only Jira, Groq, and Ollama configuration names are accepted from the file.
   - Uploaded values remain in page memory, are sent with actions, and are not saved to browser storage. Reloading clears them.
5. **Built and tried the workflow**
   - The production frontend build completed.
   - Jira and Groq connection tests succeeded during local checks.
   - A draft plan was generated for `SCRUM-6` in the local UI and shown in the shared demo screenshot.
   - Vercel deployment has **not** been performed.

## Project layout

```text
02_Implementation/
├── api/                   Vercel serverless routes for each API endpoint
├── src/
│   ├── backend/server.js  Express API, Jira retrieval, Groq generation
│   └── frontend/          React UI, styles, and HTML entry
├── Prompt_Test_Plan_Creater.md
├── package.json
├── vercel.json
└── README.md
```

The test plan follows the supplied sections: Scope & Objectives; Gaps & Questions for the author; Test Scenarios; Test Data & Environment; Risks & Assumptions; Entry / Exit criteria; Resource Allocation; Timelines, Sprint Details; and the Human Review Gate.

## Prerequisites

- Node.js `^20.19.0` or `>=22.12.0`.
- npm.
- Jira credentials with permission to read the demo issue.
- A Groq API key and a model available to that key.

## Configure credentials

For local development, the backend reads the `.env` file in the parent `Intelligent_AI_Test_Plan_Agent` folder. It recognizes:

| Variable | Required | Purpose |
|---|---:|---|
| `JIRA_BASE_URL` | Yes | Jira site URL |
| `JIRA_EMAIL` | Yes | Jira account email |
| `JIRA_TOKEN` | Yes | Jira API token |
| `GROQ_API_KEY` | Yes | Groq API key |
| `GROQ_MODEL` | No | Groq model; defaults to `openai/gpt-oss-120b` |
| `OLLAMA_URL` | No | Local Ollama URL; defaults to `http://localhost:11434` |
| `OLLAMA_MODEL` | No | Displayed/tested Ollama model; defaults to `llama3.1` |
| `PORT` | No | Local server port; defaults to `3000` |

Never put real credentials in this README, source files, screenshots, or commits. The `.env` file is ignored by Git. Credentials entered in Settings are not persisted by the app, but they are sent to this app's backend when testing or generating. Jira and Groq credentials are then used with those providers to perform the requested operations. Do not upload `.env` files containing unrelated secrets.

## Run locally

Open PowerShell and run these commands from the implementation folder:

```powershell
cd "C:\Users\Abcom\Documents\AITesterBluePrint5X\TestPlan-Agent-15Nov\VIBE_CODING\Intelligent_AI_Test_Plan_Agent\02_Implementation"
npm install
npm start
```

`npm start` builds the frontend and starts the backend. Leave that terminal open. The expected startup message is:

```text
App running at http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000) in a browser. If PowerShell says it cannot find `package.json`, check that the current folder is `02_Implementation`, not the higher-level `VIBE_CODING` folder.

## Demo walkthrough

Allow about five minutes for a short demonstration.

1. **Prepare the demo**
   - Start the app using the commands above.
   - Use a Jira issue that is safe to show and that the configured Jira account can read.
   - Keep `.env` and all credential values off-screen while sharing your display.
2. **Show the Settings page**
   - Open **Settings**.
   - If the app is not already configured from the local parent `.env`, choose the appropriate `.env` file or enter the values in the form.
   - Click **Test Connection** for Jira and **Test Groq.com**. Do not show or copy secret values.
3. **Generate a plan**
   - Return to the main page.
   - Enter the Jira issue key, for example `SCRUM-6` if your account can access it.
   - Select **Generate** and wait for the draft to appear.
4. **Explain the output**
   - Point out the Jira key/title and draft status.
   - Review the test scenarios and their Jira/acceptance-criteria traceability.
   - Discuss gaps, missing information, assumptions, and the Human Review Gate.
   - Explain that proposed test activities must not be presented as confirmed requirements.
5. **Close the demo**
   - Have the QA owner review and approve the plan before it is treated as final.
   - Stop the local server with `Ctrl+C` in the terminal.

Generation currently uses Groq. Ollama is available as a local connection test; a Vercel-hosted function cannot reach Ollama running on a user's `localhost`.

## Troubleshooting

- **`ENOENT` for `package.json`:** change directory to `02_Implementation` before running npm.
- **Jira connection fails:** verify the base URL, email, token, and issue permissions. Do not paste credentials into chat or logs.
- **Issue not found or inaccessible:** verify the issue key and that the Jira account has read access.
- **Groq connection/generation fails:** verify the API key and model access in Settings or the parent `.env`; provider errors are shown in the UI.
- **Port 3000 is already in use:** close the other local server or set a different `PORT` in the parent `.env`, then restart.
- **Ollama test fails:** confirm Ollama is running locally at the configured URL. This local connection is not available from Vercel.

## Vercel deployment status

The repository includes `api/[...path].js` and `vercel.json` for Vercel, but deployment and domain assignment are still pending. Import this folder as the Vercel project root, deploy from your own Vercel account, and configure an available project domain. Vercel hostnames do not accept underscores; try a hyphenated name such as `ai5x-testplan-agent.vercel.app` if it is available.

## Source control safety

The wider repository contains unrelated untracked work. Review `git status` and stage only the intended implementation files; do not use `git add .` from the repository root. Confirm `.env`, tokens, `node_modules`, and generated build output are not staged before committing or pushing.
