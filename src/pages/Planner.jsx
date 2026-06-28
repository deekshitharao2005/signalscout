import { useLeads } from '../context/LeadsContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { IconCheck, IconBolt } from '../components/icons.jsx'

function StepStatus({ status }) {
  if (status === 'Complete') {
    return (
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success text-white">
        <IconCheck width={13} height={13} />
      </span>
    )
  }
  if (status === 'In Progress') {
    return (
      <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-warning">
        <span className="h-2 w-2 animate-pulse rounded-full bg-warning" />
      </span>
    )
  }
  return <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-border" />
}

const statusText = {
  Complete: 'text-success-dark',
  'In Progress': 'text-warning-dark',
  Pending: 'text-ink-faint',
}

export default function Planner() {
  const { plannerSteps, plannerRunning, runPlannerCycle, agentTrace, backendMode } = useLeads()

  return (
    <div>
      <PageHeader
        title="Planner"
        subtitle="Planner Agent dynamically orchestrates discovery, enrichment, scoring, memory and human review"
        right={
          <button
            onClick={runPlannerCycle}
            disabled={plannerRunning}
            className="flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            <IconBolt width={15} height={15} />
            {plannerRunning ? 'Running Agents…' : 'Run Agent Planner'}
          </button>
        }
      />

      <div className="rounded-md border border-border bg-surface p-2 shadow-card">
        {plannerSteps.map((step, idx) => (
          <div key={step.id} className="flex gap-4 px-4 py-4">
            <div className="flex flex-col items-center">
              <StepStatus status={step.status} />
              {idx < plannerSteps.length - 1 && (
                <span className="mt-1 h-full w-px flex-1 bg-border" />
              )}
            </div>
            <div className="flex-1 pb-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-ink">{step.title}</h3>
                <span className={`text-xs font-medium ${statusText[step.status]}`}>{step.status}</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{step.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-md border border-border bg-surface p-4 shadow-card">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-ink">Agent trace</h2>
          <span className="rounded border border-border bg-bg px-2 py-0.5 text-xs text-ink-soft">{backendMode}</span>
        </div>
        <p className="mt-1 text-xs text-ink-faint">
          This is the evidence trail you can show in the demo: which agent ran, what it did, and why the final lead is waiting for approval.
        </p>
        <div className="mt-3 space-y-2">
          {(agentTrace.length ? agentTrace : [
            { agent: 'Planner Agent', action: 'Waiting for the next run. Click Run Agent Planner to orchestrate the workflow.', status: 'ready' },
          ]).map((item, idx) => (
            <div key={`${item.agent}-${idx}`} className="rounded border border-border bg-bg p-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-ink">{item.agent}</span>
                <span className="text-xs uppercase tracking-wide text-success-dark">{item.status}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-ink-soft">{item.action}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-ink-faint">
        Demo note: with the backend running, this stores every planner result in SQLite memory and checks for duplicates before adding a new company.
      </p>
    </div>
  )
}
