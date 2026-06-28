import { useState } from 'react'
import { useLeads } from '../context/LeadsContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ScoreBadge from '../components/ScoreBadge.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import LeadDetailPanel from '../components/LeadDetailPanel.jsx'
import { IconCheck, IconPause, IconX } from '../components/icons.jsx'

export default function ReviewQueue() {
  const { leads, updateLeadStatus } = useLeads()
  const [selectedId, setSelectedId] = useState(null)

  const pending = leads.filter((l) => l.status === 'Pending Review')
  const approved = leads.filter((l) => l.status === 'Approved')
  const selectedLead = leads.find((l) => l.id === selectedId) || null

  return (
    <div>
      <PageHeader
        title="Review Queue"
        subtitle="Leads awaiting a human decision before any outreach happens"
      />

      <div className="overflow-hidden rounded-md border border-border bg-surface shadow-card">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-bg text-xs uppercase tracking-wide text-ink-faint">
              <th className="px-4 py-3 font-medium">Company</th>
              <th className="px-4 py-3 font-medium">Trigger signal</th>
              <th className="px-4 py-3 font-medium">Score</th>
              <th className="px-4 py-3 font-medium">Contact</th>
              <th className="px-4 py-3 font-medium text-right">Decision</th>
            </tr>
          </thead>
          <tbody>
            {pending.map((lead) => (
              <tr key={lead.id} className="border-b border-border last:border-0 hover:bg-bg">
                <td className="px-4 py-3">
                  <button
                    onClick={() => setSelectedId(lead.id)}
                    className="font-medium text-ink hover:text-accent hover:underline"
                  >
                    {lead.company}
                  </button>
                  <div className="text-xs text-ink-faint">{lead.location}</div>
                </td>
                <td className="px-4 py-3 text-ink-soft">{lead.trigger}</td>
                <td className="px-4 py-3"><ScoreBadge score={lead.score} /></td>
                <td className="px-4 py-3 text-ink-soft">
                  {lead.contact.name}
                  <div className="text-xs text-ink-faint">{lead.contact.role}</div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1.5">
                    <button
                      onClick={() => updateLeadStatus(lead.id, 'Approved')}
                      title="Approve"
                      className="flex items-center gap-1 rounded-md border border-success/30 bg-success-soft px-2.5 py-1.5 text-xs font-medium text-success-dark hover:bg-success/20"
                    >
                      <IconCheck width={13} height={13} />
                      Approve
                    </button>
                    <button
                      onClick={() => updateLeadStatus(lead.id, 'On Hold')}
                      title="Hold"
                      className="flex items-center gap-1 rounded-md border border-border bg-bg px-2.5 py-1.5 text-xs font-medium text-ink-soft hover:bg-ink/5"
                    >
                      <IconPause width={13} height={13} />
                      Hold
                    </button>
                    <button
                      onClick={() => updateLeadStatus(lead.id, 'Rejected')}
                      title="Reject"
                      className="flex items-center gap-1 rounded-md border border-danger/30 bg-danger-soft px-2.5 py-1.5 text-xs font-medium text-danger-dark hover:bg-danger/20"
                    >
                      <IconX width={13} height={13} />
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {pending.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-sm text-ink-faint">
                  Nothing waiting on you right now. Run a planner cycle to surface new leads.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-6">
        <h2 className="mb-2 text-sm font-semibold text-ink">Approved this cycle</h2>
        <div className="overflow-hidden rounded-md border border-border bg-surface shadow-card">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-bg text-xs uppercase tracking-wide text-ink-faint">
                <th className="px-4 py-3 font-medium">Company</th>
                <th className="px-4 py-3 font-medium">Score</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Last updated</th>
              </tr>
            </thead>
            <tbody>
              {approved.map((lead) => (
                <tr key={lead.id} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 font-medium text-ink">{lead.company}</td>
                  <td className="px-4 py-3"><ScoreBadge score={lead.score} /></td>
                  <td className="px-4 py-3"><StatusBadge status={lead.status} /></td>
                  <td className="px-4 py-3 text-ink-faint">{lead.lastUpdated}</td>
                </tr>
              ))}
              {approved.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-sm text-ink-faint">
                    No leads approved yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedLead && (
        <LeadDetailPanel lead={selectedLead} onClose={() => setSelectedId(null)} />
      )}
    </div>
  )
}
