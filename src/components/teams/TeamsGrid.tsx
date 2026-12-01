import { useState } from 'react'
import { UsersRound } from 'lucide-react'

import TeamCard from './TeamCard'
import TeamsFilter from './TeamsFilter'

import {
  teams,
  teamCategories,
  categoryLabels,
} from '../../data/teams'

import type {
  TeamCategory,
  TeamFilter,
} from '../../types/team'

export default function TeamsGrid() {

  const [selected, setSelected] =
    useState<TeamFilter>('all')

  const availableCategories = [
    ...new Set(teams.map(team => team.category)),
  ]

  const filteredTeams =
    selected === 'all'
      ? teams
      : teams.filter(
          team => team.category === selected
        )

  const orderedCategories = teamCategories
    .filter(category => category.id !== 'all')
    .map(category => category.id as TeamCategory)
    .filter(category =>
      filteredTeams.some(
        team => team.category === category
      )
    )

  return (
    <section className="bg-background py-12 md:py-20">

      <div className="mx-auto max-w-[1536px] px-4 sm:px-6 lg:px-8">

        {/* Filtres */}
        <div className="mb-10 flex flex-col gap-6 border-b border-border pb-8">

          <div className="flex flex-wrap items-center justify-between gap-3">

            <h2 className="text-4xl uppercase">
              Descobreix els equips
            </h2>

            <div
              aria-live="polite"
              className="flex items-center gap-2 text-muted"
            >
              <UsersRound size={20} />

              <span>
                {filteredTeams.length}{' '}
                {filteredTeams.length === 1
                  ? 'equip'
                  : 'equips'}
              </span>
            </div>

          </div>

          <TeamsFilter
            selected={selected}
            onChange={setSelected}
            availableCategories={availableCategories}
          />

        </div>

        {/* Equips agrupats per categoria */}
        <div className="space-y-12">

          {orderedCategories.map(category => (
            <div key={category}>

              <div className="mb-6 flex items-center gap-3">

                <div className="h-8 w-1 rounded-full bg-primary" />

                <h3 className="text-3xl uppercase md:text-4xl">
                  {categoryLabels[category]}
                </h3>

              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                {filteredTeams
                  .filter(
                    team => team.category === category
                  )
                  .map(team => (
                    <TeamCard
                      key={team.id}
                      team={team}
                    />
                  ))}

              </div>

            </div>
          ))}

          {filteredTeams.length === 0 && (
            <div className="rounded-xl border border-border bg-white py-16 text-center">

              <UsersRound
                size={48}
                className="mx-auto mb-4 text-muted"
              />

              <h3 className="mb-2 text-3xl">
                No hi ha equips disponibles
              </h3>

              <p className="text-muted">
                Pròximament actualitzarem aquesta informació.
              </p>

            </div>
          )}

        </div>

      </div>
    </section>
  )
}