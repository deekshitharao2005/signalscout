import { useState } from 'react'
import { LeadsProvider } from './context/LeadsContext.jsx'
import Sidebar from './components/Sidebar.jsx'
import Toast from './components/Toast.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Leads from './pages/Leads.jsx'
import Planner from './pages/Planner.jsx'
import ReviewQueue from './pages/ReviewQueue.jsx'
import Settings from './pages/Settings.jsx'

const pages = {
  dashboard: Dashboard,
  leads: Leads,
  planner: Planner,
  queue: ReviewQueue,
  settings: Settings,
}

function AppShell() {
  const [active, setActive] = useState('dashboard')
  const ActivePage = pages[active] || Dashboard

  return (
    <div className="flex h-screen overflow-hidden bg-bg text-ink">
      <Sidebar active={active} onNavigate={setActive} />
      <main className="flex-1 overflow-y-auto px-8 py-7">
        <div className="mx-auto max-w-6xl">
          <ActivePage onNavigate={setActive} />
        </div>
      </main>
      <Toast />
    </div>
  )
}

export default function App() {
  return (
    <LeadsProvider>
      <AppShell />
    </LeadsProvider>
  )
}
