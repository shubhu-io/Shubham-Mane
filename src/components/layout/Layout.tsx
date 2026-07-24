import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollProgress from '../ui/ScrollProgress'
import BackToTop from '../ui/BackToTop'
import ParticleBackground from '../ui/ParticleBackground'

export default function Layout() {
  const location = useLocation()

  return (
    <div className="relative min-h-screen">
      <ParticleBackground />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10 pt-16">
        <AnimatePresence mode="wait">
          <Outlet key={location.pathname} />
        </AnimatePresence>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
