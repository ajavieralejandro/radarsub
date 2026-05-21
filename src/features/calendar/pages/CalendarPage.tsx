import { EmptyState } from '@/components/feedback/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'

export const CalendarPage = () => {
  return (
    <section className="stack-lg">
      <PageHeader
        title="Calendario"
        description="Vista temporal de vencimientos y cobros recurrentes."
      />
      <EmptyState
        title="Calendario en construccion"
        description="En la proxima iteracion vas a poder filtrar cobros por semana y mes."
      />
    </section>
  )
}
