import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react'
import { FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa'
import { club } from '../../data/club'
import { socialLinks } from '../../data/socialLinks'

const socials = [
  {
    name: 'Instagram',
    url: socialLinks.instagram,
    icon: FaInstagram,
  },
  {
    name: 'YouTube',
    url: socialLinks.youtube,
    icon: FaYoutube,
  },
  {
    name: 'TikTok',
    url: socialLinks.tiktok,
    icon: FaTiktok,
  },
]

export default function ContactInfo() {
  return (
    <aside className="space-y-6">

      {/* Dades de contacte */}
      <article className="rounded-xl border border-border bg-white p-6 md:p-8">

        <h2 className="mb-6 text-3xl uppercase">
          Dades de contacte
        </h2>

        <div className="space-y-6">

          <a
            href={club.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-4"
          >
            <div className="rounded-lg bg-primary-soft p-3 text-primary-dark">
              <MapPin size={24} />
            </div>

            <div className="min-w-0">
              <h3 className="mb-1 text-2xl">
                On som
              </h3>

              <p className="text-muted group-hover:text-primary-dark">
                {club.address}
              </p>

              <p className="text-muted">
                {club.city}
              </p>
            </div>
          </a>

          <a
            href={`tel:${club.phoneLink}`}
            className="group flex items-start gap-4"
          >
            <div className="rounded-lg bg-primary-soft p-3 text-primary-dark">
              <Phone size={24} />
            </div>

            <div>
              <h3 className="mb-1 text-2xl">
                Telèfon
              </h3>

              <p className="text-muted group-hover:text-primary-dark">
                {club.phone}
              </p>
            </div>
          </a>

          <a
            href={`mailto:${club.email}`}
            className="group flex items-start gap-4"
          >
            <div className="rounded-lg bg-primary-soft p-3 text-primary-dark">
              <Mail size={24} />
            </div>

            <div className="min-w-0">
              <h3 className="mb-1 text-2xl">
                Correu electrònic
              </h3>

              <p className="break-all text-muted group-hover:text-primary-dark">
                {club.email}
              </p>
            </div>
          </a>

        </div>

      </article>

      {/* Xarxes socials */}
      <article className="rounded-xl border border-border bg-white p-6 md:p-8">

        <h2 className="mb-3 text-3xl uppercase">
          Segueix-nos
        </h2>

        <p className="mb-6 text-muted">
          No et perdis cap novetat del club.
        </p>

        <div className="space-y-3">

          {socials.map(({ name, url, icon: Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-lg bg-background p-4 transition-colors hover:bg-primary-soft"
            >
              <Icon size={28} className="text-secondary" />

              <span className="flex-1 text-lg font-semibold">
                {name}
              </span>

              <ArrowUpRight
                size={20}
                className="text-muted group-hover:text-primary-dark"
              />
            </a>
          ))}

        </div>

      </article>

      {/* Informació addicional */}
      <article className="rounded-xl border border-primary/15 bg-primary-soft p-6 md:p-8">

        <h2 className="mb-3 text-3xl uppercase">
          Vols jugar amb nosaltres?
        </h2>

        <p className="leading-relaxed text-muted">
          Si vols formar part de l'Atlètic Les Corts,
          contacta amb nosaltres per consultar la disponibilitat
          de places i les proves d'accés.
        </p>

      </article>

    </aside>
  )
}