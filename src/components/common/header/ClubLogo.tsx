import { Link } from 'react-router-dom'
import logo from '../../../assets/logos/logo.png'

export default function ClubLogo() {
  return (
    <Link
      to="/"
      className="flex shrink-0 items-center gap-4"
    >
      <img
        src={logo}
        alt="Escut Atlètic Les Corts Futsal"
        className="h-16 w-16 object-contain md:h-20 md:w-20"
      />

      <div className="flex flex-col leading-none">
        <span className="font-heading text-lg font-bold uppercase text-white md:text-xl">
          Atlètic Les Corts
        </span>

        <span className="font-heading mt-1 text-sm font-bold uppercase tracking-[0.2em] text-primary md:text-base">
          Futsal
        </span>
      </div>
    </Link>
  )
}