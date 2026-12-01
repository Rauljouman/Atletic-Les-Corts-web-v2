import { ArrowUpRight, Trophy, UserRound } from 'lucide-react'

import logo from '../../assets/logos/logo.png'
import { categoryLabels } from '../../data/teams'

import type { Team } from '../../types/team'

interface TeamCardProps {
  team: Team
}

export default function TeamCard({ team }: TeamCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Fotografia */}
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">

        {team.image ? (
          <img
            src={team.image}
            alt={`Equip ${team.name} de l'Atlètic Les Corts Futsal`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4">

            <img
              src={logo}
              alt=""
              className="h-28 w-28 object-contain opacity-40 md:h-36 md:w-36"
            />

            <span className="text-sm font-medium text-muted">
              Fotografia pròximament
            </span>

          </div>
        )}

        <span className="absolute left-4 top-4 rounded-md bg-primary px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-secondary">
          {categoryLabels[team.category]}
        </span>

      </div>

      {/* Informació de l'equip */}
      <div className="flex flex-1 flex-col p-5 md:p-6">

        <h3 className="mb-4 text-3xl uppercase">
          {team.name}
        </h3>

        <div className="flex-1 space-y-3">

          {team.division && (
            <div className="flex items-start gap-3">

              <Trophy
                size={20}
                className="shrink-0 text-primary-dark"
              />

              <span className="text-muted">
                {team.division}
              </span>

            </div>
          )}

          {team.coach && (
            <div className="flex items-start gap-3">

              <UserRound
                size={20}
                className="shrink-0 text-primary-dark"
              />

              <span className="text-muted">
                {team.coach}
              </span>

            </div>
          )}

        </div>

        {/* Competició */}
        {team.competitionUrl && (
          <div className="mt-5 border-t border-border pt-5">

            <a
              href={team.competitionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 font-semibold text-primary-dark transition-colors hover:text-secondary"
            >
              Resultats i classificació

              <ArrowUpRight
                size={20}
                className="shrink-0"
              />

            </a>

          </div>
        )}

      </div>
    </article>
  )
}