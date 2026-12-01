import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import MainLayout from '../layouts/MainLayout'
import ScrollToTop from '../components/common/ScrollToTop'

import HomePage from '../pages/HomePage'
import TeamsPage from '../pages/TeamsPage'
import NewsPage from '../pages/NewsPage'
import ClubPage from '../pages/ClubPage'
import ContactPage from '../pages/ContactPage'

import LegalNoticePage from '../pages/legal/LegalNoticePage'
import PrivacyPolicyPage from '../pages/legal/PrivacyPolicyPage'
import CookiePolicyPage from '../pages/legal/CookiePolicyPage'

export default function AppRouter() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <Routes>
        <Route path="/" element={<MainLayout />}>

          {/* Pàgines principals */}
          <Route index element={<HomePage />} />
          <Route path="equips" element={<TeamsPage />} />
          <Route path="actualitat" element={<NewsPage />} />
          <Route path="club" element={<ClubPage />} />
          <Route path="contacte" element={<ContactPage />} />

          {/* Pàgines legals */}
          <Route path="avis-legal" element={<LegalNoticePage />} />
          <Route path="privacitat" element={<PrivacyPolicyPage />} />
          <Route path="cookies" element={<CookiePolicyPage />} />

          {/* Redirecció de l'antiga pàgina */}
          <Route
            path="termes-i-condicions"
            element={<Navigate to="/avis-legal" replace />}
          />

        </Route>
      </Routes>

    </BrowserRouter>
  )
}