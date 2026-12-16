import { useState, useMemo } from 'react'
import { ArrowUpRight, BrainCircuit, Cloud, Code2, FolderGit2, GitFork, GraduationCap, Star } from 'lucide-react'
import { useGitHubAllRepos } from '../../hooks/useGithub'
import { useSiteConfig } from '../../context/SiteConfigContext'
import type { GitHubRepo } from '../../types/github'

type ProjectCategory = 'cloud' | 'ai' | 'web' | 'learning' | 'other'

interface DisplayedProject {
  id: string
  title: string
  description: string
  techStack: string[]
  githubUrl: string
  liveUrl?: string
  category: ProjectCategory
  language?: string | null
  stars?: number
  forks?: number
}

type ProjectFilter = 'all' | ProjectCategory

const filters: { key: ProjectFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'cloud', label: 'Cloud & DevOps' },
  { key: 'ai', label: 'AI / ML' },
  { key: 'web', label: 'Web / Full Stack' },
  { key: 'learning', label: 'Learning' },
  { key: 'other', label: 'Other' },
]

const ALLOWED_REPOS = new Set([
  'secure-ntier-cloud-platform',
  'aivoa-ai-customer-complaint-system',
  'salary-prediction-project',
  'classification-project',
  'eda-project',
  'hypothesis-testing-project',
  'data-cleaning-preprocessing',
  'customer-segmentation-project',
  'student-record-management',
  'streamlit-data-dashboard',
  'real-estate-price-prediction',
  'rag-document-assistant',
  'CloudVault-DR-Automation',
  'linux-server-web-hosting',
  'Terraform-VPC',
  'deploy-portfolio',
  'devops-learning',
  'git-github-practice',
  'Dsa-knowledge-base',
  'interview-preparation-guide',
  'jenkins-script',
  'To-do-app-',
])

function formatTitle(name: string): string {
  return name
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

function getCategory(repo: GitHubRepo): ProjectCategory {
  const text = `${repo.name} ${repo.description ?? ''} ${(repo.topics ?? []).join(' ')}`.toLowerCase()
  if (/\b(ai|ml|machine|prediction|classification|segmentation|regression|eda|hypothesis|rag|dataset|streamlit|llm|spam|cluster)\b/.test(text)) return 'ai'
  if (/\b(aws|cloud|terraform|vpc|devops|docker|kubernetes|jenkins|deploy|linux|server|nginx|helm|ansible|observability|sre|iac|gitops|backup|disaster|prometheus|grafana)\b/.test(text)) return 'cloud'
  if (/\b(mern|react|store|app|dashboard|frontend|fullstack|web|api|rating|shop)\b/.test(text)) return 'web'
  if (/\b(dsa|leetcode|algorithm|knowledge-base|interview|practice|guide|learning|internship|student|git)\b/.test(text)) return 'learning'
  return 'other'
}

function toDisplayedProject(repo: GitHubRepo): DisplayedProject {
  const topics = (repo.topics ?? []).slice(0, 5)
  const techStack = repo.language
    ? [repo.language, ...topics.filter((t) => t.toLowerCase() !== repo.language?.toLowerCase())]
    : topics
  return {
    id: repo.name,
    title: formatTitle(repo.name),
    description: repo.description || 'No description provided.',
    techStack: techStack.slice(0, 6),
    githubUrl: repo.html_url,
    liveUrl: repo.homepage && /^https?:\/\//.test(repo.homepage) ? repo.homepage : undefined,
    category: getCategory(repo),
    language: repo.language,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
  }
}

const categoryIcons = {
  cloud: Cloud,
  ai: BrainCircuit,
  web: Code2,
  learning: GraduationCap,
  other: FolderGit2,
}

const projectCovers: Record<string, string> = {
  'secure-ntier-cloud-platform': 'datacenter-aisle.jpg',
  'CloudVault-DR-Automation': 'backup-drives.jpg',
  'rag-document-assistant': 'document-pages.jpg',
}

const featuredProjects = [
  {
    id: 'secure-ntier-cloud-platform',
    title: 'Secure N-Tier Cloud Platform',
    description: 'A secure, multi-tier cloud infrastructure project.',
    techStack: ['Cloud Infrastructure'],
    category: 'cloud',
  },
  {
    id: 'CloudVault-DR-Automation',
    title: 'CloudVault',
    description: 'Automated backup and disaster recovery for AWS infrastructure.',
    techStack: ['AWS', 'Disaster Recovery'],
    category: 'cloud',
  },
  {
    id: 'rag-document-assistant',
    title: 'RAG Document Assistant',
    description: 'A document assistant built around retrieval-augmented generation.',
    techStack: ['RAG', 'AI / ML'],
    category: 'ai',
  },
] satisfies Omit<DisplayedProject, 'githubUrl'>[]

export default function Projects() {
  const { github, social } = useSiteConfig()
  const { data: repos, loading, error } = useGitHubAllRepos(github.username)
  const [filter, setFilter] = useState<ProjectFilter>('all')
  const [expanded, setExpanded] = useState(false)

  const projects = useMemo(() => {
    const live = (repos ?? [])
      .filter((repo) => !repo.fork && ALLOWED_REPOS.has(repo.name))
      .sort((a, b) => b.stargazers_count - a.stargazers_count || b.forks_count - a.forks_count)
      .map(toDisplayedProject)
    const featured = featuredProjects.map((project): DisplayedProject => {
      const match = live.find(({ id }) => project.id === id)
      return {
        ...match,
        ...project,
        techStack: match?.techStack.length ? match.techStack : project.techStack,
        githubUrl: match?.githubUrl ?? `${social.github}/${project.id}`,
      }
    })
    return [...featured, ...live.filter(({ id }) => !featured.some((project) => project.id === id))]
  }, [repos, social.github])

  const filtered = filter === 'all' ? projects : projects.filter((project) => project.category === filter)
  const visible = expanded ? filtered : filtered.slice(0, 3)

  return (
    <section id="projects" className="work-section" aria-labelledby="work-title">
      <div className="site-shell">
        <div className="work-heading">
          <div>
            <h2 className="section-title" id="work-title">Selected work<span className="gradient-text">.</span></h2>
            <p className="section-subtitle">Cloud infrastructure, automation, and applied AI.</p>
          </div>
          <a href={`${social.github}?tab=repositories`} target="_blank" rel="noreferrer" className="work-github">
            View GitHub <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="work-filters" role="group" aria-label="Filter projects">
          {filters.map(({ key, label }) => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => { setFilter(key); setExpanded(false) }}>
              {label}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {visible.map((project) => {
            const Icon = categoryIcons[project.category]
            const cover = projectCovers[project.id]
            return (
              <article className="project-card" key={project.id}>
                {cover ? (
                  <img className="project-cover" loading="lazy" src={import.meta.env.BASE_URL + cover} alt="" />
                ) : (
                  <div className={`project-icon project-icon-${project.category}`}><Icon size={23} aria-hidden="true" /></div>
                )}
                <h3><a href={project.githubUrl} target="_blank" rel="noreferrer">{project.title} <ArrowUpRight size={17} aria-hidden="true" /></a></h3>
                <p>{project.description}</p>
                <ul className="project-tags" aria-label="Technologies">
                  {project.techStack.map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
                {(project.stars !== undefined || project.forks !== undefined || project.liveUrl) && (
                  <div className="project-meta">
                    {project.stars !== undefined && <span aria-label={`${project.stars} stars`}><Star size={14} aria-hidden="true" /> {project.stars}</span>}
                    {project.forks !== undefined && <span aria-label={`${project.forks} forks`}><GitFork size={14} aria-hidden="true" /> {project.forks}</span>}
                    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14} aria-hidden="true" /></a>}
                  </div>
                )}
              </article>
            )
          })}
        </div>

        {loading && <p className="work-status" role="status">Loading more projects from GitHub…</p>}
        {error && <p className="work-status" role="status">Live GitHub data is temporarily unavailable.</p>}
        {!loading && !error && filtered.length === 0 && <p className="work-status" role="status">No projects in this category.</p>}
        {filtered.length > 3 && (
          <div className="work-more">
            <button className="btn-secondary" type="button" onClick={() => setExpanded(!expanded)}>
              {expanded ? 'Show fewer projects' : `Show all ${filtered.length} projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
