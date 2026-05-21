import { Link } from 'react-router-dom'

import type { PaymentMethod, Subscription } from '@/types/domain'

import { formatCurrency, formatDate } from '@/lib/formatters'

type SubscriptionTableProps = {
  subscriptions: Subscription[]
  paymentMethods: PaymentMethod[]
}

export const SubscriptionTable = ({
  subscriptions,
  paymentMethods,
}: SubscriptionTableProps) => {
  const paymentMethodMap = new Map(paymentMethods.map((method) => [method.id, method]))

  return (
    <div className="card table-wrap">
      <table>
        <thead>
          <tr>
            <th>Servicio</th>
            <th>Categoria</th>
            <th>Monto</th>
            <th>Proximo cobro</th>
            <th>Medio de pago</th>
            <th>Detalle</th>
          </tr>
        </thead>
        <tbody>
          {subscriptions.map((subscription) => (
            <tr key={subscription.id}>
              <td>
                <strong>{subscription.name}</strong>
                <div>{subscription.provider}</div>
              </td>
              <td>{subscription.category}</td>
              <td>{formatCurrency(subscription.amount, subscription.currency)}</td>
              <td>{formatDate(subscription.nextBillingDate)}</td>
              <td>
                {paymentMethodMap.get(subscription.paymentMethodId)?.name ??
                  'Sin medio asociado'}
              </td>
              <td>
                <Link to={`/subscriptions/${subscription.id}`} className="text-link">
                  Ver detalle
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
