import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useAuth } from '@/app/providers/useAuth'
import { AuthShell } from '@/features/auth/components/AuthShell'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export const LoginPage = () => {
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '')
    const password = String(formData.get('password') ?? '')

    login(email, password)
    navigate('/dashboard')
  }

  return (
    <AuthShell
      title="Iniciar sesion"
      description="Ingresa para ver tus suscripciones y proximos cobros."
      footer={
        <p>
          No tenes cuenta? <Link to="/register">Registrate</Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit}>
        <Input id="email" name="email" label="Correo" type="email" required />
        <Input
          id="password"
          name="password"
          label="Contrasena"
          type="password"
          required
        />
        <div className="auth-actions">
          <Link to="/forgot-password">Olvide mi contrasena</Link>
        </div>
        <Button fullWidth type="submit">
          Entrar a RadarSub
        </Button>
      </form>
    </AuthShell>
  )
}
