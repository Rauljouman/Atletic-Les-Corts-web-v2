import { Link } from 'react-router-dom'
import {
  Users,
  Newspaper,
  Shield,
  MapPin,
  ArrowRight,
} from 'lucide-react'

const stats = [
  { value: '2017', label: 'Fundació' },
  { value: '124', label: 'Esportistes federats' },
  { value: '9', label: 'Equips oficials' },
  { value: 'FCF', label: 'Fed. Catalana Futbol' },
]

const links = [
  {
    title: 'Equips',
    description: 'Totes les nostres categories federades',
    path: '/equips',
    icon: Users,
  },
  {
    title: 'Actualitat',
    description: 'Últimes novetats i resultats del club',
    path: '/actualitat',
    icon: Newspaper,
  },
  {
    title: 'El club',
    description: 'Història, objectius i valors formatius',
    path: '/club',
    icon: Shield,
  },
  {
    title: 'Instal·lacions',
    description: 'Poliesportiu Arístides Maillol',
    path: '/club#installacions',
    icon: MapPin,
  },
]

export default function QuickLinks() {
  return (
    <section className="bg-background">

      {/* Estadístiques */}
      <div className="bg-secondary">
        <div className="mx-auto grid max-w-[1536px] grid-cols-2 gap-6 px-6 py-8 lg:grid-cols-4">
          {stats.map(stat => (
            <div key={stat.label} className="text-center">
              <strong className="block font-heading text-4xl font-bold text-primary md:text-5xl">
                {stat.value}
              </strong>

              <span className="text-base text-gray-300">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Accessos ràpids */}
      <div className="mx-auto grid max-w-[1536px] grid-cols-1 gap-5 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">

        {links.map(({ title, description, path, icon: Icon }) => (
          <Link
            key={path}
            to={path}
            className="group rounded-xl border border-border bg-surface p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-md"
          >
            <Icon size={34} className="mb-5 text-primary" />

            <h2 className="mb-2 text-3xl uppercase">
              {title}
            </h2>

            <p className="mb-6 text-muted">
              {description}
            </p>

            <ArrowRight
              size={24}
              className="text-primary transition-transform group-hover:translate-x-2"
            />
          </Link>
        ))}

      </div>
    </section>
  )
}