import logo from '../../assets/logos/logo.png'

export default function ContactHero() {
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

        <h1 className="mb-5 mt-3 text-5xl uppercase md:text-7xl">
          Contacta amb <span className="text-primary">nosaltres</span>
        </h1>

        <p className="max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
          Tens algun dubte, vols formar part del club o
          necessites més informació? Estem aquí per ajudar-te.
        </p>

      </div>
    </section>
  )
}