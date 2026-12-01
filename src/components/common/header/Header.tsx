import ClubLogo from './ClubLogo'
import DesktopNavigation from './DesktopNavigation'
import MobileNavigation from './MobileNavigation'
import SocialLinks from './SocialLinks'

export default function Header() {
  return (
    <header className="relative bg-secondary text-white">
      <div className="mx-auto flex max-w-[1536px] items-center justify-between gap-6 px-4 py-5 sm:px-6 lg:px-8">

        <ClubLogo />

        <DesktopNavigation />

        <div className="hidden xl:flex items-center">
          <SocialLinks />
        </div>

        <MobileNavigation />

      </div>
    </header>
  )
}