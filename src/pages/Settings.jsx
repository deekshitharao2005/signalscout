import { useState } from 'react'
import { useLeads } from '../context/LeadsContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { industries, companySizes, regions } from '../data/mockData.js'

export default function Settings() {
  const { icp, saveIcp } = useLeads()
  const [form, setForm] = useState(icp)
  const [savedJustNow, setSavedJustNow] = useState(false)

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSave = (e) => {
    e.preventDefault()
    saveIcp(form)
    setSavedJustNow(true)
    window.setTimeout(() => setSavedJustNow(false), 3000)
  }

  const roleChips = form.jobRoles.split(',').map((r) => r.trim()).filter(Boolean)
  const keywordChips = form.keywords.split(',').map((k) => k.trim()).filter(Boolean)

  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Define the ideal customer profile the platform uses to find and qualify leads"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <form onSubmit={handleSave} className="lg:col-span-2 rounded-md border border-border bg-surface p-5 shadow-card">
          <h2 className="text-sm font-semibold text-ink">Target profile</h2>
          <p className="mt-1 text-xs text-ink-faint">
            These fields control which companies count as a match during discovery.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-ink-soft">Industry</label>
              <select
                value={form.industry}
                onChange={update('industry')}
                className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-ink"
              >
                {industries.map((i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-ink-soft">Company size</label>
              <select
                value={form.companySize}
                onChange={update('companySize')}
                className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-ink"
              >
                {companySizes.map((s) => (
                  <option key={s} value={s}>{s} employees</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-ink-soft">Region</label>
              <select
                value={form.region}
                onChange={update('region')}
                className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-ink"
              >
                {regions.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-ink-soft">Target job roles</label>
              <input
                value={form.jobRoles}
                onChange={update('jobRoles')}
                placeholder="e.g. Head of Sales, Founder"
                className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-ink"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-ink-soft">Keywords</label>
              <input
                value={form.keywords}
                onChange={update('keywords')}
                placeholder="e.g. hiring sales team"
                className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-ink"
              />
              <p className="mt-1 text-xs text-ink-faint">Separate multiple keywords with commas.</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {roleChips.map((r) => (
              <span key={r} className="rounded border border-accent/25 bg-accent-soft px-2 py-0.5 text-xs text-accent-dark">
                {r}
              </span>
            ))}
            {keywordChips.map((k) => (
              <span key={k} className="rounded border border-border bg-bg px-2 py-0.5 text-xs text-ink-soft">
                "{k}"
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="submit"
              className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
            >
              Save Target Profile
            </button>
            {savedJustNow && (
              <span className="ss-fade-in text-sm font-medium text-success-dark">
                Target profile saved.
              </span>
            )}
          </div>
        </form>

        <div className="rounded-md border border-border bg-surface p-5 shadow-card">
          <h2 className="text-sm font-semibold text-ink">Active target profile</h2>
          <p className="mt-1 text-xs text-ink-faint">What the planner is currently using.</p>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-xs text-ink-faint">Industry</dt>
              <dd className="text-ink">{icp.industry}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">Company size</dt>
              <dd className="text-ink">{icp.companySize} employees</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">Region</dt>
              <dd className="text-ink">{icp.region}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">Target job roles</dt>
              <dd className="text-ink">{icp.jobRoles}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">Keywords</dt>
              <dd className="text-ink">{icp.keywords}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  )
}
