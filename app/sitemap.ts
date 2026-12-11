import type { MetadataRoute } from 'next'
import { profile } from '@/content/profile'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/work/', ...profile.projects.map((project) => `/work/${project.slug}/`)].map((path) => ({ url: `${profile.url}${path}` }))
}
