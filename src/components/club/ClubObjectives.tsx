import { CheckCircle2 } from 'lucide-react'
import {
  clubObjectives,
  futureObjectives,
} from '../../data/clubHistory'

export default function ClubObjectives() {
  return (
    <section
      id="objectius"
      className="bg-background py-14 md:py-20"
    >

      <div className="mx-auto max-w-[1536px] px-4 sm:px-6 lg:px-8">

        <div className="grid items-stretch gap-8 lg:grid-cols-2">

          {/* Objectius actuals */}
          <article className="rounded-xl border border-border bg-white p-6 md:p-10">

            <span className="font-bold uppercase tracking-widest text-primary-dark">
              Projecció present
            </span>

            <h2 className="mb-8 mt-3 text-4xl uppercase md:text-5xl">
              Objectius del club
            </h2>

            <ul className="space-y-5">

              {clubObjectives.map(objective => (
                <li
                  key={objective}
                  className="flex items-start gap-3 text-lg leading-relaxed"
                >
                  <CheckCircle2
                    size={23}
                    className="mt-0.5 shrink-0 text-primary"
                  />

                  <span>{objective}</span>
                </li>
              ))}

            </ul>

          </article>

          {/* Futur del club */}
          <article className="relative flex flex-col overflow-hidden rounded-xl border border-primary/15 bg-primary-soft p-6 text-secondary md:p-10">

            <span className="font-bold uppercase tracking-widest text-primary-dark">
              Projecció 2030
            </span>

            <h2 className="mb-6 mt-3 text-4xl uppercase md:text-5xl">
              El futur del club
            </h2>

            <p className="mb-8 text-lg leading-relaxed text-muted">
              Continuem treballant per consolidar
              el nostre projecte esportiu i social.
            </p>

            <div className="space-y-5">

              {futureObjectives.map(objective => (
                <div
                  key={objective.id}
                  className="flex items-start gap-4 rounded-lg border border-primary/15 bg-white p-5"
                >

                  <span className="shrink-0 font-heading text-4xl font-bold text-primary">
                    0{objective.id}
                  </span>

                  <div>
                    <h3 className="mb-2 text-2xl md:text-3xl">
                      {objective.title}
                    </h3>

                    <p className="leading-relaxed text-muted">
                      {objective.description}
                    </p>
                  </div>

                </div>
              ))}

            </div>

            <div className="mt-auto pt-8">

              <div className="border-t border-primary/20 pt-6 text-center">

                <span className="font-heading text-7xl font-extrabold text-primary md:text-8xl">
                  2030
                </span>

              </div>

            </div>

          </article>

        </div>
      </div>
    </section>
  )
}