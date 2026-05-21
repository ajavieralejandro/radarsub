import type { Subscription } from '@/types/domain'

import { formatCurrency, formatDate } from '@/lib/formatters'

type SubscriptionCardProps = {
  subscription: Subscription
}

export const SubscriptionCard = ({ subscription }: SubscriptionCardProps) => {
  return (
    <article className="card subscription-card">
      <header>
        <h3>{subscription.name}</h3>
        <span className={`badge status-${subscription.status}`}>
          {subscription.status}
        </span>
      </header>
      <p>{subscription.provider}</p>
      <strong>
        {formatCurrency(subscription.amount, subscription.currency)} /{' '}
        {subscription.frequency}
      </strong>
      <small>Proximo cobro: {formatDate(subscription.nextBillingDate)}</small>
    </article>
  )
}
