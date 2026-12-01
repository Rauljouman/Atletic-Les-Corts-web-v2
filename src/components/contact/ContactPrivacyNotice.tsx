import { Link } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { legal } from '../../data/legal'

export default function ContactPrivacyNotice() {
  return (
    <div className="rounded-lg border border-border bg-background p-4">

      <div className="mb-3 flex items-center gap-2">
        <ShieldCheck
          size={20}
          className="shrink-0 text-primary-dark"
        />

        <h3 className="font-body text-sm font-bold">
          Informació bàsica sobre protecció de dades
        </h3>
      </div>

      <div className="space-y-2 text-sm leading-relaxed text-muted">

        <p>
          <strong>Responsable:</strong> {legal.legalName}.
        </p>

        <p>
          <strong>Finalitat:</strong> Gestionar i respondre
          les consultes rebudes.
        </p>

        <p>
          <strong>Legitimació:</strong> Interès legítim
          o mesures precontractuals, segons la consulta.
        </p>

        <p>
          <strong>Destinataris:</strong> Proveïdors de
          serveis necessaris i destinataris legalment exigibles.
        </p>

        <p>
          <strong>Drets:</strong> Accés, rectificació,
          supressió, oposició i altres drets aplicables.
        </p>

        <p>
          <strong>Més informació:</strong>{' '}

          <Link
            to="/privacitat"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary-dark underline"
          >
            Política de privacitat
          </Link>
        </p>

      </div>

    </div>
  )
}