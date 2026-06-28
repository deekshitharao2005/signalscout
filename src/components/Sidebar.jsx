import { IconDashboard, IconLeads, IconPlanner, IconQueue, IconSettings } from './icons.jsx'
import { useLeads } from '../context/LeadsContext.jsx'

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: IconDashboard },
  { key: 'leads', label: 'Leads', icon: IconLeads },
  { key: 'planner', label: 'Planner', icon: IconPlanner },
  { key: 'queue', label: 'Review Queue', icon: IconQueue },
  { key: 'settings', label: 'Settings', icon: IconSettings },
]

export default function Sidebar({ active, onNavigate }) {
  const { icp } = useLeads()
  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col bg-navy-800 text-white/90">
      <div className="flex items-center gap-2 px-5 py-5">
        <div className="flex h-7 w-7 items-center justify-center rounded bg-accent text-sm font-semibold text-white">
          S
        </div>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-white">SignalScout</div>
          <div className="text-[11px] text-white/50">Lead Intelligence</div>
        </div>
      </div>

      <nav className="mt-2 flex-1 px-3">
        {navItems.map((item) => {
          const isActive = active === item.key
          const Icon = item.icon
          return (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`mb-1 flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors ${
                isActive
                  ? 'bg-white/10 text-white font-medium'
                  : 'text-white/65 hover:bg-white/5 hover:text-white/90'
              }`}
            >
              <Icon width={17} height={17} className={isActive ? 'text-accent' : 'text-white/50'} />
              {item.label}
            </button>
          )
        })}
      </nav>

      <div className="border-t border-white/10 px-5 py-4">
        <div className="text-[11px] text-white/40">Target profile</div>
        <div className="mt-0.5 text-xs text-white/70">
          {icp.industry} · {icp.region} · {icp.companySize}
        </div>
      </div>
    </aside>
  )
}
