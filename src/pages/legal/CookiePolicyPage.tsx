import LegalLayout from '../../layouts/LegalLayout'

export default function CookiePolicyPage() {
  return (
    <LegalLayout title="Política de cookies">

      <section>
        <h2>1. Què són les cookies?</h2>

        <p>
          Les cookies són petits fitxers que es poden
          emmagatzemar al dispositiu de la persona
          usuària quan visita un lloc web.
        </p>

        <p>
          Poden servir per facilitar la navegació,
          recordar preferències o obtenir informació
          sobre l'ús d'un servei.
        </p>
      </section>

      <section>
        <h2>2. Ús de cookies al lloc web</h2>

        <p>
          El lloc web ha estat desenvolupat amb una
          finalitat principalment informativa.
        </p>

        <p>
          La implementació actual no incorpora
          intencionadament cookies publicitàries,
          eines de seguiment comercial ni serveis
          d'analítica de visitants.
        </p>

        <p>
          L'inventari definitiu de cookies i altres
          tecnologies d'emmagatzematge es verificarà
          en l'entorn de producció.
        </p>
      </section>

      <section>
        <h2>3. Serveis externs</h2>

        <p>
          El lloc web conté enllaços a serveis externs
          com Instagram, TikTok, YouTube i Google Maps.
        </p>

        <p>
          Quan accedeixes a aquests serveis, les seves
          pròpies polítiques de cookies i privacitat
          poden resultar aplicables.
        </p>

        <ul className="list-disc space-y-3 pl-6">
          <li>
            <a
              href="https://privacycenter.instagram.com/policies/cookies/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </li>

          <li>
            <a
              href="https://www.tiktok.com/legal/page/eea/privacy-policy/es"
              target="_blank"
              rel="noopener noreferrer"
            >
              TikTok
            </a>
          </li>

          <li>
            <a
              href="https://policies.google.com/technologies/cookies"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google i YouTube
            </a>
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Gestió de les cookies</h2>

        <p>
          Pots configurar el teu navegador per bloquejar
          o eliminar les cookies emmagatzemades al teu
          dispositiu.
        </p>

        <p>
          Si en el futur s'incorporen cookies que
          requereixin consentiment, s'habilitarà un
          sistema que permeti acceptar-les, rebutjar-les
          i gestionar les preferències corresponents.
        </p>
      </section>

      <section>
        <h2>5. Actualització de la política</h2>

        <p>
          Aquesta política s'actualitzarà quan es
          produeixin canvis en les tecnologies o
          serveis utilitzats pel lloc web.
        </p>
      </section>

    </LegalLayout>
  )
}