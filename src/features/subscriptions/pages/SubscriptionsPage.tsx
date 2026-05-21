import { Link } from 'react-router-dom'

import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/feedback/EmptyState'
import { useMockLoading } from '@/hooks/useMockLoading'
import { paymentMethodsMock, subscriptionsMock } from '@/mocks'
import { SubscriptionCard } from '@/features/subscriptions/components/SubscriptionCard'
import { SubscriptionTable } from '@/features/subscriptions/components/SubscriptionTable'

export const SubscriptionsPage = () => {
  const isLoading = useMockLoading()

  if (isLoading) {
    return <p className="card">Cargando suscripciones...</p>
  }

  return (
    <section className="stack-lg">
      <PageHeader
        title="Suscripciones"
        description="Visualiza, organiza y detecta gastos recurrentes en un solo lugar."
        action={
          <Link to="/subscriptions/new">
            <Button>Nueva suscripcion</Button>
          </Link>
        }
      />

      {subscriptionsMock.length === 0 ? (
        <EmptyState
          title="Todavia no cargaste suscripciones"
          description="Empieza agregando tu primer servicio para ver tus proximos cobros."
          action={
            <Link to="/subscriptions/new">
              <Button>Nueva suscripcion</Button>
            </Link>
          }
        />
      ) : (
        <>
          <SubscriptionTable
            subscriptions={subscriptionsMock}
            paymentMethods={paymentMethodsMock}
          />
          <div className="cards-grid">
            {subscriptionsMock.map((subscription) => (
              <SubscriptionCard key={subscription.id} subscription={subscription} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
