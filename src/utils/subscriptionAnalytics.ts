import type { Subscription } from '@/types/domain'

const USD_TO_ARS = 1200

const frequencyMultiplier: Record<Subscription['frequency'], number> = {
  weekly: 4.33,
  monthly: 1,
  yearly: 1 / 12,
}

export const normalizeToMonthlyArs = (subscription: Subscription): number => {
  const amountInArs =
    subscription.currency === 'USD'
      ? subscription.amount * USD_TO_ARS
      : subscription.amount

  return amountInArs * frequencyMultiplier[subscription.frequency]
}

export const calculateTotals = (subscriptions: Subscription[]) => {
  const activeSubscriptions = subscriptions.filter(
    (subscription) => subscription.status === 'active',
  )

  const monthly = activeSubscriptions.reduce(
    (acc, subscription) => acc + normalizeToMonthlyArs(subscription),
    0,
  )

  return {
    monthly,
    yearly: monthly * 12,
    activeCount: activeSubscriptions.length,
  }
}

export const getUpcomingCharges = (subscriptions: Subscription[]) => {
  return [...subscriptions]
    .filter((subscription) => subscription.status === 'active')
    .sort(
      (a, b) =>
        new Date(a.nextBillingDate).getTime() -
        new Date(b.nextBillingDate).getTime(),
    )
}

export const estimatePotentialSavings = (subscriptions: Subscription[]) => {
  const cancellable = subscriptions.filter(
    (subscription) => !subscription.isEssential && subscription.status === 'active',
  )

  return cancellable.reduce(
    (acc, subscription) => acc + normalizeToMonthlyArs(subscription),
    0,
  )
}
