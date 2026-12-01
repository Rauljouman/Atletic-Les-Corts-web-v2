export interface NavigationLink {
  label: string
  path: string
  children?: NavigationLink[]
}

export const navigationLinks: NavigationLink[] = [
  { label: 'Inici', path: '/' },
  { label: 'Equips', path: '/equips' },
  { label: 'Actualitat', path: '/actualitat' },
  {
    label: 'El club',
    path: '/club',
    children: [
      { label: 'Història', path: '/club#historia' },
      { label: 'Valors', path: '/club#valors' },
      { label: 'Instal·lacions', path: '/club#installacions' },
    ],
  },
  { label: 'Contacte', path: '/contacte' },
]