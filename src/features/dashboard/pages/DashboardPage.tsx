import { StatCard } from '@/components/ui/StatCard'
import { PageHeader } from '@/components/ui/PageHeader'
import { EmptyState } from '@/components/feedback/EmptyState'
import { useMockLoading } from '@/hooks/useMockLoading'
import { formatCurrency, formatDate } from '@/lib/formatters'
import {
  dashboardStats,
  expensiveSubscriptions,
  recommendationsMock,
} from '@/mocks/dashboard'
import { subscriptionsMock } from '@/mocks/subscriptions'

export const DashboardPage = () => {
  const isLoading = useMockLoading(700)

  if (isLoading) {
    return <p className="card">Cargando resumen financiero...</p>
  }

  return (
    <section className="stack-lg">
      <PageHeader
        title="Dashboard"
        description="Visibilidad clara de tus gastos recurrentes para tomar mejores decisiones."
      />

      <div className="stats-grid">
        <StatCard
          label="Total mensual estimado"
          value={formatCurrency(dashboardStats.totalMonthlyEstimated, 'ARS')}
        />
        <StatCard
          label="Total anual proyectado"
          value={formatCurrency(dashboardStats.totalYearlyProjected, 'ARS')}
        />
        <StatCard
          label="Suscripciones activas"
          value={String(dashboardStats.activeSubscriptions)}
        />
        <StatCard
          label="Proximo cobro"
          value={
            dashboardStats.nextCharge
              ? `${dashboardStats.nextCharge.name} - ${formatDate(dashboardStats.nextCharge.nextBillingDate)}`
              : 'Sin cobros'
          }
        />
        <StatCard
          label="Ahorro potencial"
          value={formatCurrency(dashboardStats.potentialSavings, 'ARS')}
          tone="positive"
        />
        <StatCard
          label="Alertas pendientes"
          value={String(dashboardStats.pendingAlerts)}
          tone="warning"
        />
      </div>

      <div className="two-col-grid">
        <article className="card">
          <h3>Proximos cobros</h3>
          <ul className="list-clean">
            {subscriptionsMock.slice(0, 4).map((subscription) => (
              <li key={subscription.id}>
                <strong>{subscription.name}</strong>
                <span>{formatDate(subscription.nextBillingDate)}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h3>Suscripciones mas caras</h3>
          <ul className="list-clean">
            {expensiveSubscriptions.map((subscription) => (
              <li key={subscription.id}>
                <strong>{subscription.name}</strong>
                <span>
                  {formatCurrency(subscription.amount, subscription.currency)}
                </span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <article className="card">
        <h3>Recomendaciones</h3>
        {recommendationsMock.length === 0 ? (
          <EmptyState
            title="Sin recomendaciones por ahora"
            description="Cuando detectemos oportunidades de ahorro te lo mostraremos aqui."
          />
        ) : (
          <ul className="recommendation-list">
            {recommendationsMock.map((recommendation) => (
              <li key={recommendation.id}>{recommendation.message}</li>
            ))}
          </ul>
        )}
      </article>
    </section>
  )
}
