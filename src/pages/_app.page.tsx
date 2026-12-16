import type { AppProps } from 'next/app'
import Head from 'next/head'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ArrowUpRight, Menu, Moon, Sun, Terminal, X } from 'lucide-react'
import { base, github, linkedin, phone, phoneHref, resume } from '../engineering/profile'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import '../engineering/site.css'

const links = ['About', 'Skills', 'Projects', 'Dashboard', 'Journey', 'Credentials']
const description = 'Explore Shubham Mane’s software design, C# APIs, React applications, cloud infrastructure and DevOps projects.'

export default function App({ Component, pageProps, router }: AppProps) {
  const [light, setLight] = useState(false)
  const [menu, setMenu] = useState(false)
  const title = (pageProps.title || 'Software Development, Cloud & DevOps') + ' | Shubham Mane'
  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://shubhu-io.github.io'
  const url = origin + base + router.asPath.split(/[?#]/)[0]

  useEffect(() => {
    setLight(localStorage.getItem('engineering-theme') === 'light')
    if (location.hash.startsWith('#/')) router.replace(location.hash.slice(1))
  }, [])
  useEffect(() => {
    setMenu(false)
  }, [router.asPath])

  function toggle() {
    localStorage.setItem('engineering-theme', light ? 'dark' : 'light')
    setLight(!light)
  }

  return <MotionConfig reducedMotion="user">
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={origin + base + '/shubham-mane.jpg'} />
      <link rel="canonical" href={url} />
      <link rel="icon" href={base + '/favicon.svg'} />
    </Head>
    <div className={light ? 'site light' : 'site dark'}>
      <a href="#main" className="skip">Skip to content</a>
      <header onKeyDown={e => { if (e.key === 'Escape') setMenu(false) }}>
        <div className="wrap bar">
          <Link className="brand" href="/"><Terminal size={23} /> Shubham Mane</Link>
          <nav id="menu" className={menu ? 'open' : ''} onClick={() => setMenu(false)}>
            {links.map(label => <Link key={label} href={'/#' + label.toLowerCase()}>{label}</Link>)}
            <Link href="/blog/">Blog</Link>
          </nav>
          <div className="flex items-center gap-3">
            <button className="icon" onClick={toggle} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>{light ? <Moon size={19}/> : <Sun size={19}/>}</button>
            <Link className="contactLink" href="/#contact">Contact <ArrowUpRight size={16}/></Link>
            <button className="icon mobile" aria-label="Menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
          </div>
        </div>
      </header>
      <main id="main"><Component {...pageProps}/></main>
      <footer className="wrap flex flex-wrap gap-5 py-8 text-sm">
        <span className="mr-auto">Shubham Mane · Maharashtra, India</span>
        <a href={phoneHref}>{phone}</a>
        <a href={github}>GitHub</a><a href={linkedin}>LinkedIn</a><a href={resume} download>Resume</a>
        <Link href="/#contact">Contact</Link>
      </footer>
    </div>
  </MotionConfig>
}
