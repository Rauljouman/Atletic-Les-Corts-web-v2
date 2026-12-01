import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import ClubLogo from '../header/ClubLogo'
import SocialLinks from '../header/SocialLinks'
import { navigationLinks } from '../../../data/navigation'
import { legalLinks } from '../../../data/legalLinks'
import { club } from '../../../data/club'

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="mx-auto max-w-[1536px] px-4 py-12 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 items-start gap-y-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-[1.2fr_0.8fr_1.2fr_1fr] lg:gap-x-12">

          {/* Identitat del club */}
          <div className="flex flex-col gap-5">
            <ClubLogo />

            <p className="text-lg leading-6 text-gray-300">
              Un club, una família. Passió pel futbol sala.
            </p>

            <SocialLinks />
          </div>

          {/* Navegació */}
          <div>
            <h3 className="mb-4 text-2xl uppercase text-primary">
              Navegació
            </h3>

            <nav
              aria-label="Navegació del peu de pàgina"
              className="flex flex-col gap-3 text-lg leading-6"
            >
              {navigationLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-gray-300 transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contacte */}
          <div>
            <h3 className="mb-4 text-2xl uppercase text-primary">
              Contacte
            </h3>

            <div className="flex flex-col gap-3 text-lg leading-6 text-gray-300">

              <a
                href={club.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-primary"
              >
                <MapPin
                  size={20}
                  className="mt-0.5 shrink-0 text-primary"
                />

                <span>
                  {club.address}
                  <br />
                  {club.city}
                </span>
              </a>

              <a
                href={`tel:${club.phoneLink}`}
                className="flex items-center gap-3 transition-colors hover:text-primary"
              >
                <Phone
                  size={20}
                  className="shrink-0 text-primary"
                />
                {club.phone}
              </a>

              <a
                href={`mailto:${club.email}`}
                className="flex items-start gap-3 transition-colors hover:text-primary"
              >
                <Mail
                  size={20}
                  className="mt-0.5 shrink-0 text-primary"
                />

                <span className="min-w-0 break-all">
                  {club.email}
                </span>
              </a>

            </div>
          </div>

          {/* Informació legal */}
          <div>
            <h3 className="mb-4 text-2xl uppercase text-primary">
              Informació legal
            </h3>

            <nav
              aria-label="Informació legal"
              className="flex flex-col gap-3 text-lg leading-6"
            >
              {legalLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-gray-300 transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} {club.name}.
          Tots els drets reservats.
        </div>

      </div>
    </footer>
  )
}