import { useLeads } from '../context/LeadsContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import BarRow from '../components/BarRow.jsx'
import { IconClock } from '../components/icons.jsx'

function SummaryCard({ label, value, hint, accent }) {
  return (
    <div className="rounded-md border border-border bg-surface p-4 shadow-card">
      <div className="text-xs font-medium text-ink-soft">{label}</div>
      <div className={`mt-2 font-mono text-2xl font-semibold ${accent || 'text-ink'}`}>{value}</div>
      {hint && <div className="mt-1 text-xs text-ink-faint">{hint}</div>}
    </div>
  )
}

export default function Dashboard({ onNavigate }) {
  const { leads, activity } = useLeads()

  const leadsFound = leads.length
  const highPriority = leads.filter((l) => l.score >= 80).length
  const pendingReview = leads.filter((l) => l.status === 'Pending Review').length
  const approved = leads.filter((l) => l.status === 'Approved').length

  const scoreBuckets = [
    { label: 'High (80–100)', value: leads.filter((l) => l.score >= 80).length, color: 'success' },
    { label: 'Medium (60–79)', value: leads.filter((l) => l.score >= 60 && l.score < 80).length, color: 'warning' },
    { label: 'Low (<60)', value: leads.filter((l) => l.score < 60).length, color: 'danger' },
  ]
  const maxBucket = Math.max(...scoreBuckets.map((b) => b.value), 1)

  const statusBuckets = ['New', 'Pending Review', 'Approved', 'On Hold', 'Rejected'].map((s) => ({
    label: s,
    value: leads.filter((l) => l.status === s).length,
  }))
  const maxStatus = Math.max(...statusBuckets.map((b) => b.value), 1)

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of prospecting activity for the current target profile"
        right={
          <div className="flex items-center gap-1.5 text-xs text-ink-faint">
            <IconClock width={14} height={14} />
            Last updated just now
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <SummaryCard label="Leads Found" value={leadsFound} hint="All discovered companies" />
        <SummaryCard label="High Priority" value={highPriority} hint="Score 80 and above" accent="text-success-dark" />
        <SummaryCard label="Pending Review" value={pendingReview} hint="Awaiting a decision" accent="text-warning-dark" />
        <SummaryCard label="Approved" value={approved} hint="Cleared for outreach" accent="text-accent-dark" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-md border border-border bg-surface p-4 shadow-card">
          <h2 className="text-sm font-semibold text-ink">Leads by score range</h2>
          <p className="mt-0.5 text-xs text-ink-faint">How discovered leads break down by priority</p>
          <div className="mt-4">
            {scoreBuckets.map((b) => (
              <BarRow key={b.label} label={b.label} value={b.value} max={maxBucket} color={b.color} />
            ))}
          </div>

          <h2 className="mt-6 text-sm font-semibold text-ink">Pipeline by status</h2>
          <div className="mt-4">
            {statusBuckets.map((b) => (
              <BarRow key={b.label} label={b.label} value={b.value} max={maxStatus} color="accent" />
            ))}
          </div>
        </div>

        <div className="rounded-md border border-border bg-surface p-4 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink">Recent activity</h2>
            <button
              onClick={() => onNavigate('queue')}
              className="text-xs font-medium text-accent hover:underline"
            >
              Go to review queue
            </button>
          </div>
          <ul className="mt-4 space-y-3">
            {activity.map((a) => (
              <li key={a.id} className="flex gap-3 border-b border-border pb-3 last:border-0 last:pb-0">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <div>
                  <div className="text-sm text-ink">{a.text}</div>
                  <div className="text-xs text-ink-faint">{a.time}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
