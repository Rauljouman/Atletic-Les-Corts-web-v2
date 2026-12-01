import LegalLayout from '../../layouts/LegalLayout'
import { club } from '../../data/club'

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Política de privacitat">
      <section>
        <h2>1. Responsable del tractament</h2>
        <p>Entitat: {club.name}</p>
        <p>NIF: Pendent de confirmar</p>
        <p>Correu electrònic: {club.email}</p>
      </section>

      <section>
        <h2>2. Dades personals i finalitats</h2>
        <p>
          El tractament de dades personals relacionat amb les
          consultes, formularis i activitats del club haurà
          de limitar-se a les finalitats informades.
        </p>

        <p>
          Pendent de concretar els tractaments i les dades
          personals recollides pel lloc web.
        </p>
      </section>

      <section>
        <h2>3. Base jurídica</h2>
        <p>
          La base jurídica del tractament es determinarà
          segons la finalitat i el servei corresponent.
        </p>
      </section>

      <section>
        <h2>4. Conservació de les dades</h2>
        <p>
          Els terminis de conservació es determinaran segons
          la finalitat del tractament i les obligacions legals
          aplicables.
        </p>
      </section>

      <section>
        <h2>5. Destinataris de les dades</h2>
        <p>
          Pendent de concretar els proveïdors, destinataris
          i possibles transferències internacionals de dades.
        </p>
      </section>

      <section>
        <h2>6. Drets de les persones usuàries</h2>
        <p>
          Les persones usuàries poden exercir els drets
          d'accés, rectificació, supressió, oposició,
          limitació i portabilitat quan siguin aplicables.
        </p>

        <p>
          Contacte: <a href={`mailto:${club.email}`}>
            {club.email}
          </a>
        </p>

        <p>
          També poden presentar una reclamació davant
          l'Agència Espanyola de Protecció de Dades.
        </p>

        <a
          href="https://www.aepd.es"
          target="_blank"
          rel="noopener noreferrer"
        >
          www.aepd.es
        </a>
      </section>

      <section>
        <h2>7. Protecció de menors</h2>
        <p>
          El tractament de dades i imatges de persones menors
          d'edat haurà de respectar la normativa aplicable
          i les autoritzacions que siguin necessàries.
        </p>
      </section>
    </LegalLayout>
  )
}