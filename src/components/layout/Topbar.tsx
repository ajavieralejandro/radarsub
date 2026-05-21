import { useAuth } from '@/app/providers/useAuth'
import { Button } from '@/components/ui/Button'

type TopbarProps = {
  onToggleSidebar: () => void
}

export const Topbar = ({ onToggleSidebar }: TopbarProps) => {
  const { userName, logout } = useAuth()

  return (
    <header className="topbar card">
      <div className="topbar-left">
        <button className="menu-trigger" onClick={onToggleSidebar}>
          Menu
        </button>
        <div>
          <h2>RadarSub</h2>
          <p>Controla tus gastos recurrentes sin complicarte.</p>
        </div>
      </div>
      <div className="topbar-right">
        <div className="avatar">{userName.charAt(0).toUpperCase()}</div>
        <span>{userName}</span>
        <Button variant="ghost" onClick={logout}>
          Salir
        </Button>
      </div>
    </header>
  )
}
