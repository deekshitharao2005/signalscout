import { useLeads } from '../context/LeadsContext.jsx'
import ScoreBadge from './ScoreBadge.jsx'
import StatusBadge from './StatusBadge.jsx'
import { IconClose, IconCheck, IconPause, IconX } from './icons.jsx'

export default function LeadDetailPanel({ lead, onClose }) {
  const { updateLeadStatus } = useLeads()
  if (!lead) return null

  const decide = (status) => {
    updateLeadStatus(lead.id, status)
  }

  return (
    <div className="fixed inset-0 z-40">
      <div
        className="absolute inset-0 bg-navy-900/30"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="ss-slide-in absolute right-0 top-0 h-screen w-full max-w-md overflow-y-auto bg-surface shadow-panel">
        <div className="flex items-start justify-between border-b border-border px-6 py-5">
          <div>
            <div className="text-xs uppercase tracking-wide text-ink-faint">{lead.industry}</div>
            <h2 className="mt-1 text-lg font-semibold text-ink">{lead.company}</h2>
            <div className="mt-1 text-sm text-ink-soft">{lead.location} · {lead.employees} employees</div>
            <div className="mt-2 flex items-center gap-2">
              <ScoreBadge score={lead.score} showLabel />
              <StatusBadge status={lead.status} />
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded p-1.5 text-ink-soft hover:bg-ink/5"
            aria-label="Close panel"
          >
            <IconClose width={16} height={16} />
          </button>
        </div>

        <div className="space-y-6 px-6 py-5">
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Company overview</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink">{lead.overview}</p>
          </section>

          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Trigger signals</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {lead.signals.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1.5 rounded border border-border bg-bg px-2 py-1 text-xs text-ink-soft"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {s}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Contact</h3>
            <div className="mt-2 rounded-md border border-border bg-bg p-3">
              <div className="text-sm font-medium text-ink">{lead.contact.name}</div>
              <div className="text-xs text-ink-soft">{lead.contact.role}</div>
              <div className="mt-2 space-y-1 text-xs">
                <div className="text-ink-soft">
                  Email:{' '}
                  <a href={`mailto:${lead.contact.email}`} className="text-accent hover:underline">
                    {lead.contact.email}
                  </a>
                </div>
                <div className="text-ink-soft">Phone: <span className="text-ink">{lead.contact.phone || '+91-90000-00000'}</span></div>
                <div className="text-ink-soft">
                  LinkedIn: <span className="text-accent">{lead.contact.linkedin}</span>{' '}
                  <span className="text-ink-faint">(demo enriched)</span>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Why this lead is relevant</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink">{lead.whyRelevant}</p>
          </section>

          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Suggested outreach angle</h3>
            <div className="mt-2 rounded-md border border-accent/20 bg-accent-soft p-3 text-sm leading-relaxed text-ink">
              {lead.outreachAngle}
            </div>
          </section>

          {lead.agentTrace?.length > 0 && (
            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Agent trace</h3>
              <div className="mt-2 space-y-2">
                {lead.agentTrace.map((step, idx) => (
                  <div key={`${step.agent}-${idx}`} className="rounded border border-border bg-bg p-2">
                    <div className="text-xs font-medium text-ink">{step.agent}</div>
                    <div className="mt-0.5 text-xs text-ink-soft">{step.action}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="sticky bottom-0 flex gap-2 border-t border-border bg-surface px-6 py-4">
          <button
            onClick={() => decide('Approved')}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-success px-3 py-2 text-sm font-medium text-white hover:bg-success-dark"
          >
            <IconCheck width={15} height={15} />
            Approve
          </button>
          <button
            onClick={() => decide('On Hold')}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-border bg-surface px-3 py-2 text-sm font-medium text-ink hover:bg-ink/5"
          >
            <IconPause width={15} height={15} />
            Hold
          </button>
          <button
            onClick={() => decide('Rejected')}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-danger/30 bg-surface px-3 py-2 text-sm font-medium text-danger hover:bg-danger-soft"
          >
            <IconX width={15} height={15} />
            Reject
          </button>
        </div>
      </div>
    </div>
  )
}
