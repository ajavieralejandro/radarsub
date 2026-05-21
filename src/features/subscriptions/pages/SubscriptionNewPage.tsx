import type { FormEvent } from 'react'
import { useState } from 'react'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { PageHeader } from '@/components/ui/PageHeader'
import { Select } from '@/components/ui/Select'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'

export const SubscriptionNewPage = () => {
  const [showConfirm, setShowConfirm] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setShowConfirm(true)
  }

  return (
    <section className="stack-lg">
      <PageHeader
        title="Nueva suscripcion"
        description="Carga una suscripcion manualmente para empezar a controlar tus gastos."
      />

      <form className="card form-grid" onSubmit={handleSubmit}>
        <Input id="name" name="name" label="Nombre del servicio" required />
        <Input id="provider" name="provider" label="Proveedor" required />
        <Input id="amount" name="amount" label="Monto" type="number" required />
        <Select
          id="currency"
          name="currency"
          label="Moneda"
          options={[
            { value: 'ARS', label: 'ARS' },
            { value: 'USD', label: 'USD' },
          ]}
        />
        <Select
          id="frequency"
          name="frequency"
          label="Frecuencia"
          options={[
            { value: 'monthly', label: 'Mensual' },
            { value: 'yearly', label: 'Anual' },
            { value: 'weekly', label: 'Semanal' },
          ]}
        />
        <Input
          id="nextBillingDate"
          name="nextBillingDate"
          label="Proximo cobro"
          type="date"
          required
        />
        <Select
          id="category"
          name="category"
          label="Categoria"
          options={[
            { value: 'Streaming', label: 'Streaming' },
            { value: 'Productividad', label: 'Productividad' },
            { value: 'Bienestar', label: 'Bienestar' },
            { value: 'Servicios', label: 'Servicios' },
          ]}
        />
        <Button type="submit">Guardar suscripcion</Button>
      </form>

      <ConfirmDialog
        isOpen={showConfirm}
        title="Suscripcion guardada"
        message="Se guardo correctamente en este entorno mock."
        onCancel={() => setShowConfirm(false)}
        onConfirm={() => setShowConfirm(false)}
      />
    </section>
  )
}
