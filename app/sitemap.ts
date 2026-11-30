import { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog'
import { siteConfig } from '@/lib/siteConfig'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.brand.url.replace(/\/$/, '')
  // Date stable : évite de faire croire à Google que tout le site a changé
  // à chaque déploiement.
  const lastModified = new Date('2026-11-30T00:00:00.000Z')

  const routes = [
    { path: '/', priority: 1.0, freq: 'weekly' as const },
    { path: '/services', priority: 0.9, freq: 'monthly' as const },
    { path: '/tarification', priority: 0.8, freq: 'monthly' as const },
    { path: '/portfolio', priority: 0.8, freq: 'monthly' as const },
    { path: '/devis', priority: 0.8, freq: 'monthly' as const },
    { path: '/blog', priority: 0.7, freq: 'weekly' as const },
    { path: '/contact', priority: 0.7, freq: 'monthly' as const },
    { path: '/mentions-legales', priority: 0.3, freq: 'yearly' as const },
    { path: '/politique-confidentialite', priority: 0.3, freq: 'yearly' as const },
    { path: '/cgv', priority: 0.3, freq: 'yearly' as const },
    // /exemples et ses sous-pages sont en noindex : volontairement absents
  ]

  const staticUrls = routes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified,
    changeFrequency: r.freq,
    priority: r.priority,
  }))

  const blogUrls = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(`${post.date}T00:00:00.000Z`),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticUrls, ...blogUrls]
}
