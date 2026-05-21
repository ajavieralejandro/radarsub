import { NavLink } from 'react-router-dom'

import { navigationItems } from '@/components/layout/navigation'

type SidebarProps = {
  isOpen: boolean
  onClose: () => void
}

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  return (
    <>
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="brand-block">
          <span className="brand-chip">RadarSub</span>
          <p>Tu radar de suscripciones y cobros recurrentes.</p>
        </div>
        <nav>
          {navigationItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
              onClick={onClose}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      {isOpen ? <button className="sidebar-backdrop" onClick={onClose} /> : null}
    </>
  )
}
