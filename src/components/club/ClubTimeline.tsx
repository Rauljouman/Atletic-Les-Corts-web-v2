import { timeline } from '../../data/clubHistory'

export default function ClubTimeline() {
  return (
    <section id="cronologia" className="bg-background py-14 md:py-20">

      <div className="mx-auto max-w-[1536px] px-4 sm:px-6 lg:px-8">

        <div className="mb-12 text-center">

          <span className="font-bold uppercase tracking-widest text-primary-dark">
            El nostre recorregut
          </span>

          <h2 className="mt-3 text-4xl uppercase md:text-5xl">
            De la fundació a l'horitzó 2030
          </h2>

          <p className="mt-4 text-lg text-muted">
            Un creixement sostingut des de la base.
          </p>

        </div>

        <div className="relative mx-auto max-w-4xl">

          <div className="absolute bottom-0 left-4 top-0 w-0.5 bg-primary/30 md:left-1/2" />

          {timeline.map((item, index) => (
            <div
              key={item.year}
              className={`relative mb-8 pl-12 md:flex md:pl-0 ${
                index % 2 === 0
                  ? 'md:justify-start'
                  : 'md:justify-end'
              }`}
            >

              <div className="absolute left-2 top-7 h-4 w-4 rounded-full border-4 border-white bg-primary md:left-1/2 md:-translate-x-1/2" />

              <article className="rounded-xl border border-border bg-white p-6 shadow-sm md:w-[45%]">

                <span className="font-heading text-4xl font-bold text-primary-dark">
                  {item.year}
                </span>

                <h3 className="my-3 text-3xl">
                  {item.title}
                </h3>

                <p className="text-lg leading-relaxed text-muted">
                  {item.description}
                </p>

              </article>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}