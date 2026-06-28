import React, { createContext, useCallback, useContext, useRef, useState } from 'react'
import {
  initialLeads,
  initialActivity,
  icpDefaults,
  plannerStepsDefault,
  newLeadPool,
} from '../data/mockData.js'
import { runPlannerApi, sendDecisionApi } from '../api.js'

const LeadsContext = createContext(null)

export function LeadsProvider({ children }) {
  const [leads, setLeads] = useState(initialLeads)
  const [icp, setIcp] = useState(icpDefaults)
  const [activity, setActivity] = useState(initialActivity)
  const [plannerSteps, setPlannerSteps] = useState(plannerStepsDefault)
  const [plannerRunning, setPlannerRunning] = useState(false)
  const [agentTrace, setAgentTrace] = useState([])
  const [backendMode, setBackendMode] = useState('API ready')
  const [toast, setToast] = useState(null)
  const poolIndex = useRef(0)
  const timersRef = useRef([])

  const showToast = useCallback((message, tone = 'default') => {
    setToast({ message, tone, key: Date.now() })
    window.clearTimeout(showToast._t)
    showToast._t = window.setTimeout(() => setToast(null), 2800)
  }, [])

  const logActivity = useCallback((text) => {
    setActivity((prev) => [
      { id: `act-${Date.now()}`, text, time: 'Just now' },
      ...prev,
    ].slice(0, 8))
  }, [])

  const updateLeadStatus = useCallback((id, status) => {
    sendDecisionApi(id, status).catch(() => setBackendMode('Frontend fallback'))
    setLeads((prev) => {
      const next = prev.map((l) => (l.id === id ? { ...l, status, lastUpdated: 'Just now' } : l))
      const lead = next.find((l) => l.id === id)
      if (lead) {
        logActivity(`Lead ${status.toLowerCase()} — ${lead.company}`)
        showToast(`${status} — ${lead.company}`, status === 'Approved' ? 'success' : status === 'Rejected' ? 'danger' : 'default')
      }
      return next
    })
  }, [logActivity, showToast])

  const saveIcp = useCallback((nextIcp) => {
    setIcp(nextIcp)
    logActivity(`Target profile updated — ${nextIcp.industry} / ${nextIcp.region}`)
    showToast('Target profile saved', 'success')
  }, [logActivity, showToast])

  const addLead = useCallback((lead) => {
    setLeads((prev) => [{ ...lead, id: `${lead.id}-${Date.now()}` }, ...prev])
  }, [])

  const runPlannerCycle = useCallback(async () => {
    if (plannerRunning) return
    setPlannerRunning(true)
    setAgentTrace([])
    timersRef.current.forEach((t) => window.clearTimeout(t))
    timersRef.current = []

    const order = ['step-1', 'step-2', 'step-3', 'step-4', 'step-5']
    setPlannerSteps((prev) => prev.map((s) => ({ ...s, status: 'Pending' })))

    order.forEach((stepId, i) => {
      const startDelay = i * 550
      const t1 = window.setTimeout(() => {
        setPlannerSteps((prev) =>
          prev.map((s) => (s.id === stepId ? { ...s, status: 'In Progress' } : s)),
        )
      }, startDelay)
      const t2 = window.setTimeout(() => {
        setPlannerSteps((prev) =>
          prev.map((s) => (s.id === stepId ? { ...s, status: 'Complete' } : s)),
        )
      }, startDelay + 420)
      timersRef.current.push(t1, t2)
    })

    try {
      const result = await runPlannerApi(icp, false)
      const finalTimer = window.setTimeout(() => {
        addLead(result.lead)
        setAgentTrace(result.steps || [])
        setBackendMode('FastAPI + SQLite')
        logActivity(`Agent planner run ${result.run_id} complete — ${result.lead.company} ready for review`)
        showToast('Agent planner complete — lead saved to memory', 'success')
        setPlannerRunning(false)
      }, order.length * 550 + 450)
      timersRef.current.push(finalTimer)
    } catch (error) {
      const finalTimer = window.setTimeout(() => {
        const nextLead = newLeadPool[poolIndex.current % newLeadPool.length]
        poolIndex.current += 1
        addLead({ ...nextLead, agentTrace: [{ agent: 'Frontend fallback', action: 'Backend was not running, so mock planner data was used.', status: 'complete' }] })
        setAgentTrace([{ agent: 'Frontend fallback', action: 'Start FastAPI on port 8000 to use the real planner API.', status: 'complete' }])
        setBackendMode('Frontend fallback')
        logActivity(`Fallback planner cycle complete — 1 new lead ready for review`)
        showToast('Planner ran in frontend fallback mode', 'default')
        setPlannerRunning(false)
      }, order.length * 550 + 450)
      timersRef.current.push(finalTimer)
    }
  }, [plannerRunning, addLead, logActivity, showToast, icp])

  const value = {
    leads,
    updateLeadStatus,
    addLead,
    icp,
    saveIcp,
    activity,
    plannerSteps,
    plannerRunning,
    runPlannerCycle,
    agentTrace,
    backendMode,
    toast,
    showToast,
  }

  return <LeadsContext.Provider value={value}>{children}</LeadsContext.Provider>
}

export function useLeads() {
  const ctx = useContext(LeadsContext)
  if (!ctx) throw new Error('useLeads must be used within LeadsProvider')
  return ctx
}
