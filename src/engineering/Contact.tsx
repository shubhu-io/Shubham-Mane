import { useState } from 'react'
import { ArrowUpRight, Code2, Mail, Newspaper, Phone } from 'lucide-react'
import { base, email, phone, phoneHref, resume, socialProfiles } from './profile'

export default function Contact() {
  const [status, update] = useState('')
  const formId = process.env.NEXT_PUBLIC_FORMSPREE_ID
  return <div className="grid md:grid-cols-2 gap-9">
    <div>
      <h2>Get in touch</h2>
      <p>Based in Maharashtra, India. I’m open to entry-level roles, remote work and relocation.</p>
      <a className="action" href={'mailto:' + email}><Mail size={17} aria-hidden="true"/>{email}</a>
      <a className="action" href={phoneHref}><Phone size={17} aria-hidden="true"/>{phone}</a>
      <a className="action" href={resume} download>Download Resume ↓</a>
      <h3 className="mt-7">Find me online</h3>
      <div className="profileLinks">
        {socialProfiles.map(({ name, url, icon }) => (
          <a href={url} key={name} target="_blank" rel="noopener noreferrer">
            {icon ? <img src={base + '/tech/' + icon + '.svg'} width="17" height="17" loading="lazy" alt="" className={icon}/>
              : name === 'Substack' ? <Newspaper size={17}/> : <Code2 size={17}/>}
            {name}<ArrowUpRight size={14} className="ml-auto"/>
          </a>
        ))}
      </div>
    </div>
    <form className="panel p-6 grid gap-4 self-start" onSubmit={async event => {
      event.preventDefault()
      const form = event.currentTarget
      const data = new FormData(form)
      if (!formId) {
        const body = data.get('message') + '\n\n' + data.get('name') + ' · ' + data.get('email')
        location.href = 'mailto:' + email + '?subject=Portfolio%20inquiry&body=' + encodeURIComponent(body)
        update('Send the draft in your email app, or email ' + email + ' directly.')
        return
      }
      update('Sending…')
      try {
        const result = await fetch('https://formspree.io/f/' + formId, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        if (!result.ok) throw Error()
        form.reset()
        update('Message sent.')
      } catch { update('Could not send. Please try again or email me directly.') }
    }}>
      <label>Name<input required name="name" autoComplete="name" maxLength={100}/></label>
      <label>Email<input required type="email" name="email" autoComplete="email"/></label>
      <label>Message<textarea name="message" required rows={4} maxLength={3000}/></label>
      <button className="primary" disabled={status === 'Sending…'}>{formId ? 'Send message' : 'Open email draft'}</button>
      <p role="status">{status}</p>
    </form>
  </div>
}
