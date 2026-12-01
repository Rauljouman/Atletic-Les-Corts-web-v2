import ContactHero from '../components/contact/ContactHero'
import ContactForm from '../components/contact/ContactForm'
import ContactInfo from '../components/contact/ContactInfo'
import ContactFAQ from '../components/contact/ContactFAQ'

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <section className="bg-background py-12 md:py-16">

        <div className="mx-auto grid max-w-[1536px] items-start gap-8 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:px-8">

          <ContactForm />

          <ContactInfo />

        </div>

      </section>
      <ContactFAQ />
    </>
  )
}