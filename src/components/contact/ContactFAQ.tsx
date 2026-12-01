import { ChevronDown } from 'lucide-react'
import { contactFaq } from '../../data/contactFaq'

export default function ContactFAQ() {
  return (
    <section className="bg-background py-14 md:py-20">

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        <div className="mb-10 text-center">

          <span className="font-bold uppercase tracking-widest text-primary-dark">
            Resolem els teus dubtes
          </span>

          <h2 className="mt-3 text-4xl uppercase md:text-5xl">
            Preguntes freqüents
          </h2>

          <p className="mt-4 text-lg text-muted">
            Troba resposta a les consultes més habituals
            sobre el nostre club.
          </p>

        </div>

        <div className="space-y-4">

          {contactFaq.map(item => (
            <details
              key={item.id}
              name="contact-faq"
              className="group overflow-hidden rounded-xl border border-border bg-white open:border-primary/40"
            >

              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-semibold transition-colors hover:text-primary-dark [&::-webkit-details-marker]:hidden md:p-6">

                {item.question}

                <ChevronDown
                  size={24}
                  className="shrink-0 text-primary transition-transform group-open:rotate-180"
                />

              </summary>

              <div className="border-t border-border px-5 py-5 leading-relaxed text-muted md:px-6">

                {item.answer}

              </div>

            </details>
          ))}

        </div>
      </div>
    </section>
  )
}