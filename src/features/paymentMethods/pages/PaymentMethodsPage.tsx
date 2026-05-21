import { EmptyState } from '@/components/feedback/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'
import { paymentMethodsMock } from '@/mocks'
import { PaymentMethodBadge } from '@/features/paymentMethods/components/PaymentMethodBadge'

export const PaymentMethodsPage = () => {
  return (
    <section className="stack-lg">
      <PageHeader
        title="Medios de pago"
        description="Asocia cada suscripcion con una tarjeta, cuenta o billetera."
      />

      {paymentMethodsMock.length === 0 ? (
        <EmptyState
          title="Sin medios de pago"
          description="Agrega al menos uno para mejorar la organizacion de tus cobros."
        />
      ) : (
        <div className="cards-grid">
          {paymentMethodsMock.map((paymentMethod) => (
            <article className="card" key={paymentMethod.id}>
              <h3>{paymentMethod.name}</h3>
              <PaymentMethodBadge paymentMethod={paymentMethod} />
              <p className="muted">{paymentMethod.bankName ?? 'Sin banco asociado'}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
