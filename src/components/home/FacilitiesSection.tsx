import {
  MapPin,
  Bus,
  TrainFront,
  Clock,
  ArrowUpRight,
} from 'lucide-react'

import facilitiesImage from '../../assets/images/instalaciones.jpg'
import { club } from '../../data/club'

export default function FacilitiesSection() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1536px] px-4 sm:px-6 lg:px-8">

        <span className="font-bold uppercase tracking-widest text-primary-dark">
          La nostra casa
        </span>

        <h2 className="mb-8 mt-2 text-4xl uppercase md:text-5xl">
          Instal·lacions oficials
        </h2>

        <div className="grid items-stretch gap-8 lg:grid-cols-[1.15fr_1fr]">

          {/* Fotografia */}
          <div className="relative min-h-[300px] overflow-hidden rounded-xl md:min-h-[380px]">

            <img
              src={facilitiesImage}
              alt="Pista del Poliesportiu Arístides Maillol"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">

              <span className="text-sm font-bold uppercase tracking-widest text-primary">
                Atlètic Les Corts
              </span>

              <h3 className="mt-1 text-4xl">
                Arístides Maillol
              </h3>

              <p className="mt-2 text-gray-200">
                La casa del nostre club
              </p>

            </div>
          </div>

          {/* Informació */}
          <div className="flex flex-col justify-center rounded-xl border border-border p-6 md:p-8">

            <h3 className="mb-5 text-3xl md:text-4xl">
              Poliesportiu Arístides Maillol
            </h3>

            <div className="mb-6 flex items-start gap-3">
              <MapPin
                size={24}
                className="mt-1 shrink-0 text-primary"
              />

              <div>
                <p className="text-lg font-medium">
                  {club.address}
                </p>

                <p className="text-muted">
                  {club.city}
                </p>
              </div>
            </div>

            {/* Transport */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="rounded-lg bg-background p-4">
                <TrainFront
                  size={25}
                  className="mb-3 text-primary"
                />

                <h4 className="mb-3 text-2xl">Metro</h4>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-green-700 px-2 py-1 text-sm font-bold text-white">
                      L3
                    </span>
                    <span>Palau Reial</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded bg-blue-700 px-2 py-1 text-sm font-bold text-white">
                      L5
                    </span>
                    <span>Collblanc</span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-background p-4">
                <Bus
                  size={25}
                  className="mb-3 text-primary"
                />

                <h4 className="mb-3 text-2xl">Autobús</h4>

                <div className="flex flex-wrap gap-2">
                  {['7', '33', '54', '113', 'H6', 'D20'].map(line => (
                    <span
                      key={line}
                      className="rounded border border-border bg-white px-2 py-1 text-sm font-semibold"
                    >
                      {line}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Horaris */}
            <div className="my-6 flex items-start gap-3">

              <Clock
                size={24}
                className="mt-1 shrink-0 text-primary"
              />

              <div>
                <p className="font-semibold">
                  Horaris de joc
                </p>

                <p className="text-muted">
                  Caps de setmana segons calendari oficial FCF
                </p>
              </div>

            </div>

            <a
              href={club.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 rounded-md bg-secondary px-6 py-4 font-bold text-white transition-colors hover:bg-primary hover:text-secondary"
            >
              Com arribar-hi
              <ArrowUpRight size={22} />
            </a>

          </div>
        </div>

      </div>
    </section>
  )
}