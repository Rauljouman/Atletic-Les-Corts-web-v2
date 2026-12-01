import ClubLogo from './ClubLogo'
import DesktopNavigation from './DesktopNavigation'

export default function Header() {
  return (
    <header className="bg-secondary text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <ClubLogo />
        <DesktopNavigation />
      </div>
    </header>
  )
}