import { useParams } from 'react-router-dom'

import { EmptyState } from '@/components/feedback/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'
import { formatCurrency, formatDate } from '@/lib/formatters'
import { paymentMethodsMock, subscriptionsMock } from '@/mocks'

export const SubscriptionDetailPage = () => {
  const { id } = useParams()
  const subscription = subscriptionsMock.find((item) => item.id === id)

  if (!subscription) {
    return (
      <EmptyState
        title="Suscripcion no encontrada"
        description="Revisa el listado principal para continuar."
      />
    )
  }

  const paymentMethod = paymentMethodsMock.find(
    (method) => method.id === subscription.paymentMethodId,
  )

  return (
    <section className="stack-lg">
      <PageHeader
        title={subscription.name}
        description="Detalle de la suscripcion y su medio de pago asociado."
      />

      <article className="card detail-grid">
        <div>
          <span className="muted">Proveedor</span>
          <p>{subscription.provider}</p>
        </div>
        <div>
          <span className="muted">Monto</span>
          <p>{formatCurrency(subscription.amount, subscription.currency)}</p>
        </div>
        <div>
          <span className="muted">Frecuencia</span>
          <p>{subscription.frequency}</p>
        </div>
        <div>
          <span className="muted">Proximo cobro</span>
          <p>{formatDate(subscription.nextBillingDate)}</p>
        </div>
        <div>
          <span className="muted">Categoria</span>
          <p>{subscription.category}</p>
        </div>
        <div>
          <span className="muted">Medio de pago</span>
          <p>{paymentMethod?.name ?? 'Sin medio asociado'}</p>
        </div>
      </article>
    </section>
  )
}
