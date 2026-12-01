import { useState } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { navigationLinks } from '../../../data/navigation'
import SocialLinks from './SocialLinks'

export default function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isClubOpen, setIsClubOpen] = useState(false)

  const { pathname } = useLocation()

  function closeMenu() {
    setIsOpen(false)
    setIsClubOpen(false)
  }

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => {
          if (isOpen) {
            closeMenu()
          } else {
            setIsOpen(true)
          }
        }}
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
          className="absolute left-0 right-0 top-full z-50 flex max-h-[80dvh] flex-col gap-2 overflow-y-auto border-t border-white/10 bg-secondary p-4 shadow-lg"
        >
          {navigationLinks.map(link =>
            link.children?.length ? (
              <div key={link.path}>

                <button
                  type="button"
                  aria-expanded={isClubOpen}
                  onClick={() => setIsClubOpen(prev => !prev)}
                  className={`flex w-full items-center justify-between rounded-md px-4 py-3 font-semibold uppercase ${
                    pathname === link.path
                      ? 'bg-primary/10 text-primary'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}

                  <ChevronDown
                    size={20}
                    className={`transition-transform ${
                      isClubOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isClubOpen && (
                  <div className="ml-4 mt-2 flex flex-col gap-1">
                    {link.children.map(child => (
                      <Link
                        key={child.path}
                        to={child.path}
                        onClick={closeMenu}
                        className="rounded-md px-4 py-3 text-gray-300 transition-colors hover:bg-white/10 hover:text-primary"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={closeMenu}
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
            )
          )}

          <div className="mt-4 flex justify-center border-t border-white/20 pt-5">
            <SocialLinks />
          </div>
        </nav>
      )}
    </div>
  )
}