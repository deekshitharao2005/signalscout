from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.models.schemas import PlannerRunRequest, PlannerRunResponse, DecisionRequest
from app.agents.planner import run_planner
from app.db.memory import list_leads, update_decision

app = FastAPI(title="SignalScout Agentic Platform API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok", "service": "signalscout-agent-api"}

@app.get("/api/leads")
def get_leads():
    return {"leads": list_leads()}

@app.post("/api/planner/run", response_model=PlannerRunResponse)
def planner_run(payload: PlannerRunRequest):
    return run_planner(payload.icp.model_dump(), payload.use_live_search)

@app.post("/api/decisions")
def decision(payload: DecisionRequest):
    update_decision(payload.lead_id, payload.status)
    return {"ok": True, "lead_id": payload.lead_id, "status": payload.status}
