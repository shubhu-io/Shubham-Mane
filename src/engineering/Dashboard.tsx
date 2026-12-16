import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { challengePath, github } from './profile'
import { projects } from './projects'

const Diagram = dynamic(() => import('./Diagram'), { loading: () => <p>Loading diagram…</p> })
type Repo = { name: string; language: string | null; fork: boolean; html_url: string }
type Activity = { id: string; type: string; created_at: string; repo: { name: string } }
type Entry = { name: string; html_url: string; type: string }

function usePublicList<T>(path: string) {
  const [items, setItems] = useState<T[]>()
  const [failed, setFailed] = useState(false)
  const [attempt, retry] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    let active = true
    const timer = setTimeout(() => controller.abort(), 12000)
    setFailed(false)
    fetch('https://api.github.com/' + path, { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw Error()
        const list = await response.json()
        if (!Array.isArray(list)) throw Error()
        if (active) setItems(list)
      })
      .catch(() => { if (active) setFailed(true) })
      .finally(() => clearTimeout(timer))
    return () => { active = false; clearTimeout(timer); controller.abort() }
  }, [path, attempt])
  const status = failed ? <button className="action" onClick={() => retry(attempt + 1)}>GitHub unavailable · Retry</button>
    : !items ? <p role="status">Loading GitHub data…</p> : !items.length ? <p>No public entries found.</p> : null
  return { items, status }
}

export default function Dashboard() {
  const repos = usePublicList<Repo>('users/shubhu-io/repos?per_page=100&sort=updated')
  const events = usePublicList<Activity>('users/shubhu-io/events/public?per_page=6')
  const days = usePublicList<Entry>('repos/shubhu-io/90Days-Of-DevOps/contents/2026?ref=master')
  const coding = usePublicList<Entry>('repos/shubhu-io/Leetcode/contents')
  const [selected, change] = useState(0)
  const [show, toggle] = useState(false)
  const languages = new Map<string, number>()
  for (const repo of repos.items || []) {
    if (!repo.fork && repo.language) languages.set(repo.language, (languages.get(repo.language) || 0) + 1)
  }
  const logs = days.items?.filter(item => item.type === 'dir' && /^day-(0[1-9]|[1-8]\d|90)$/.test(item.name))
    .sort((a, b) => a.name.localeCompare(b.name))
  const problems = coding.items?.filter(item => item.type === 'dir' && /^\d+-/.test(item.name))

  return <div className="grid md:grid-cols-2 gap-4">
    <article className="panel p-6"><h3>Public GitHub activity</h3>
      {events.status}
      {events.items?.map(event => <a className="row" key={event.id} href={'https://github.com/' + event.repo.name}>
        {event.type.replace('Event', '')} · {event.repo.name.split('/')[1]} <time>{event.created_at.slice(0,10)}</time>
      </a>)}
      <a className="action" href={github + '?tab=overview'}>Contribution calendar ↗</a>
    </article>
    <article className="panel p-6"><h3>Technology distribution</h3>
      <p>Primary languages across up to 100 recently updated public repositories, excluding forks.</p>
      {repos.status}
      {Array.from(languages).sort((a,b) => b[1] - a[1]).map(([name,count]) =>
        <div className="row" key={name}><span>{name}</span><meter min="0" max={Math.max(...languages.values())} value={count} aria-label={name}/>{count}</div>)}
    </article>
    <article className="panel p-6"><h3>90 Days of DevOps · 2026</h3>
      {days.status}
      {logs && <><p>{logs.length} day folders published in the 90-day challenge.</p>
        <progress aria-label="Day folders published" value={logs.length} max="90"/>
        {logs.slice(-3).reverse().map(item => <a className="row" key={item.name} href={item.html_url}>{item.name} ↗</a>)}</>}
      <a className="action" href={github + '/' + challengePath}>Challenge log ↗</a>
    </article>
    <article className="panel p-6"><h3>Problem solving</h3>{coding.status}
      {problems && <><p>{problems.length} numbered problem folders in the public Leetcode repository.</p>
        {problems.slice(0,4).map(item => <a className="row capitalize" key={item.name} href={item.html_url}>{item.name.replaceAll('-', ' ')} ↗</a>)}</>}
      <a className="action" href={github + '/Leetcode'}>Browse practice ↗</a>
    </article>
    <article className="panel p-6 md:col-span-2">
      <h3>Featured repositories</h3>
      <div className="flex flex-wrap gap-2 my-4">{projects.map((project,index) =>
        <button className="chip" key={project.slug} aria-pressed={selected === index} onClick={() => { change(index); toggle(true) }}>{project.slug}</button>)}</div>
      <a className="action" href={github + '/' + projects[selected].repo}>{projects[selected].repo} ↗</a>
      <button className="block mt-4" aria-expanded={show} onClick={() => toggle(!show)}>{show ? 'Hide architecture −' : 'Show architecture +'}</button>
      {show && <Diagram graph={projects[selected].graph}/>}
    </article>
  </div>
}
