import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, Terminal, X } from 'lucide-react'
import ThemeSwitcher from '../ui/ThemeSwitcher'
import CommandPalette from '../ui/CommandPalette'

const sectionLinks = [
  { label: 'Work', id: 'projects' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
]

export default function Navbar() {
  const [openMenuAt, setOpenMenuAt] = useState<string | null>(null)
  const location = useLocation()
  const mobileOpen = openMenuAt === location.key

  return (
    <header className="site-header">
      <nav className="site-shell nav-inner" aria-label="Main navigation">
        <Link to="/" className="site-brand" aria-label="Shubham Mane, home" onClick={() => setOpenMenuAt(null)}>
          <span className="brand-mark"><Terminal size={19} aria-hidden="true" /></span>
          <span>Shubham Mane</span>
        </Link>

        <div className="desktop-links nav-links">
          {sectionLinks.map(({ label, id }) => (
            <Link key={id} to={`/#${id}`} aria-current={location.hash === `#${id}` ? 'location' : undefined}>
              {label}
            </Link>
          ))}
          <NavLink to="/blog">Blog</NavLink>
        </div>

        <div className="nav-actions">
          <CommandPalette />
          <ThemeSwitcher />
          <Link to="/#contact" className="nav-contact">
            Get in touch <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="nav-icon mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setOpenMenuAt(mobileOpen ? null : location.key)}
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      <nav id="mobile-navigation" className="mobile-links nav-links site-shell" aria-label="Mobile navigation" hidden={!mobileOpen}>
        {sectionLinks.map(({ label, id }) => (
          <Link key={id} to={`/#${id}`} onClick={() => setOpenMenuAt(null)}>{label}</Link>
        ))}
        <NavLink to="/blog" onClick={() => setOpenMenuAt(null)}>Blog</NavLink>
        <NavLink to="/resume" onClick={() => setOpenMenuAt(null)}>Résumé</NavLink>
        <Link to="/#contact" onClick={() => setOpenMenuAt(null)}>Get in touch</Link>
      </nav>
    </header>
  )
}
