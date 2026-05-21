import { PageHeader } from '@/components/ui/PageHeader'
import { Select } from '@/components/ui/Select'

export const SettingsPage = () => {
  return (
    <section className="stack-lg">
      <PageHeader
        title="Configuracion"
        description="Ajusta preferencias de moneda, notificaciones y visualizacion."
      />

      <form className="card form-grid">
        <Select
          id="defaultCurrency"
          name="defaultCurrency"
          label="Moneda principal"
          options={[
            { value: 'ARS', label: 'Peso argentino (ARS)' },
            { value: 'USD', label: 'Dolar estadounidense (USD)' },
          ]}
          defaultValue="ARS"
        />
        <Select
          id="notificationMode"
          name="notificationMode"
          label="Alertas"
          options={[
            { value: 'all', label: 'Todas' },
            { value: 'critical', label: 'Solo importantes' },
            { value: 'none', label: 'Desactivadas' },
          ]}
          defaultValue="all"
        />
      </form>
    </section>
  )
}
