import { NavLink } from 'react-router-dom'
import { navigationLinks } from '../../../data/navigation'
import NavigationDropdown from './NavigationDropdown'

export default function DesktopNavigation() {
  return (
    <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
      {navigationLinks.map(link =>
        link.children?.length ? (
          <NavigationDropdown
            key={link.path}
            link={link}
          />
        ) : (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) =>
              `relative py-6 text-lg font-semibold uppercase transition-colors ${
                isActive
                  ? 'text-primary'
                  : 'text-white hover:text-primary'
              }`
            }
          >
            {link.label}
          </NavLink>
        )
      )}
    </nav>
  )
}