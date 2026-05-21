import { EmptyState } from '@/components/feedback/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'

export const SavingsPage = () => {
  return (
    <section className="stack-lg">
      <PageHeader
        title="Ahorro"
        description="Recomendaciones para reducir gastos y optimizar servicios."
      />
      <EmptyState
        title="Modulo de ahorro inicial"
        description="Pronto veras simulaciones de ahorro por cancelacion o downgrade."
      />
    </section>
  )
}
