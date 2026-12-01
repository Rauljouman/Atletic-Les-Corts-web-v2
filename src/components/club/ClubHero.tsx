import logo from '../../assets/logos/logo.png'

export default function ClubHero() {
  return (
    <section className="relative overflow-hidden bg-primary-soft py-14 text-secondary md:py-20">

      <img
        src={logo}
        alt=""
        className="pointer-events-none absolute -right-20 top-1/2 w-72 -translate-y-1/2 opacity-10 md:right-10 md:w-96"
      />

      <div className="relative mx-auto max-w-[1536px] px-4 sm:px-6 lg:px-8">

        <span className="text-lg font-bold uppercase tracking-widest text-primary-dark">
          Atlètic Les Corts Futsal
        </span>

        <h1 className="mb-5 mt-3 text-6xl uppercase md:text-8xl">
          El <span className="text-primary">club</span>
        </h1>

        <p className="max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
          Història, valors i un projecte de futur per
          continuar creixent a Les Corts.
        </p>

      </div>
    </section>
  )
}