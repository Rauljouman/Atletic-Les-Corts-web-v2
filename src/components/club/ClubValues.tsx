import {
  Handshake,
  Dumbbell,
  UsersRound,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'

import { clubValues } from '../../data/clubHistory'

const icons = [
  Handshake,
  Dumbbell,
  UsersRound,
  ShieldCheck,
  TrendingUp,
]

export default function ClubValues() {
  return (
    <section id="valors" className="scroll-mt-8 bg-white py-14 md:py-20">

      <div className="mx-auto max-w-[1536px] px-4 sm:px-6 lg:px-8">

        <div className="mb-12 max-w-3xl">
          <span className="font-bold uppercase tracking-widest text-primary-dark">
            Identitat atlètica
          </span>

          <h2 className="mt-3 text-4xl uppercase md:text-6xl">
            Formem persones abans que esportistes
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-muted">
            Més enllà dels marcadors i els títols,
            el nostre compromís és transmetre principis
            que acompanyaran els nostres jugadors
            durant tota la vida.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

          {clubValues.map((value, index) => {
            const Icon = icons[index]

            return (
              <article
                key={value.id}
                className="group rounded-xl border border-border bg-background p-6 transition-colors hover:border-primary"
              >

                <div className="mb-6 flex items-center justify-between">

                  <Icon
                    size={36}
                    className="text-primary"
                  />

                  <span className="font-heading text-3xl font-bold text-gray-300">
                    0{value.id}
                  </span>

                </div>

                <h3 className="mb-3 text-3xl uppercase">
                  {value.title}
                </h3>

                <p className="text-lg leading-relaxed text-muted">
                  {value.description}
                </p>

              </article>
            )
          })}

        </div>
      </div>
    </section>
  )
}