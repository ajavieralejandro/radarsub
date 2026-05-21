type StatCardProps = {
  label: string
  value: string
  helper?: string
  tone?: 'default' | 'positive' | 'warning'
}

export const StatCard = ({
  label,
  value,
  helper,
  tone = 'default',
}: StatCardProps) => {
  return (
    <article className={`card stat-card tone-${tone}`}>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      {helper ? <span className="stat-helper">{helper}</span> : null}
    </article>
  )
}
