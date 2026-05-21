import type { Alert } from '@/types/domain'

import { formatDate } from '@/lib/formatters'

const severityLabel: Record<Alert['severity'], string> = {
  low: 'Baja',
  medium: 'Media',
  high: 'Alta',
}

type AlertCardProps = {
  alert: Alert
}

export const AlertCard = ({ alert }: AlertCardProps) => {
  return (
    <article className={`card alert-card severity-${alert.severity}`}>
      <header>
        <h3>{alert.title}</h3>
        <span className="badge">Prioridad {severityLabel[alert.severity]}</span>
      </header>
      <p>{alert.description}</p>
      <small>Detectada el {formatDate(alert.createdAt)}</small>
    </article>
  )
}
