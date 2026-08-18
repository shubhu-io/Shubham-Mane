import { createContext, useContext, type ReactNode } from 'react'
import { siteConfig } from '../config/site'
import { useGitHubUser } from '../hooks/useGithub'
import type { GitHubUser } from '../types/github'

function mergeGitHubProfile(config: typeof siteConfig, user: GitHubUser): typeof siteConfig {
  const merged = JSON.parse(JSON.stringify(config)) as typeof siteConfig

  if (user.name) merged.author.name = user.name
  if (user.avatar_url) merged.author.avatar = user.avatar_url
  if (user.bio) merged.author.bio = user.bio
  if (user.location) merged.author.location = user.location
  if (user.email) {
    merged.author.email = user.email
    merged.social.email = user.email
  }

  merged.social.github = user.html_url || config.social.github
  if (user.twitter_username) {
    merged.social.twitter = `https://x.com/${user.twitter_username}`
  }
  if (user.blog) {
    merged.social.portfolio = user.blog
  }

  return merged
}

const SiteConfigContext = createContext<typeof siteConfig>(siteConfig)

export function SiteConfigProvider({ children }: { children: ReactNode }) {
  const { data: user } = useGitHubUser(siteConfig.github.username)
  const config = user ? mergeGitHubProfile(siteConfig, user) : siteConfig

  return <SiteConfigContext.Provider value={config}>{children}</SiteConfigContext.Provider>
}

export function useSiteConfig() {
  return useContext(SiteConfigContext)
}