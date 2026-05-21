import { EmptyState } from '@/components/feedback/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'
import { alertsMock } from '@/mocks'
import { AlertCard } from '@/features/alerts/components/AlertCard'

export const AlertsPage = () => {
  return (
    <section className="stack-lg">
      <PageHeader
        title="Alertas"
        description="Detecta aumentos, cobros proximos y posibles duplicados a tiempo."
      />

      {alertsMock.length === 0 ? (
        <EmptyState
          title="No hay alertas activas"
          description="Cuando aparezca una novedad importante te avisaremos aqui."
        />
      ) : (
        <div className="cards-grid">
          {alertsMock.map((alert) => (
            <AlertCard key={alert.id} alert={alert} />
          ))}
        </div>
      )}
    </section>
  )
}
