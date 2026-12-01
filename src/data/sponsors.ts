import bocaarte from '../assets/sponsors/Bocaarte.png'
import movment from '../assets/sponsors/movment.jpg'
import reketepizza from '../assets/sponsors/reketepizza.jpg'
import vito from '../assets/sponsors/vito.png'
import teamturco from '../assets/sponsors/teamturco.jpeg'

interface Sponsor {
  id: number
  name: string
  image: string
  url: string
  scale: number
}

export const sponsors: Sponsor[] = [
  {
    id: 1,
    name: 'Boca Arte',
    image: bocaarte,
    url: 'https://www.instagram.com/bocaarte.gastrotapas/',
    scale: 1.7,
  },
  {
    id: 2,
    name: 'Vitosport',
    image: vito,
    url: 'https://www.instagram.com/vitosport_bcn/',
    scale: 1.5,
  },
  {
    id: 3,
    name: 'Rekete Pizza',
    image: reketepizza,
    url: 'https://www.instagram.com/reketepizza_/',
    scale: 1,
  },
  {
    id: 4,
    name: 'Movment',
    image: movment,
    url: 'https://www.instagram.com/movment.bcn/',
    scale: 1,
  },
  {
    id: 5,
    name: 'Team Turco',
    image: teamturco,
    url: 'https://www.instagram.com/7eam7urco/',
    scale: 2,
  },
]