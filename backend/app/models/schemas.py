from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class ICP(BaseModel):
    industry: str = "SaaS"
    companySize: str = "50–500"
    region: str = "India"
    jobRoles: str = "Head of Sales, Founder"
    keywords: str = "hiring sales team"

class Contact(BaseModel):
    name: str
    role: str
    linkedin: str
    email: str
    phone: str = "+91-90000-00000"

class Lead(BaseModel):
    id: str
    company: str
    industry: str
    employees: int
    location: str
    trigger: str
    signals: List[str]
    score: int
    status: str = "Pending Review"
    contact: Contact
    overview: str
    whyRelevant: str
    outreachAngle: str
    lastUpdated: str = "Just now"
    agentTrace: List[Dict[str, Any]] = Field(default_factory=list)

class PlannerRunRequest(BaseModel):
    icp: ICP
    use_live_search: bool = False

class DecisionRequest(BaseModel):
    lead_id: str
    status: str

class PlannerRunResponse(BaseModel):
    run_id: str
    lead: Lead
    steps: List[Dict[str, Any]]
    memory_note: str
