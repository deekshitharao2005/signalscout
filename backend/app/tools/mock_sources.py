from typing import Dict, List, Any
import hashlib

MOCK_COMPANIES = [
    {"company": "Crestpoint SaaS", "industry": "SaaS", "employees": 110, "location": "Hyderabad, India", "trigger": "Hiring for sales team", "signals": ["Hiring for sales team", "New office opened"], "persona": {"name": "Meera Pillai", "role": "Head of Sales", "domain": "crestpointsaas.com"}},
    {"company": "Ridgeline Data", "industry": "SaaS", "employees": 70, "location": "Chennai, India", "trigger": "New funding round", "signals": ["New funding round", "Hiring account executives"], "persona": {"name": "Tanvi Bhatt", "role": "Founder", "domain": "ridgelinedata.io"}},
    {"company": "PilotStack AI", "industry": "SaaS", "employees": 220, "location": "Bengaluru, India", "trigger": "Leadership change — new VP Sales", "signals": ["New VP Sales", "GTM hiring spike"], "persona": {"name": "Arjun Menon", "role": "VP Sales", "domain": "pilotstack.ai"}},
]

def deterministic_id(name: str) -> str:
    return "ld-" + hashlib.md5(name.encode()).hexdigest()[:8]

def monitor_sources(icp: Dict[str, Any]) -> List[Dict[str, Any]]:
    # Hackathon-safe mock source. Replace with Tavily/Serper in tools/search_tools.py.
    region = icp.get("region", "India").lower()
    industry = icp.get("industry", "SaaS").lower()
    return [c for c in MOCK_COMPANIES if industry in c["industry"].lower() and region.split()[0] in c["location"].lower()]

def enrich_company(company: Dict[str, Any]) -> Dict[str, Any]:
    return {
        **company,
        "overview": f"{company['company']} is a growing {company['industry']} company with {company['employees']} employees. Recent public signals show active go-to-market expansion.",
    }

def enrich_contact(company: Dict[str, Any], roles: str) -> Dict[str, Any]:
    person = company["persona"]
    first_last = person["name"].lower().replace(" ", ".")
    domain = person["domain"]
    return {
        "name": person["name"],
        "role": person["role"],
        "email": f"{first_last}@{domain}",
        "phone": "+91-90000-00000",
        "linkedin": f"linkedin.com/in/{person['name'].lower().replace(' ', '-')}",
    }
