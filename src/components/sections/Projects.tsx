import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGitHubAllRepos } from '../../hooks/useGithub'
import { useSiteConfig } from '../../context/SiteConfigContext'
import { CardSkeleton } from '../ui/LoadingSkeleton'
import type { GitHubRepo } from '../../types/github'

type ProjectCategory = 'cloud' | 'ai' | 'web' | 'learning' | 'other'

interface DisplayedProject {
  id: number
  title: string
  description: string
  techStack: string[]
  githubUrl: string
  liveUrl?: string
  category: ProjectCategory
  language?: string | null
  stars: number
  forks: number
}

const filters: { key: 'all' | ProjectCategory; label: string; icon: string }[] = [
  { key: 'all', label: 'All', icon: '📌' },
  { key: 'cloud', label: 'Cloud & DevOps', icon: '☁️' },
  { key: 'ai', label: 'AI / ML', icon: '🤖' },
  { key: 'web', label: 'Web / Full Stack', icon: '🌐' },
  { key: 'learning', label: 'Learning', icon: '📚' },
  { key: 'other', label: 'Other', icon: '🧩' },
]

const accentColors: Record<ProjectCategory, string> = {
  cloud: 'border-l-blue-500',
  ai: 'border-l-green-500',
  web: 'border-l-purple-500',
  learning: 'border-l-amber-500',
  other: 'border-l-gray-500',
}

const dotColors: Record<ProjectCategory, string> = {
  cloud: 'bg-blue-500',
  ai: 'bg-green-500',
  web: 'bg-purple-500',
  learning: 'bg-amber-500',
  other: 'bg-gray-500',
}

const EXCLUDED_REPOS = /(demo|website-demo|github-slideshow|HDFC-Bank|Countries|WSA|wells-fargo|shubhu-io|python_projects_300|To-do-app-)/i

function formatTitle(name: string): string {
  return name
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

function getCategory(repo: GitHubRepo): ProjectCategory {
  const text = `${repo.name} ${repo.description ?? ''} ${repo.topics.join(' ')}`.toLowerCase()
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
    id: repo.id,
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

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.12, duration: 0.5, ease: 'easeOut' },
  }),
}

const tagVariants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.5 + i * 0.035, duration: 0.3, ease: 'backOut' },
  }),
}

export default function Projects() {
  const siteConfig = useSiteConfig()
  const username = siteConfig.github.username
  const { data: repos, loading, error } = useGitHubAllRepos(username)
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all')

  const projects = useMemo<DisplayedProject[]>(() => {
    if (!repos) return []
    return repos
      .filter((r) => !r.fork && !EXCLUDED_REPOS.test(r.name))
      .filter((r) => r.description || r.stargazers_count > 0 || (r.topics && r.topics.length > 0))
      .map(toDisplayedProject)
      .sort((a, b) => b.stars - a.stars || b.forks - a.forks)
      .slice(0, 12)
  }, [repos])

  const filtered = filter === 'all'
    ? projects
    : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="py-20 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle mb-8">
            Live projects from my <a href="https://github.com/shubhu-io" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">GitHub</a>
          </p>
        </motion.div>

        {loading ? (
          <CardSkeleton count={6} />
        ) : error ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card-glow p-8 max-w-lg mx-auto text-center"
          >
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">GitHub data temporarily unavailable</p>
            <p className="text-gray-400 dark:text-gray-500 text-xs mb-4">Please check back later or visit my GitHub directly</p>
            <a
              href="https://github.com/shubhu-io"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              Visit GitHub Profile
            </a>
          </motion.div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer
                    ${filter === f.key
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25 scale-105'
                      : 'bg-gray-100 dark:bg-[#21262d] text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-[#30363d] border border-gray-200 dark:border-[#30363d]'
                    }`}
                >
                  <span className="mr-1">{f.icon}</span>
                  {f.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={filter}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {filtered.map((project, pIdx) => {
                  const accent = accentColors[project.category]
                  const dot = dotColors[project.category]

                  return (
                    <motion.div
                      key={project.id}
                      custom={pIdx}
                      variants={cardVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: '-60px' }}
                      whileHover={{ y: -5, transition: { duration: 0.25 } }}
                      className={`card-glow relative overflow-hidden group border-l-4 ${accent} transition-shadow duration-300 hover:shadow-xl`}
                    >
                      <div className="p-5">
                        <div className="flex items-start gap-3 mb-3">
                          <span className={`w-2 h-2 rounded-full ${dot} mt-2 flex-shrink-0`} />
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                            {project.title}
                          </h3>
                        </div>

                        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-4 line-clamp-3">
                          {project.description}
                        </p>

                        <motion.div className="flex flex-wrap gap-1.5 mb-4">
                          {project.techStack.map((tech, tIdx) => (
                            <motion.span
                              key={tech}
                              custom={tIdx}
                              variants={tagVariants}
                              whileHover={{ scale: 1.08, y: -1 }}
                              className="px-2.5 py-1 text-xs sm:text-sm font-medium rounded-md bg-blue-500/10 text-blue-500 dark:text-blue-400 border border-blue-500/20 cursor-default select-none"
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.7 }}
                          className="flex items-center gap-4 text-xs text-gray-500 pt-3 border-t border-gray-200 dark:border-white/5"
                        >
                          {project.language && (
                            <span className="flex items-center gap-1">
                              <span className="w-2 h-2 rounded-full bg-blue-500" />
                              {project.language}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                            {project.stars}
                          </span>
                          <span className="flex items-center gap-1">
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                            </svg>
                            {project.forks}
                          </span>
                          <div className="ml-auto flex items-center gap-3">
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/link inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-blue-400 transition-colors duration-200"
                            >
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                              </svg>
                              Source
                            </a>
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-green-400 transition-colors duration-200"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                Live
                              </a>
                            )}
                          </div>
                        </motion.div>
                      </div>

                      <div
                        className={`absolute -bottom-5 -right-5 w-14 h-14 rounded-full ${dot}/10 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:opacity-30 pointer-events-none`}
                      />
                    </motion.div>
                  )
                })}
              </motion.div>
            </AnimatePresence>

            {filtered.length === 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-gray-500 py-12"
              >
                No projects found in this category.
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center mt-12"
            >
              <a
                href="https://github.com/shubhu-io?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/25"
              >
                View All Projects on GitHub
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
          </>
        )}
      </div>
    </section>
  )
}
