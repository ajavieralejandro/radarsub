import { EmptyState } from '@/components/feedback/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'

export const ClaimsPage = () => {
  return (
    <section className="stack-lg">
      <PageHeader
        title="Reclamos y bajas"
        description="Gestion asistida para reportar cobros o iniciar cancelaciones."
      />
      <EmptyState
        title="Modulo futuro"
        description="Este espacio estara listo para iniciar reclamos con textos sugeridos."
      />
    </section>
  )
}
