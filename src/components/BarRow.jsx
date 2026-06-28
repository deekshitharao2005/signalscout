const colorMap = {
  accent: 'bg-accent',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  ink: 'bg-ink-soft',
}

export default function BarRow({ label, value, max, color = 'accent', valueLabel }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0
  return (
    <div className="flex items-center gap-3 py-1.5">
      <span className="w-32 shrink-0 text-xs text-ink-soft">{label}</span>
      <div className="h-2 flex-1 rounded-full bg-ink/8 overflow-hidden">
        <div
          className={`h-full rounded-full ${colorMap[color] || colorMap.accent}`}
          style={{ width: `${pct}%`, transition: 'width 0.4s ease' }}
        />
      </div>
      <span className="w-8 shrink-0 text-right text-xs font-mono text-ink-soft">
        {valueLabel !== undefined ? valueLabel : value}
      </span>
    </div>
  )
}
