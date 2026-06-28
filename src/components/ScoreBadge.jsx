export function scoreTier(score) {
  if (score >= 80) return 'high'
  if (score >= 60) return 'medium'
  return 'low'
}

const tierStyles = {
  high: 'bg-success-soft text-success-dark border-success/30',
  medium: 'bg-warning-soft text-warning-dark border-warning/30',
  low: 'bg-danger-soft text-danger-dark border-danger/30',
}

const tierLabel = {
  high: 'High priority',
  medium: 'Medium priority',
  low: 'Low priority',
}

export default function ScoreBadge({ score, showLabel = false }) {
  const tier = scoreTier(score)
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-xs font-medium ${tierStyles[tier]}`}
      title={tierLabel[tier]}
    >
      <span className="font-mono font-semibold">{score}</span>
      {showLabel && <span>· {tierLabel[tier]}</span>}
    </span>
  )
}
