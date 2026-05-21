import { Link } from 'react-router-dom'

import { AuthShell } from '@/features/auth/components/AuthShell'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export const ForgotPasswordPage = () => {
  return (
    <AuthShell
      title="Recuperar contrasena"
      description="Te enviamos un enlace seguro para crear una nueva contrasena."
      footer={
        <p>
          Volver a <Link to="/login">Iniciar sesion</Link>
        </p>
      }
    >
      <form>
        <Input id="email" name="email" label="Correo" type="email" required />
        <Button fullWidth type="submit">
          Enviar enlace
        </Button>
      </form>
    </AuthShell>
  )
}
