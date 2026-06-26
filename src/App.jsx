import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import DashboardLayout from './layouts/DashboardLayout'
import { ROUTES } from './routes/paths'
import ScrollToTop from './components/common/ScrollToTop'

// Pages
import Home from './pages/Home'
import Features from './pages/Features'
import Download from './pages/Download'
import Tutorials from './pages/Tutorials'
import Docs from './pages/Docs'
import Contact from './pages/Contact'
import About from './pages/About'
import Changelog from './pages/Changelog'
import DMCA from './pages/DMCA'
import Dashboard from './pages/Dashboard'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import RefundPolicy from './pages/RefundPolicy'
import CookiePolicy from './pages/CookiePolicy'
import DataProcessingAgreement from './pages/DataProcessingAgreement'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
      {/* Public site with Navbar + Footer */}
      <Route element={<MainLayout />}>
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.FEATURES} element={<Features />} />
        <Route path={ROUTES.DOWNLOAD} element={<Download />} />
        <Route path={ROUTES.TUTORIALS} element={<Tutorials />} />
        <Route path={ROUTES.DOCS} element={<Docs />} />
        <Route path={ROUTES.CONTACT} element={<Contact />} />
        <Route path={ROUTES.ABOUT} element={<About />} />
        <Route path={ROUTES.CHANGELOG} element={<Changelog />} />
        <Route path={ROUTES.DMCA} element={<DMCA />} />
        <Route path={ROUTES.PRIVACY} element={<PrivacyPolicy />} />
        <Route path={ROUTES.TERMS} element={<TermsOfService />} />
        <Route path={ROUTES.REFUND} element={<RefundPolicy />} />
        <Route path={ROUTES.COOKIES} element={<CookiePolicy />} />
        <Route path={ROUTES.DPA} element={<DataProcessingAgreement />} />
      </Route>

      {/* Dashboard - protected area */}

      {/* 404 fallback */}
      <Route path="*" element={
        <div className="min-h-screen grid place-items-center text-center px-4">
          <div>
            <h1 className="text-6xl font-bold text-brand-600">404</h1>
            <p className="mt-4 text-xl text-gray-700">Page not found</p>
            <a href={ROUTES.HOME} className="btn-primary mt-6 inline-flex">Go home</a>
          </div>
        </div>
      } />
    </Routes>
    </>
  )
}
