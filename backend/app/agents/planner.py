from typing import Dict, Any, List
from uuid import uuid4
from app.db import memory
from app.tools.mock_sources import monitor_sources, enrich_company, enrich_contact, deterministic_id
from app.tools.search_tools import tavily_search


def score_company(company: Dict[str, Any], icp: Dict[str, Any]) -> int:
    score = 50
    if company.get("industry", "").lower() == icp.get("industry", "").lower():
        score += 15
    if icp.get("region", "").lower().split()[0] in company.get("location", "").lower():
        score += 10
    if "hiring" in " ".join(company.get("signals", [])).lower():
        score += 12
    if "funding" in " ".join(company.get("signals", [])).lower():
        score += 10
    if 50 <= int(company.get("employees", 0)) <= 500:
        score += 8
    return min(score, 97)


def run_planner(icp: Dict[str, Any], use_live_search: bool = False) -> Dict[str, Any]:
    """Planner Agent: decides which specialized agents/tools to run and returns one review-ready lead.

    In live mode this can add Tavily results as source context. In mock mode it uses stable demo data,
    so your 5-minute hackathon video never fails because of API limits.
    """
    run_id = str(uuid4())[:8]
    trace: List[Dict[str, Any]] = []

    trace.append({"agent": "Planner Agent", "action": "Read ICP and select workflow", "status": "complete"})

    source_context = []
    if use_live_search:
        source_context = tavily_search(f"{icp.get('industry')} companies {icp.get('region')} {icp.get('keywords')}")
        trace.append({"agent": "Market Monitor Agent", "action": f"Searched live web sources; found {len(source_context)} source snippets", "status": "complete"})
    else:
        trace.append({"agent": "Market Monitor Agent", "action": "Used configured mock market source for reliable demo", "status": "complete"})

    candidates = monitor_sources(icp)
    trace.append({"agent": "Company Discovery Agent", "action": f"Found {len(candidates)} ICP-matching companies", "status": "complete"})

    selected = None
    for candidate in candidates:
        if not memory.seen_company(candidate["company"]):
            selected = candidate
            break
    if selected is None:
        selected = candidates[0]
        selected = {**selected, "company": selected["company"] + f" #{run_id[:3]}"}
    trace.append({"agent": "Memory Agent", "action": "Checked SQLite memory to avoid duplicate company work", "status": "complete"})

    enriched = enrich_company(selected)
    trace.append({"agent": "Company Enrichment Agent", "action": "Validated company size, region, trigger signal and overview", "status": "complete"})

    contact = enrich_contact(enriched, icp.get("jobRoles", ""))
    trace.append({"agent": "Contact Enrichment Agent", "action": "Mapped persona to decision-maker and enriched email, phone and LinkedIn", "status": "complete"})

    score = score_company(enriched, icp)
    why = f"Matches ICP for {icp.get('industry')} in {icp.get('region')}. Trigger signal: {enriched['trigger']}. Score reflects industry, region, size, and buying-intent signals."
    outreach = f"Open with the {enriched['trigger'].lower()} signal and ask how their team is handling growth across sales operations."
    lead = {
        "id": deterministic_id(enriched["company"]),
        "company": enriched["company"],
        "industry": enriched["industry"],
        "employees": enriched["employees"],
        "location": enriched["location"],
        "trigger": enriched["trigger"],
        "signals": enriched["signals"],
        "score": score,
        "status": "Pending Review",
        "contact": contact,
        "overview": enriched["overview"],
        "whyRelevant": why,
        "outreachAngle": outreach,
        "lastUpdated": "Just now",
        "agentTrace": trace,
    }
    trace.append({"agent": "Recommendation Agent", "action": "Prepared actionable summary and sent lead to human review", "status": "complete"})

    memory.save_lead(lead)
    memory.save_run(run_id, icp, trace)
    return {"run_id": run_id, "lead": lead, "steps": trace, "memory_note": "Lead saved to SQLite memory. Duplicate company checks are enabled."}
