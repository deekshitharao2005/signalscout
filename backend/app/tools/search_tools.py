import os
from typing import Dict, List, Any

# This file is intentionally optional. The platform works without API keys using mock_sources.py.

def tavily_search(query: str) -> List[Dict[str, Any]]:
    api_key = os.getenv("TAVILY_API_KEY")
    if not api_key:
        return []
    try:
        from tavily import TavilyClient
        client = TavilyClient(api_key=api_key)
        result = client.search(query=query, max_results=5)
        return result.get("results", [])
    except Exception:
        return []
