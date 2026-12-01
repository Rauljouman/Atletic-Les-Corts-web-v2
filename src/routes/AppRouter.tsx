import { BrowserRouter, Routes, Route } from 'react-router-dom'

import MainLayout from '../layouts/MainLayout'
import HomePage from '../pages/HomePage'
import TeamsPage from '../pages/TeamsPage'
import NewsPage from '../pages/NewsPage'
import ClubPage from '../pages/ClubPage'
import ContactPage from '../pages/ContactPage'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="equips" element={<TeamsPage />} />
          <Route path="actualitat" element={<NewsPage />} />
          <Route path="club" element={<ClubPage />} />
          <Route path="contacte" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}