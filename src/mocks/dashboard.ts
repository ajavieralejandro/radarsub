import { alertsMock, subscriptionsMock } from '@/mocks'
import type { Recommendation } from '@/types/domain'
import {
  calculateTotals,
  estimatePotentialSavings,
  getUpcomingCharges,
  normalizeToMonthlyArs,
} from '@/utils/subscriptionAnalytics'

const totals = calculateTotals(subscriptionsMock)
const upcomingCharges = getUpcomingCharges(subscriptionsMock)

export const dashboardStats = {
  totalMonthlyEstimated: Math.round(totals.monthly),
  totalYearlyProjected: Math.round(totals.yearly),
  activeSubscriptions: totals.activeCount,
  nextCharge: upcomingCharges[0] ?? null,
  potentialSavings: Math.round(estimatePotentialSavings(subscriptionsMock)),
  pendingAlerts: alertsMock.length,
}

export const expensiveSubscriptions = [...subscriptionsMock]
  .filter((subscription) => subscription.status === 'active')
  .sort((a, b) => normalizeToMonthlyArs(b) - normalizeToMonthlyArs(a))
  .slice(0, 4)

export const recommendationsMock: Recommendation[] = [
  {
    id: 'rec-1',
    kind: 'increase',
    message: 'Este servicio aumento este mes: Netflix Premium.',
  },
  {
    id: 'rec-2',
    kind: 'duplicate',
    message: 'Tenes dos servicios similares de musica.',
  },
  {
    id: 'rec-3',
    kind: 'saving',
    message: 'Podrias ahorrar cancelando servicios poco usados.',
  },
]
