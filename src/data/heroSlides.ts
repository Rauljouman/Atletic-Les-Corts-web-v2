import foto1 from '../assets/images/hero/foto1.jpeg'
import foto2 from '../assets/images/hero/foto2.jpeg'
import foto3 from '../assets/images/hero/foto3.jpeg'
import foto4 from '../assets/images/hero/foto4.jpeg'
import foto5 from '../assets/images/hero/foto5.jpeg'

interface HeroSlide {
  id: number
  image: string
  title: string
  description: string
  imageClass: string
}

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    image: foto4,
    title: 'Un club, una família',
    description:
      'Compartim la passió pel futbol sala dins i fora de la pista.',
    imageClass: 'object-cover object-[center_35%]',
  },
  {
    id: 2,
    image: foto3,
    title: 'Més que futbol sala',
    description:
      'Compromís, esforç i orgull de defensar els nostres colors.',
    imageClass: 'object-cover object-top lg:object-contain',
  },
  {
    id: 3,
    image: foto2,
    title: 'Passió per competir',
    description:
      'Treballem cada dia per créixer com a esportistes i persones.',
    imageClass: 'object-cover object-[center_35%]',
  },
  {
    id: 4,
    image: foto1,
    title: 'El futur comença aquí',
    description:
      'Formem les noves generacions amb els valors del nostre esport.',
    imageClass: 'object-cover object-[center_35%]',
  },
  {
    id: 5,
    image: foto5,
    title: 'Sentiment taronja i negre',
    description:
      'Un mateix escut, uns mateixos colors, una mateixa passió.',
    imageClass: 'object-cover object-top lg:object-contain',
  },
]