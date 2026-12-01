import { sponsors } from '../../data/sponsors'

export default function Sponsors() {
  return (
    <section className="border-y border-border bg-white py-12">
      <div className="mx-auto max-w-[1536px] px-4 text-center sm:px-6 lg:px-8">

        <span className="text-lg font-semibold uppercase tracking-widest text-primary-dark">
          Partners del club
        </span>

        <h2 className="mb-10 mt-2 text-4xl uppercase md:text-5xl">
          Amb el suport de
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">

          {sponsors.map(sponsor => (
            <a
              key={sponsor.id}
              href={sponsor.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram de ${sponsor.name}`}
              className="group flex h-36 w-36 items-center justify-center transition-transform duration-300 hover:-translate-y-1 md:h-40 md:w-40"
            >
              <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-lg md:h-32 md:w-32">

                <img
                  src={sponsor.image}
                  alt={sponsor.name}
                  loading="lazy"
                  style={{
                    transform: `scale(${sponsor.scale})`,
                  }}
                  className="h-full w-full object-contain"
                />

              </div>
            </a>
          ))}

        </div>
      </div>
    </section>
  )
}