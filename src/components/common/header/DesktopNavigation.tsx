import { NavLink } from 'react-router-dom'
import { navigationLinks } from '../../../data/navigation'

export default function DesktopNavigation() {
  return (
    <nav className="hidden lg:flex items-center gap-8">
      {navigationLinks.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          end={link.path === '/'}
          className={({ isActive }) =>
            `relative py-6 text-lg font-semibold uppercase transition-colors ${
              isActive ? 'text-primary' : 'text-white hover:text-primary'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}