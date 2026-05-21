import type { PropsWithChildren, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type AuthShellProps = PropsWithChildren<{
  title: string
  description: string
  footer?: ReactNode
}>

export const AuthShell = ({
  title,
  description,
  footer,
  children,
}: AuthShellProps) => {
  return (
    <main className="auth-page">
      <section className="auth-card card">
        <span className="brand-chip">RadarSub</span>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="auth-form">{children}</div>
        {footer ? <footer>{footer}</footer> : null}
      </section>
      <aside className="auth-copy">
        <h2>Tu radar de suscripciones, debitos y cobros recurrentes.</h2>
        <p>
          Ordena tus gastos fijos, detecta aumentos y toma decisiones con calma.
        </p>
        <Link to="/register" className="text-link">
          Aun no tenes cuenta? Crear cuenta
        </Link>
      </aside>
    </main>
  )
}
