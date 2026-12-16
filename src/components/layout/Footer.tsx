import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSiteConfig } from '../../context/SiteConfigContext'

const otherProfiles = [
  ['X', 'twitter'], ['Reddit', 'reddit'], ['Pinterest', 'pinterest'],
  ['Instagram', 'instagram'], ['Tumblr', 'tumblr'], ['Substack', 'substack'],
  ['Discord', 'discord'], ['Medium', 'medium'],
] as const

export default function Footer() {
  const { author, social } = useSiteConfig()

  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <p>© {new Date().getFullYear()} {author.name}</p>
        <div className="footer-links">
          <a href={social.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={social.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
          <Link to="/resume">Résumé</Link>
          <a href={`mailto:${social.email}`}>Email</a>
          <details className="footer-profiles">
            <summary>More profiles</summary>
            <ul>
              {otherProfiles.map(([label, key]) => (
                <li key={key}><a href={social[key]} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={14} aria-hidden="true" /></a></li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </footer>
  )
}
