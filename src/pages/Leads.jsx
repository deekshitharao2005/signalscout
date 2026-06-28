import { useMemo, useState } from 'react'
import { useLeads } from '../context/LeadsContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ScoreBadge from '../components/ScoreBadge.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import LeadDetailPanel from '../components/LeadDetailPanel.jsx'
import { IconSearch, IconChevronRight } from '../components/icons.jsx'
import { industries } from '../data/mockData.js'

const statusOptions = ['All', 'New', 'Pending Review', 'Approved', 'On Hold', 'Rejected']
const scoreOptions = [
  { label: 'Any score', value: 'any' },
  { label: '80+ (high)', value: '80' },
  { label: '60+ (medium and up)', value: '60' },
]

export default function Leads() {
  const { leads } = useLeads()
  const [search, setSearch] = useState('')
  const [industryFilter, setIndustryFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [scoreFilter, setScoreFilter] = useState('any')
  const [selectedId, setSelectedId] = useState(null)

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      if (search && !l.company.toLowerCase().includes(search.toLowerCase())) return false
      if (industryFilter !== 'All' && l.industry !== industryFilter) return false
      if (statusFilter !== 'All' && l.status !== statusFilter) return false
      if (scoreFilter !== 'any' && l.score < Number(scoreFilter)) return false
      return true
    })
  }, [leads, search, industryFilter, statusFilter, scoreFilter])

  const selectedLead = leads.find((l) => l.id === selectedId) || null

  return (
    <div>
      <PageHeader
        title="Leads"
        subtitle="Companies discovered for the current target profile"
      />

      <div className="mb-4 flex flex-wrap items-center gap-2 rounded-md border border-border bg-surface p-3 shadow-card">
        <div className="flex min-w-[200px] flex-1 items-center gap-2 rounded-md border border-border bg-bg px-3 py-1.5">
          <IconSearch width={15} height={15} className="text-ink-faint" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by company name"
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
          />
        </div>

        <select
          value={industryFilter}
          onChange={(e) => setIndustryFilter(e.target.value)}
          className="rounded-md border border-border bg-bg px-2.5 py-1.5 text-sm text-ink"
        >
          <option value="All">All industries</option>
          {industries.map((i) => (
            <option key={i} value={i}>{i}</option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-md border border-border bg-bg px-2.5 py-1.5 text-sm text-ink"
        >
          {statusOptions.map((s) => (
            <option key={s} value={s}>{s === 'All' ? 'All statuses' : s}</option>
          ))}
        </select>

        <select
          value={scoreFilter}
          onChange={(e) => setScoreFilter(e.target.value)}
          className="rounded-md border border-border bg-bg px-2.5 py-1.5 text-sm text-ink"
        >
          {scoreOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-md border border-border bg-surface shadow-card">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-bg text-xs uppercase tracking-wide text-ink-faint">
              <th className="px-4 py-3 font-medium">Company</th>
              <th className="px-4 py-3 font-medium">Industry</th>
              <th className="px-4 py-3 font-medium">Employees</th>
              <th className="px-4 py-3 font-medium">Location</th>
              <th className="px-4 py-3 font-medium">Trigger signal</th>
              <th className="px-4 py-3 font-medium">Score</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((lead) => (
              <tr
                key={lead.id}
                onClick={() => setSelectedId(lead.id)}
                className="cursor-pointer border-b border-border last:border-0 hover:bg-bg"
              >
                <td className="px-4 py-3 font-medium text-ink">{lead.company}</td>
                <td className="px-4 py-3 text-ink-soft">{lead.industry}</td>
                <td className="px-4 py-3 font-mono text-ink-soft">{lead.employees}</td>
                <td className="px-4 py-3 text-ink-soft">{lead.location}</td>
                <td className="px-4 py-3 text-ink-soft">{lead.trigger}</td>
                <td className="px-4 py-3"><ScoreBadge score={lead.score} /></td>
                <td className="px-4 py-3"><StatusBadge status={lead.status} /></td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedId(lead.id)
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                  >
                    View
                    <IconChevronRight width={13} height={13} />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-sm text-ink-faint">
                  No leads match these filters. Try clearing search or filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedLead && (
        <LeadDetailPanel lead={selectedLead} onClose={() => setSelectedId(null)} />
      )}
    </div>
  )
}
