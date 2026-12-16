import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { badges, courses, credentials, degree, linkedin } from './profile'

export function BadgeLinks({ compact = false }: { compact?: boolean }) {
  return <ul className={compact ? 'badgeList compact' : 'badgeList'}>
    {badges.map(badge => (
      <li key={badge.url}>
        <a className="badgeLink" href={badge.url} target="_blank" rel="noopener noreferrer">
          <BadgeCheck size={20} aria-hidden="true"/>
          <span>
            <strong>{badge.name}</strong>
            <small>{badge.issuer} · {badge.date}</small>
          </span>
          <span className="verify">View badge <ArrowUpRight size={15} aria-hidden="true"/></span>
        </a>
        {badge.previous && <a className="previousBadge" href={badge.previous} target="_blank" rel="noopener noreferrer">
          View June 2025 edition ↗
        </a>}
        {!compact && badge.post && <a className="previousBadge" href={badge.post} target="_blank" rel="noopener noreferrer">
          LinkedIn post ↗
        </a>}
      </li>
    ))}
  </ul>
}

export default function Credentials() {
  return <section className="wrap blockSection" id="credentials">
    <div className="heading">
      <h2 id="education">Education &amp; credentials</h2>
      <a href={linkedin + 'details/certifications/'}>LinkedIn credentials ↗</a>
    </div>
    <h3>{degree}</h3>
    <p>Dr. Babasaheb Ambedkar Technological University · 2020–2024</p>
    <div className="grid lg:grid-cols-2 gap-4 mt-6">
      <article className="panel p-5 sm:p-6" id="certificates">
        <div className="heading">
          <h3 className="!mb-0">Certificates &amp; badges</h3>
          <a href="https://www.credly.com/users/shubh-io">Credly profile ↗</a>
        </div>
        <BadgeLinks/>
      </article>
      <div className="grid gap-4">
        <article className="panel p-5 sm:p-6">
          <h3>Oracle certifications</h3>
          <p>Individual verification links pending.</p>
          {credentials.map(item => <div className="row" key={item.name}>
            <span>{item.name}{item.details && <small className="block mt-1">{item.details}</small>}</span>
          </div>)}
        </article>
        <article className="panel p-5 sm:p-6">
          <h3>Courses &amp; simulations</h3>
          {courses.map(name => <div key={name} className="row">{name}</div>)}
        </article>
      </div>
    </div>
  </section>
}
