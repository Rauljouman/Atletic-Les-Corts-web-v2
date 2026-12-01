import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import type { NavigationLink } from '../../../data/navigation'

interface Props {
  link: NavigationLink
}

export default function NavigationDropdown({ link }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()

  const isActive = pathname === link.path

  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false)
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setIsOpen(false)
        }
      }}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(prev => !prev)}
        className={`flex items-center gap-1 py-6 text-lg font-semibold uppercase transition-colors ${
          isActive
            ? 'text-primary'
            : 'text-white hover:text-primary'
        }`}
      >
        {link.label}

        <ChevronDown
          size={18}
          className={`transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 min-w-48 rounded-b-lg border-t-2 border-primary bg-secondary shadow-xl">
          {link.children?.map(child => (
            <Link
              key={child.path}
              to={child.path}
              onClick={() => setIsOpen(false)}
              className="block px-5 py-3 text-white transition-colors hover:bg-white/10 hover:text-primary"
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}