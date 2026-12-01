import LegalLayout from '../../layouts/LegalLayout'
import { legal } from '../../data/legal'

export default function LegalNoticePage() {
  return (
    <LegalLayout title="Avís legal">

      <section>
        <h2>1. Identificació del titular</h2>

        <p>
          El present lloc web té com a finalitat donar a
          conèixer l'activitat esportiva i social del club.
        </p>

        <ul className="space-y-2">
          <li>
            <strong>Titular:</strong> {legal.legalName}
          </li>

          <li>
            <strong>NIF:</strong>{' '}
            {legal.nif || 'Pendent de confirmar'}
          </li>

          <li>
            <strong>Domicili social:</strong>{' '}
            {legal.registeredAddress || 'Pendent de confirmar'}
          </li>

          <li>
            <strong>Registre d'entitats esportives:</strong>{' '}
            {legal.registryNumber || 'Pendent de confirmar'}
          </li>

          <li>
            <strong>Correu electrònic:</strong>{' '}
            <a href={`mailto:${legal.email}`}>
              {legal.email}
            </a>
          </li>

          <li>
            <strong>Telèfon:</strong> {legal.phone}
          </li>

          <li>
            <strong>Lloc web:</strong>{' '}
            <a href={legal.website}>{legal.website}</a>
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Objecte del lloc web</h2>

        <p>
          Aquest lloc web té caràcter informatiu i té com
          a objectiu presentar el club, els seus equips,
          la seva història, els seus valors, les instal·lacions,
          els patrocinadors i l'actualitat esportiva.
        </p>

        <p>
          El lloc web no ofereix serveis de contractació,
          pagament ni inscripció directa en línia.
        </p>
      </section>

      <section>
        <h2>3. Condicions d'ús</h2>

        <p>
          Les persones usuàries han de fer un ús lícit
          i responsable del lloc web, respectant la
          legislació vigent i els drets de tercers.
        </p>

        <p>
          No està permès utilitzar el lloc web per
          dur a terme activitats il·lícites, accedir
          sense autorització als sistemes o interferir
          en el seu funcionament.
        </p>
      </section>

      <section>
        <h2>4. Propietat intel·lectual i industrial</h2>

        <p>
          Els textos, fotografies, vídeos, logotips,
          escuts i altres continguts del lloc web estan
          subjectes als drets de propietat intel·lectual
          i industrial dels seus titulars respectius.
        </p>

        <p>
          No es permet la seva reproducció, distribució
          o modificació sense l'autorització corresponent,
          excepte en els casos previstos legalment.
        </p>

        <p>
          Les marques i logotips dels patrocinadors
          pertanyen als seus titulars respectius.
        </p>
      </section>

      <section>
        <h2>5. Responsabilitat sobre els continguts</h2>

        <p>
          El club procura mantenir la informació del
          lloc web actualitzada i correcta. No obstant
          això, alguns continguts poden estar subjectes
          a modificacions, especialment els horaris,
          categories, calendaris i resultats esportius.
        </p>

        <p>
          Aquesta informació té caràcter orientatiu,
          sens perjudici de les responsabilitats
          legalment exigibles.
        </p>
      </section>

      <section>
        <h2>6. Enllaços a tercers</h2>

        <p>
          El lloc web pot incloure enllaços a xarxes
          socials, patrocinadors, federacions esportives
          i altres serveis externs.
        </p>

        <p>
          Aquests serveis disposen de les seves pròpies
          condicions d'ús i polítiques de privacitat.
          El club no controla el seu funcionament
          ni els seus continguts.
        </p>
      </section>

      <section>
        <h2>7. Legislació aplicable</h2>

        <p>
          El lloc web es regeix per la normativa
          espanyola i europea aplicable, respectant
          els drets reconeguts a les persones usuàries.
        </p>
      </section>

    </LegalLayout>
  )
}