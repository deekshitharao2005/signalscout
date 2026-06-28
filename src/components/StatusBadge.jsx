const styles = {
  New: 'bg-accent-soft text-accent-dark border-accent/30',
  'Pending Review': 'bg-warning-soft text-warning-dark border-warning/30',
  Approved: 'bg-success-soft text-success-dark border-success/30',
  'On Hold': 'bg-ink/5 text-ink-soft border-ink/15',
  Rejected: 'bg-danger-soft text-danger-dark border-danger/30',
}

export default function StatusBadge({ status }) {
  const cls = styles[status] || styles['On Hold']
  return (
    <span className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${cls}`}>
      {status}
    </span>
  )
}
