import HeroSection from '../components/home/HeroSection'
import QuickLinks from '../components/home/QuickLinks'
import LatestNews from '../components/home/LatestNews'
import Sponsors from '../components/home/Sponsors'
import FacilitiesSection from '../components/home/FacilitiesSection'
import JoinClubSection from '../components/home/JoinClubSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickLinks />
      <LatestNews />
      <Sponsors />
      <FacilitiesSection />
      <JoinClubSection />
    </>
  )
}