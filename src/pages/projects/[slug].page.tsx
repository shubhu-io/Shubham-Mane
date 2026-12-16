import { useState } from 'react'
import { evidence } from '../../engineering/evidence'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Diagram from '../../engineering/Diagram'
import { projects, type Project } from '../../engineering/projects'
import { base, github } from '../../engineering/profile'

export const getStaticPaths = () => ({ paths: projects.map(({ slug }) => ({ params: { slug } })), fallback: false })
export function getStaticProps({ params }: { params: { slug: string } }) {
  const project = projects.find(item => item.slug === params.slug)!
  return { props: { proof: evidence[project.slug as keyof typeof evidence], project, title: project.name } }
}

export default function CaseStudy({ project, proof }: { project: Project, proof: typeof evidence[keyof typeof evidence] }) {
  const repo = github + '/' + project.repo
  const shots = project.slug === 'aws' ? [['login','Application login'],['targets','Healthy load balancer targets']] :
    project.slug === 'store-ratings' ? [['stores','Store list and average scores'],['rating','Rating selection']] : []
  return <article className="wrap study py-14">
    <Link className="action" href="/#projects"><ArrowLeft size={16}/> All projects</Link>
    <h1>{project.name}</h1>
    <h2>The problem</h2><p>{project.problem}</p>
    <h2>My contribution</h2><p>{project.contribution}</p>
    <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
    {project.note && <p className="notice">{project.note}</p>}
    <div className="flex flex-wrap gap-x-6">
      <a className="action" href={repo}>GitHub repository <ArrowUpRight size={16}/></a>
      <a className="action" href={repo + '/commit/' + proof.commit}>View commit {proof.commit.slice(0,7)} ↗</a>
    </div>
    <section className="panel p-5 mt-7"><h2>Tests and results</h2><p>{proof.result}</p></section>
    <div className="grid gap-8 lg:grid-cols-2 mt-10">
      <div className="panel p-6"><h2>Architecture</h2><Diagram graph={project.graph}/></div>
      <div>
        <h2>Implementation</h2>
        <ol className="list-decimal pl-5 space-y-3">{project.steps.map(step => <li key={step}>{step}</li>)}</ol>
        <h2>Challenge and solution</h2><p>{project.challenge}</p>
        <h2>Security considerations</h2><p>{project.security}</p>
        <h2>Lessons learned</h2><p>{project.lesson}</p>
      </div>
    </div>
    <h2>Source code</h2>
    <div className="panel overflow-hidden">
      <a className="action px-5 pb-4 break-all" href={repo + '/blob/' + proof.sha + '/' + proof.file + '#L' + proof.a + '-L' + proof.b}>{proof.file} · L{proof.a}–{proof.b} ↗</a>
      <pre tabIndex={0} className="overflow-x-auto bg-slate-950 text-cyan-100 text-sm p-5 leading-6"><code>{proof.code}</code></pre>
    </div>
    {shots.length ? <>
      <h2>Project screenshots</h2>
      <div className="grid md:grid-cols-2 gap-5">{shots.map(([name, caption]) =>
        <a key={name} href={base + '/cases/' + name + '.webp'}>
          <img className="rounded-lg w-full" loading="lazy" src={base + '/cases/' + name + '.webp'} alt={caption}/>
          <span className="action">{caption} ↗</span>
        </a>)}</div>
    </> : <Demo key={project.slug} slug={project.slug}/>}
  </article>
}

function Demo({ slug }: { slug: string }) {
  const [value, setValue] = useState(slug === 'mern' ? 4 : 1)
  const [title, setTitle] = useState('Review deployment')
  const examples: Record<string, [string, number, string]> = {
    kubernetes: ['Consecutive readiness failures', 5, value >= 3 ? 'Pod removed from ready endpoints. Liveness is independent.' : 'Pod remains ready until the third consecutive failure.'],
    terraform: ['Requested EC2 instances', 5, Array.from({length:value}, (_, i) => 'aws_instance.web[' + i + ']').join(', ') || 'No web instances requested.'],
    jenkins: ['Health response', 1, value ? '{"status":"ok"} → stage passes' : '{"status":"error"} → stage fails'],
    mern: ['Desired capacity', 8, value < 2 || value > 6 ? 'Outside the configured range of 2–6.' : value + ' instances within scaling limits.'],
    compose: ['Healthy dependencies', 2, ['Waiting for PostgreSQL', 'Database ready → start Node.js', 'Application ready → start Nginx'][value]],
  }
  const [label, max, result] = examples[slug] || ['Task title', 100, !title.trim() ? 'Title is required.' : title.length > 100 ? 'Title must be 100 characters or less.' : 'Valid title · ' + title.length + '/100']
  return <section className="panel p-6 mt-8">
    <h2>Interactive demo</h2>
    <p>This browser simulation uses the rules above. It makes no external requests.</p>
    <label className="block my-5">{label}
      {slug === 'task-api' ? <input className="block border rounded w-full p-2 mt-2" value={title} onChange={e=>setTitle(e.target.value)}/> :
      <><strong> · {slug === 'jenkins' ? (value ? 'OK' : 'Error') : value}</strong>
      <input className="block w-full mt-3 accent-cyan-500" type="range" min={0} max={max} value={value} onChange={e=>setValue(Number(e.target.value))}/></>}
    </label>
    <output className="font-mono break-words">{result}</output>
  </section>
}
