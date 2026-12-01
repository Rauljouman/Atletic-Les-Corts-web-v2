import { Link } from 'react-router-dom'
import logo from '../../../assets/logos/logo.png'

export default function ClubLogo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-3 shrink-0"
    >
      <img
        src={logo}
        alt="Escut Atlètic Les Corts Futsal"
        className="h-12 w-12 object-contain md:h-14 md:w-14"
      />

      <div className="flex flex-col leading-none">
        <span className="font-heading text-sm font-bold uppercase text-white md:text-base">
          Atlètic Les Corts
        </span>
        <span className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-primary md:text-sm">
          Futsal
        </span>
      </div>
    </Link>
  )
}