import { useLeads } from '../context/LeadsContext.jsx'
import { IconCheck, IconX } from './icons.jsx'

const toneStyles = {
  default: 'bg-navy-800 text-white',
  success: 'bg-navy-800 text-white',
  danger: 'bg-navy-800 text-white',
}

const toneIcon = {
  success: <IconCheck width={14} height={14} className="text-success" />,
  danger: <IconX width={14} height={14} className="text-danger" />,
  default: null,
}

export default function Toast() {
  const { toast } = useLeads()
  if (!toast) return null
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div
        key={toast.key}
        className={`ss-toast flex items-center gap-2 rounded-md px-4 py-2.5 text-sm shadow-panel ${toneStyles[toast.tone] || toneStyles.default}`}
      >
        {toneIcon[toast.tone]}
        <span>{toast.message}</span>
      </div>
    </div>
  )
}
