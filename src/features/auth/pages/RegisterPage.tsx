import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useAuth } from '@/app/providers/useAuth'
import { AuthShell } from '@/features/auth/components/AuthShell'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export const RegisterPage = () => {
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
      title="Crear cuenta"
      description="Empieza a ordenar tus gastos recurrentes en minutos."
      footer={
        <p>
          Ya tenes cuenta? <Link to="/login">Inicia sesion</Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit}>
        <Input id="fullName" name="fullName" label="Nombre" required />
        <Input id="email" name="email" label="Correo" type="email" required />
        <Input
          id="password"
          name="password"
          label="Contrasena"
          type="password"
          required
        />
        <Button fullWidth type="submit">
          Crear cuenta
        </Button>
      </form>
    </AuthShell>
  )
}
