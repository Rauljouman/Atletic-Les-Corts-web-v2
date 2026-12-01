import { teamCategories } from '../../data/teams'

import type {
  TeamCategory,
  TeamFilter,
} from '../../types/team'

interface TeamsFilterProps {
  selected: TeamFilter
  onChange: (category: TeamFilter) => void
  availableCategories: TeamCategory[]
}

export default function TeamsFilter({
  selected,
  onChange,
  availableCategories,
}: TeamsFilterProps) {

  const visibleCategories = teamCategories.filter(
    category =>
      category.id === 'all' ||
      availableCategories.some(id => id === category.id)
  )

  return (
    <div
      role="group"
      aria-label="Filtrar equips per categoria"
      className="flex flex-wrap gap-3"
    >

      {visibleCategories.map(category => (
        <button
          key={category.id}
          type="button"
          aria-pressed={selected === category.id}
          onClick={() => onChange(category.id)}
          className={`rounded-lg border px-5 py-3 font-semibold transition-colors ${
            selected === category.id
              ? 'border-primary bg-primary text-secondary'
              : 'border-border bg-white text-secondary hover:border-primary hover:bg-primary-soft'
          }`}
        >
          {category.label}
        </button>
      ))}

    </div>
  )
}