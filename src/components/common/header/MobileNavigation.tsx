import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { navigationLinks } from '../../../data/navigation'
import SocialLinks from './SocialLinks'

export default function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Tancar menú' : 'Obrir menú'}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="p-2 text-white transition-colors hover:text-primary"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {isOpen && (
        <nav
          id="mobile-navigation"
          className="absolute left-0 right-0 top-full z-50 flex flex-col gap-2 border-t border-white/10 bg-secondary p-4 shadow-lg"
        >
          {navigationLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setIsOpen(prev => !prev)}
              className={({ isActive }) =>
                `rounded-md px-4 py-3 font-semibold uppercase transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-white hover:bg-white/10'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="mt-4 flex justify-center border-t border-white/20 pt-5">
            <SocialLinks />
          </div>
        </nav>
      )}
    </div>
  )
}