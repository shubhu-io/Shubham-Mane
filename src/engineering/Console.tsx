import { useEffect, useRef, useState } from 'react'
import { Cloud, Database, Network, Server, Terminal } from 'lucide-react'
import { badges, base, credentials, degree, email, github, linkedin, phone, phoneHref, skills } from './profile'
import { projects } from './projects'

const commands: Record<string, string> = {
  help: 'whoami · skills · projects · education · certifications · github · linkedin · contact · phone · clear',
  whoami: 'Shubham Mane · CSE graduate\nSoftware development, cloud and DevOps',
  skills: Object.values(skills).flat().join(' · '),
  projects: projects.map(p => p.name).join('\n'),
  education: degree,
  certifications: credentials.map(item => item.name).join('\n'),
  github, linkedin, phone, contact: email + ' · Maharashtra, India',
}
const nodes = [
  { label: 'Internet', Icon: Cloud },
  { label: 'Load balancer', Icon: Network },
  { label: 'EC2', Icon: Server },
  { label: 'RDS', Icon: Database },
]

export default function Console() {
  const [step, select] = useState(0)
  const [playing, play] = useState(false)
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setReduced(query.matches)
      if (query.matches) play(false)
    }
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (step === nodes.length - 1) play(false)
      else select(step + 1)
    }, 1800)
    return () => clearTimeout(timer)
  }, [playing, step])
  const [lines, setLines] = useState([['whoami', commands.whoami]])
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [lines])

  function run(value: string) {
    const cmd = value.trim().toLowerCase()
    if (!cmd) return
    const answer = Object.hasOwn(commands, cmd) ? commands[cmd] : 'Unknown command. Type help for options.'
    setLines(previous => cmd === 'clear' ? [] : [...previous.slice(-24), [cmd, answer]])
    input.current?.focus()
  }

  return <div className="console panel">
    <div className="consoleBar"><Terminal size={17}/> shubham@cloud:~ <span className="ml-auto dots" aria-hidden="true">● ● ●</span></div>
    <div className="topology">
      <div className="flex items-center justify-between"><span>AWS / THREE-TIER</span><img src={base + '/tech/aws.svg'} width="38" alt="AWS"/></div>
      <div className="flow">
        {nodes.map(({label, Icon}, index) => <div key={label}>
          <button aria-pressed={step === index} onClick={() => { play(false); select(index) }}>
            <i><Icon size={25}/></i>{label}
          </button>
        </div>)}
      </div>
      <div className="requestTrace">
        <button onClick={() => {
          if (reduced) select((step + 1) % nodes.length)
          else {
            if (step === nodes.length - 1) select(0)
            play(!playing)
          }
        }}>{reduced ? 'Next step →' : playing ? 'Ⅱ Pause' : '▷ Trace request'}</button>
        <span key={step} aria-live="polite">{step + 1}/4 · {[
          'Browser sends an HTTPS request.',
          'ALB selects a healthy target.',
          'The app processes the request.',
          'MySQL returns the requested rows.',
        ][step]}</span>
      </div>
    </div>
    <div className="shell">
      <div className="log" ref={log} role="log" tabIndex={0} aria-label="Terminal output">
        {lines.map(([cmd, answer], index) => <div key={index}>
          <b>$</b> {cmd}
          {cmd === 'certifications' && badges.map(badge => (
            <div key={badge.url}>
              <a href={badge.url} target="_blank" rel="noopener noreferrer" className="underline">{badge.name} ↗</a>
              {badge.previous && <a href={badge.previous} target="_blank" rel="noopener noreferrer" className="block underline">June 2025 edition ↗</a>}
            </div>
          ))}
          {cmd !== 'phone' && <p>{answer}</p>}
          {(cmd === 'contact' || cmd === 'phone') && <a className="block underline" href={phoneHref}>{phone}</a>}
          {cmd === 'certifications' && <a href="#credentials" className="underline">View credential links ↗</a>}
        </div>)}
      </div>
      <form onSubmit={event => {
        event.preventDefault()
        if (input.current) {
          run(input.current.value)
          input.current.value = ''
        }
      }}>
        <b>$</b><input ref={input} aria-label="Portfolio command" placeholder="Type help and press Enter" autoComplete="off" maxLength={80} spellCheck={false}/>
        <button aria-label="Run command">↵</button>
      </form>
      <div className="flex flex-wrap gap-2">{['help', 'skills', 'projects', 'clear'].map(cmd => <button key={cmd} onClick={() => run(cmd)}>{cmd}</button>)}</div>
    </div>
  </div>
}
