# SignalScout Agentic Platform

SignalScout is a reusable agentic AI platform demo for B2B customer discovery and prospect intelligence. It lets a user define an Ideal Customer Profile, run a Planner Agent, orchestrate specialized agents, enrich companies and contacts, store memory in SQLite, and send leads to a human review queue before final recommendations.

## What it demonstrates

- Dynamic planner-based agent orchestration
- Reusable specialized agents: Market Monitor, Company Discovery, Memory, Company Enrichment, Contact Enrichment, Recommendation
- Shared SQLite memory to avoid duplicate company work
- Configurable ICP, personas and qualification logic
- Human-in-the-loop approval, hold and reject workflow
- React dashboard for demoing the end-to-end platform
- Optional live-search hooks for Tavily/Serper-style web search

## Architecture

```text
React + Vite UI
   |
   v
FastAPI backend
   |
   v
Planner Agent
   |-- Market Monitor Agent
   |-- Company Discovery Agent
   |-- Memory Agent (SQLite)
   |-- Company Enrichment Agent
   |-- Contact Enrichment Agent
   |-- Recommendation Agent
   v
Human Review Queue
```

## Run locally

Open two terminals.

### Terminal 1: backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

Backend health check:

```bash
http://localhost:8000/health
```

### Terminal 2: frontend

```bash
npm install
npm run dev
```

Open:

```bash
http://localhost:5173
```

## Demo flow for hackathon video

1. Open Settings and show the ICP: industry, company size, region, personas and keywords.
2. Open Planner and click **Run Agent Planner**.
3. Explain the agent trace: Planner Agent chooses the workflow, Market Monitor finds triggers, Discovery finds companies, Memory avoids duplicates, Enrichment adds company/contact data, Recommendation prepares the lead.
4. Open Review Queue and approve/hold/reject the new lead.
5. Open Dashboard and show that the metrics updated.

## Live search mode

The platform runs in mock mode by default so the demo is stable. To add live web search later, put your API key in `backend/.env`:

```bash
TAVILY_API_KEY=your_key_here
```

Then update the frontend call in `src/context/LeadsContext.jsx` from `runPlannerApi(icp, false)` to `runPlannerApi(icp, true)`.

## Tech stack

- Frontend: React + Vite + Tailwind CSS
- Backend: FastAPI
- Agents: Planner-style orchestration, LangGraph-ready structure
- LLM/Search: Optional OpenAI/Tavily integration points
- Memory: SQLite
- Deployment: Frontend on Vercel/Netlify, Backend on Render/Railway

## Notes

This project uses fictional sample companies and contacts for safe demo purposes. It is designed to show the platform architecture and workflow clearly without depending on paid APIs during the hackathon presentation.
