const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  })
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`)
  return res.json()
}

export function runPlannerApi(icp, useLiveSearch = false) {
  return request('/api/planner/run', {
    method: 'POST',
    body: JSON.stringify({ icp, use_live_search: useLiveSearch }),
  })
}

export function sendDecisionApi(leadId, status) {
  return request('/api/decisions', {
    method: 'POST',
    body: JSON.stringify({ lead_id: leadId, status }),
  })
}
