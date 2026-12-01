import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function JoinClubSection() {
  return (
    <section className="bg-primary py-14">

      <div className="mx-auto flex max-w-[1536px] flex-col items-start justify-between gap-8 px-6 lg:flex-row lg:items-center lg:px-8">

        <div className="max-w-3xl">

          <span className="font-semibold uppercase tracking-widest text-secondary">
            Uneix-te al nostre projecte
          </span>

          <h2 className="mb-4 mt-2 text-4xl uppercase text-secondary md:text-5xl">
            Vols formar part del club?
          </h2>

          <p className="text-lg text-secondary">
            Tens qualsevol dubte o consulta? Contacta amb
            nosaltres i descobreix com sumar-te a la família
            de l’Atlètic Les Corts.
          </p>

        </div>

        <Link
          to="/contacte"
          className="inline-flex shrink-0 items-center gap-3 rounded-md bg-secondary px-8 py-4 font-bold text-white transition-colors hover:bg-black"
        >
          Contacta ara
          <ArrowRight size={22} />
        </Link>

      </div>
    </section>
  )
}