import type {
  Team,
  TeamCategory,
  TeamFilter,
} from '../types/team'

export const season = '2026/2027'

export const categoryLabels: Record<TeamCategory, string> = {
  senior: 'Sènior',
  juvenil: 'Juvenil',
  cadet: 'Cadet',
  infantil: 'Infantil',
  alevi: 'Aleví',
  benjami: 'Benjamí',
  prebenjami: 'Prebenjamí',
}

export const teamCategories: {
  id: TeamFilter
  label: string
}[] = [
  { id: 'all', label: 'Tots' },
  { id: 'senior', label: 'Sènior' },
  { id: 'juvenil', label: 'Juvenil' },
  { id: 'cadet', label: 'Cadet' },
  { id: 'infantil', label: 'Infantil' },
  { id: 'alevi', label: 'Aleví' },
  { id: 'benjami', label: 'Benjamí' },
  { id: 'prebenjami', label: 'Prebenjamí' },
]

export const teams: Team[] = [
  {
    id: 'senior-a',
    name: 'Sènior A',
    category: 'senior',
  },
  {
    id: 'senior-b',
    name: 'Sènior B',
    category: 'senior',
  },
  {
    id: 'senior-c',
    name: 'Sènior C',
    category: 'senior',
  },
]