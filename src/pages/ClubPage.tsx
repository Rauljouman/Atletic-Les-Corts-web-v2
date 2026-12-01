import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

import ClubHero from '../components/club/ClubHero'
import ClubHistory from '../components/club/ClubHistory'
import ClubTimeline from '../components/club/ClubTimeline'
import ClubValues from '../components/club/ClubValues'
import ClubObjectives from '../components/club/ClubObjectives'

import FacilitiesSection from '../components/home/FacilitiesSection'
import Sponsors from '../components/home/Sponsors'
import JoinClubSection from '../components/home/JoinClubSection'

export default function ClubPage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])

  return (
    <>
      <ClubHero />
      <ClubHistory />
      <ClubTimeline />
      <ClubValues />
      <ClubObjectives />

      <div id="installacions" className="scroll-mt-8">
        <FacilitiesSection />
      </div>

      <Sponsors />
      <JoinClubSection />
    </>
  )
}