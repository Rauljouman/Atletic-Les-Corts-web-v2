export type TeamCategory =
  | 'senior'
  | 'juvenil'
  | 'cadet'
  | 'infantil'
  | 'alevi'
  | 'benjami'
  | 'prebenjami'

export interface Team {
  id: string
  name: string
  category: TeamCategory
  division?: string
  image?: string
  coach?: string
  competitionUrl?: string
}

export type TeamFilter = TeamCategory | 'all'