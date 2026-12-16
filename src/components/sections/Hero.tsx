import { ArrowDown, ArrowUpRight, Cloud, MapPin, Network, Terminal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSiteConfig } from '../../context/SiteConfigContext'

const focusAreas = [
  { title: 'Cloud Infrastructure', detail: 'AWS, Terraform & IaC', icon: Cloud },
  { title: 'DevOps & Automation', detail: 'Docker, CI/CD & GitHub Actions', icon: Terminal },
  { title: 'Systems & Networking', detail: 'Linux, DNS & server operations', icon: Network },
]

export default function Hero() {
  const { author, social } = useSiteConfig()

  return (
    <section className="hero site-shell" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          {author.available && (
            <p className="availability"><span aria-hidden="true" />Open to opportunities</p>
          )}
          <h1 id="hero-title">{author.name}<span>.</span></h1>
          <p className="hero-role">Cloud, DevOps &amp; Systems Administration</p>
          <p className="hero-bio">I build AWS infrastructure with Terraform, automate deployments with Docker and CI/CD, and manage Linux systems.</p>
          <div className="hero-actions">
            <Link to="/#projects" className="btn-primary">
              Explore projects <ArrowDown size={17} aria-hidden="true" />
            </Link>
            <Link to="/resume" className="btn-secondary">
              View résumé <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="hero-profiles">
            <a href={social.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
            <a href={social.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
            <a href={social.resume} download>Download CV <ArrowDown size={15} /></a>
          </div>
        </div>

        <figure className="hero-media">
          <img
            className="hero-scene"
            src={import.meta.env.BASE_URL + 'shubham-mane.jpg'}
            alt={author.name}
            width={1122}
            height={1402}
            fetchPriority="high"
          />
          <figcaption className="hero-profile">
            <MapPin size={16} aria-hidden="true" />{author.location}
          </figcaption>
        </figure>
      </div>

      <ul className="focus-areas" aria-label="Areas of expertise">
        {focusAreas.map(({ title, detail, icon: Icon }) => (
          <li key={title}>
            <Icon className="focus-icon" size={21} aria-hidden="true" />
            <div><h2>{title}</h2><p>{detail}</p></div>
          </li>
        ))}
      </ul>
    </section>
  )
}
