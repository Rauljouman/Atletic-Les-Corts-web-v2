import logo from '../../assets/logos/logo.png'

export default function ClubHistory() {
  return (
    <section
      id="historia"
      className="scroll-mt-8 bg-white py-14 md:py-20"
    >

      <div className="mx-auto grid max-w-[1536px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">

        <div>
          <span className="font-bold uppercase tracking-widest text-primary-dark">
            La nostra història
          </span>

          <h2 className="mb-6 mt-3 text-4xl uppercase md:text-6xl">
            Arrelats a Les Corts

            <span className="block text-primary">
              des de 2017
            </span>
          </h2>

          <div className="space-y-5 text-lg leading-relaxed text-muted">

            <p>
              L’Atlètic Les Corts neix l’any 2017 fruit
              de la fusió entre dos clubs del barri:
              Sang Culer Cor Català i Corsica Futsal.
            </p>

            <p>
              Amb aquesta unió, el projecte va adquirir
              una identitat sòlida i profundament arrelada
              a Les Corts.
            </p>

            <p>
              Des d’aleshores, el pavelló ha estat el punt
              de trobada on nens, nenes i joves aprenen
              els secrets del futbol sala sota una metodologia
              basada en la cohesió col·lectiva, la passió
              pel joc i l’orgull del nostre barri.
            </p>

          </div>
        </div>

        <div className="relative flex min-h-80 flex-col items-center justify-center overflow-hidden rounded-xl border border-border bg-surface-alt p-10 text-center">

          <img
            src={logo}
            alt="Escut Atlètic Les Corts Futsal"
            className="h-48 w-48 object-contain md:h-64 md:w-64"
          />

          <span className="mt-6 font-heading text-4xl font-bold text-primary">
            DES DE 2017
          </span>

          <p className="mt-2 text-lg text-muted">
            Un club, un barri, una família.
          </p>

        </div>

      </div>
    </section>
  )
}