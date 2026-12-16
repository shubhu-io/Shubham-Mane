import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Skills from '../components/sections/Skills'
import Projects from '../components/sections/Projects'
import Experience from '../components/sections/Experience'
import Education from '../components/sections/Education'
import GitHubDashboard from '../components/sections/GitHubDashboard'
import Certificates from '../components/sections/Certificates'
import TimelineSection from '../components/sections/TimelineSection'
import BlogSection from '../components/sections/BlogSection'
import Contact from '../components/sections/Contact'

export default function Home() {
  const location = useLocation()

  useLayoutEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    }
  }, [location])

  return (
    <div className="home-page">
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Experience />
      <Education />
      <GitHubDashboard />
      <Certificates />
      <TimelineSection />
      <BlogSection />
      <Contact />
    </div>
  )
}
