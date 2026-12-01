import LegalLayout from '../../layouts/LegalLayout'
import { club } from '../../data/club'

export default function LegalNoticePage() {
  return (
    <LegalLayout title="Avís legal">
      <section>
        <h2>1. Identificació del titular</h2>

        <p>Entitat: {club.name}</p>
        <p>NIF: Pendent de confirmar</p>
        <p>Domicili social: Pendent de confirmar</p>
        <p>Dades registrals: Pendent de confirmar</p>
        <p>Correu electrònic: {club.email}</p>
      </section>

      <section>
        <h2>2. Objecte del lloc web</h2>
        <p>
          Aquest lloc web té com a finalitat proporcionar informació
          sobre el club, els seus equips, activitats, instal·lacions
          i notícies relacionades amb el futbol sala.
        </p>
      </section>

      <section>
        <h2>3. Propietat intel·lectual</h2>
        <p>
          Els continguts, logotips, fotografies i altres elements
          del lloc web estan protegits pels drets de propietat
          intel·lectual i industrial que corresponguin.
        </p>
      </section>

      <section>
        <h2>4. Enllaços externs</h2>
        <p>
          El lloc web pot contenir enllaços a serveis externs
          subjectes a les seves pròpies condicions d'ús
          i polítiques de privacitat.
        </p>
      </section>

      <section>
        <h2>5. Legislació aplicable</h2>
        <p>
          L'ús del lloc web està subjecte a la normativa espanyola
          i europea aplicable.
        </p>
      </section>
    </LegalLayout>
  )
}