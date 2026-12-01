import LegalLayout from '../../layouts/LegalLayout'
import { legal } from '../../data/legal'

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Política de privacitat">

      <section>
        <h2>1. Responsable del tractament</h2>

        <p>
          <strong>Responsable:</strong> {legal.legalName}
        </p>

        <p>
          <strong>NIF:</strong>{' '}
          {legal.nif || 'Pendent de confirmar'}
        </p>

        <p>
          <strong>Domicili social:</strong>{' '}
          {legal.registeredAddress || 'Pendent de confirmar'}
        </p>

        <p>
          <strong>Contacte:</strong>{' '}
          <a href={`mailto:${legal.privacyContact}`}>
            {legal.privacyContact}
          </a>
        </p>
      </section>

      <section>
        <h2>2. Dades personals tractades</h2>

        <p>
          Mitjançant les consultes rebudes per correu
          electrònic, el club pot tractar les dades següents:
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>Nom i cognoms.</li>
          <li>Adreça de correu electrònic.</li>
          <li>Telèfon de contacte, si es facilita.</li>
          <li>Motiu de la consulta.</li>
          <li>Contingut del missatge.</li>
        </ul>

        <p className="mt-4">
          El proveïdor d'allotjament també pot tractar
          informació tècnica, com ara l'adreça IP,
          per garantir el funcionament i la seguretat
          del lloc web.
        </p>
      </section>

      <section>
        <h2>3. Finalitat del tractament</h2>

        <p>
          Les dades personals facilitades mitjançant
          les consultes es tracten per:
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>Atendre i respondre les consultes rebudes.</li>
          <li>Facilitar informació sobre el club.</li>
          <li>Gestionar sol·licituds d'informació sobre els equips.</li>
          <li>Atendre propostes de col·laboració i patrocini.</li>
        </ul>
      </section>

      <section>
        <h2>4. Base jurídica del tractament</h2>

        <p>
          La base jurídica proposada per a les consultes
          generals és l'interès legítim del club a
          atendre les comunicacions rebudes, sempre
          respectant els drets de les persones interessades.
        </p>

        <p>
          Quan la consulta estigui relacionada amb una
          possible inscripció o contractació, el tractament
          podrà basar-se en l'aplicació de mesures
          precontractuals sol·licitades per la persona interessada.
        </p>
      </section>

      <section>
        <h2>5. Conservació de les dades</h2>

        <p>
          Les dades es conservaran durant el temps
          necessari per gestionar i respondre les consultes,
          així com durant els terminis necessaris per
          complir les obligacions legals aplicables.
        </p>
      </section>

      <section>
        <h2>6. Proveïdors de serveis</h2>

        <p>
          Els serveis tecnològics previstos per al
          funcionament del lloc web són:
        </p>

        <ul className="list-disc space-y-3 pl-6">
          <li>
            <strong>Allotjament web:</strong>{' '}
            {legal.hostingProvider}.

            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2"
            >
              Política de privacitat
            </a>
          </li>

          <li>
            <strong>Correu electrònic:</strong>{' '}
            {legal.emailProvider}.

            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2"
            >
              Política de privacitat
            </a>
          </li>
        </ul>

        <p className="mt-4">
          Les condicions del tractament i les garanties
          aplicables a les possibles transferències
          internacionals de dades s'han de confirmar
          segons els serveis contractats.
        </p>
      </section>

      <section>
        <h2>7. Drets de les persones interessades</h2>

        <p>
          Les persones interessades poden exercir,
          quan siguin aplicables, els drets següents:
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>Accés a les dades personals.</li>
          <li>Rectificació de dades inexactes.</li>
          <li>Supressió de les dades.</li>
          <li>Oposició al tractament.</li>
          <li>Limitació del tractament.</li>
          <li>Portabilitat de les dades.</li>
          <li>Retirada del consentiment, quan sigui aplicable.</li>
        </ul>

        <p className="mt-4">
          Per exercir aquests drets, pots contactar amb
          nosaltres mitjançant{' '}
          <a href={`mailto:${legal.privacyContact}`}>
            {legal.privacyContact}
          </a>.
        </p>

        <p>
          També tens dret a presentar una reclamació
          davant l'Agència Espanyola de Protecció de Dades.
        </p>

        <a
          href="https://www.aepd.es/"
          target="_blank"
          rel="noopener noreferrer"
        >
          www.aepd.es
        </a>
      </section>

      <section>
        <h2>8. Fotografies i drets d'imatge</h2>

        <p>
          El lloc web pot mostrar fotografies relacionades
          amb els equips, partits i activitats esportives
          del club.
        </p>

        <p>
          La publicació d'imatges de persones identificables
          ha de disposar d'una base jurídica adequada i
          respectar els drets d'imatge de les persones afectades.
        </p>

        <p>
          En el cas de persones menors d'edat,
          s'aplicaran les garanties i autoritzacions
          que corresponguin.
        </p>

        <p>
          Qualsevol consulta relacionada amb la publicació
          d'imatges es pot dirigir al correu electrònic
          de contacte del club.
        </p>
      </section>

      <section>
        <h2>9. Xarxes socials</h2>

        <p>
          El lloc web conté enllaços als perfils
          del club a Instagram, TikTok i YouTube.
          L'accés a aquestes plataformes està subjecte
          a les seves respectives polítiques de privacitat.
        </p>
      </section>

      <section>
        <h2>10. Seguretat de les dades</h2>

        <p>
          El club ha d'aplicar les mesures tècniques
          i organitzatives adequades per protegir
          les dades personals davant accessos no
          autoritzats, pèrdues o usos indeguts.
        </p>
      </section>

    </LegalLayout>
  )
}