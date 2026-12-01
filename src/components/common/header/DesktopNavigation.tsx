import { NavLink } from 'react-router-dom'
import { navigationLinks } from '../../../data/navegation'

export default function DesktopNavigation() {
  return (
    <nav className="hidden lg:flex items-center gap-6">
      {navigationLinks.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          end={link.path === '/'}
          className={({ isActive }) =>
            `relative py-6 text-sm font-semibold uppercase transition-colors ${
              isActive
                ? 'text-primary'
                : 'text-white hover:text-primary'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}