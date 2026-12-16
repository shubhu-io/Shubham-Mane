import { useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { motion, useScroll } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react'
import Credentials from '../engineering/Credentials'
import Console from '../engineering/Console'
import Contact from '../engineering/Contact'
import { Tech } from '../engineering/Tech'
import { base, challengePath, github, linkedin, resume, skills } from '../engineering/profile'
import { projects } from '../engineering/projects'

const Dashboard = dynamic(() => import('../engineering/Dashboard'), {
  ssr: false, loading: () => <p role="status">Loading engineering dashboard…</p>,
})
const journey = [
  ['90 Days of DevOps Challenge · 2026', challengePath, 'Browse the daily DevOps labs and notes for 2026.'],
  ['Daily Linux labs', 'devops-linux', 'Inspect processes, sockets, server health and log rotation.'],
  ['Networking fundamentals', 'devops-networking', 'Trace a request through DNS, routing and subnet boundaries.'],
  ['Docker labs', 'devops-docker', 'Build images and connect containers through isolated networks.'],
  ['Kubernetes labs', 'kubernetes-application-deployment', 'Inspect manifests, routing and health probes.'],
  ['CI/CD implementation', 'jenkins-cicd-pipeline', 'Trace builds from a GitHub change to a running application.'],
  ['Infrastructure automation', 'terraform-aws-infrastructure', 'Review infrastructure changes and provision AWS resources.'],
  ['Data structures and algorithms', 'Dsa-knowledge-base', 'Review problem-solving notes alongside published solutions.'],
]

export default function Home() {
  const { scrollYProgress } = useScroll()
  const [filter, setFilter] = useState('All')
  const visible = projects.filter(p => filter === 'All' || (filter === 'Software' && ['task-api', 'store-ratings', 'mern'].includes(p.slug)) || p.stack.includes(filter) || (filter === 'AWS' && p.stack.includes('EC2')))
  return <>
    <motion.div aria-hidden="true" className="readingProgress" style={{ scaleX: scrollYProgress }}/>
    <div className="heroArea">
      <section className="wrap hero">
        <div>
          <div className="heroMeta"><span className="available">Available for work</span><span><MapPin size={14}/> Maharashtra, India</span></div>
          <h1>Shubham <em>Mane</em></h1>
          <p className="role">Software Engineer <span>· Cloud &amp; DevOps</span></p>
          <h2>I build APIs and automate cloud deployments.</h2>
          <p>I’m a Computer Science Engineering graduate looking for an entry-level role. My work spans C# APIs, React interfaces and AWS infrastructure managed with Terraform.</p>
          <div className="actions">
            <a className="primary" href={resume} download><Download size={17}/> Download Resume</a>
            <a className="secondary" href="#projects">View Projects <ArrowDown size={16}/></a>
          </div>
          <div className="socials">
            <a href={github}>GitHub <ArrowUpRight size={15}/></a>
            <a href={linkedin}>LinkedIn <ArrowUpRight size={15}/></a>
            <a href="#certificates">Certificates <ArrowDown size={15}/></a>
          </div>
        </div>
        <div className="heroConsole"><Console/></div>
      </section>
    </div>
    <section className="wrap blockSection" id="projects">
      <div className="caseLabel" role="status">{visible.length} {visible.length === 1 ? "case study" : "case studies"} · {filter === "All" ? "All projects" : filter}</div>
      <div className="heading"><h2>Featured projects</h2><a href={github + '?tab=repositories'}>All repositories ↗</a></div>
      <div className="filters" role="group" aria-label="Filter projects">{['All', 'Software', 'AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins'].map(key =>
        <button className="chip" key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>{key}</button>)}</div>
      <div key={filter} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map(p =>
          <Link href={'/projects/' + p.slug + '/'} className="panel project" key={p.slug}>
            <div className="flex justify-between items-center"><Tech name={p.stack[0]}/><ArrowUpRight size={20}/></div>
            <h3>{p.name}</h3><p>{p.contribution}</p>
            <div className="tags">{p.stack.slice(1,5).map(name => <span key={name}>{name}</span>)}</div>
            <span className="action">Read case study →</span>
          </Link>)}
      </div>
    </section>
    <section className="wrap blockSection about" id="about">
      <img src={base + '/shubham-mane.jpg'} loading="lazy" width="180" height="220" alt="Shubham Mane"/>
      <div><h2>About me</h2>
        <p>I’m Shubham, a B.Tech graduate in Computer Science Engineering based in Maharashtra. I enjoy figuring out what happens after someone clicks a button, from the request leaving the browser to the Linux service that handles it.</p>
        <p>One question shaped my three-tier AWS project. How should a load balancer react if the database goes offline? I built separate checks so the application could report that it was running while also showing that it couldn’t serve database requests.</p>
        <p>During my AI/ML internship at NDVTechsys, I helped prepare data, evaluate models and document experiments. I worked with engineering and product teams to clarify requirements before testing. I documented the steps and results so teammates could repeat each experiment.</p>
        <p>Through the 90 Days of DevOps challenge, I practice Linux troubleshooting, container networking and CI/CD automation. I’m looking for my first full-time role in software or cloud engineering where I can build features and help keep them reliable after release.</p>
        <div className="flex flex-wrap gap-x-6">
          <Link href="/resume/" className="action">View resume ↗</Link>
          <Link href="/projects/aws/" className="action">Explore the AWS health checks →</Link>
        </div>
      </div>
    </section>
    <section className="wrap blockSection">
      <h2>How I work</h2>
      <div className="grid md:grid-cols-3 gap-4">
        <article className="panel p-6"><h3>Teamwork and communication</h3><p>I listen to teammates’ questions, check that we agree on the goal and share troubleshooting notes so others can pick up where I left off.</p><a className="action" href={github + '/' + challengePath}>Read my lab notes ↗</a></article>
        <article className="panel p-6"><h3>Persistence</h3><p>When a build fails, I work through the pipeline one stage at a time, check the logs and test the fix against the same build.</p><Link className="action" href="/projects/jenkins/">See the pipeline →</Link></article>
        <article className="panel p-6"><h3>Attention to detail</h3><p>For my task API, I wrote tests for missing titles, length limits and invalid priorities so callers get consistent feedback.</p><Link className="action" href="/projects/task-api/">Explore the API →</Link></article>
      </div>
    </section>
    <section className="wrap blockSection" id="skills"><h2>Technical skills</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(skills).map(([category, items]) => <article key={category} className="panel p-6"><h3>{category}</h3>
          <div className="flex flex-wrap gap-2">{items.map(name => <Tech name={name} key={name}/>)}</div></article>)}
      </div>
    </section>
    <section className="wrap blockSection" id="dashboard"><h2>Engineering dashboard</h2><Dashboard/></section>
    <section className="wrap blockSection" id="journey"><h2>Learning journey</h2>
      <div className="timeline">{journey.map(([title,repo,summary], index) =>
        <details key={title} open={index === 0}><summary>{title}</summary><p>{summary}</p>
          <a className="action" href={github + '/' + repo}>View on GitHub ↗</a>
        </details>)}</div>
    </section>
    <Credentials/>
    <section className="wrap blockSection" id="contact"><Contact/></section>
  </>
}
