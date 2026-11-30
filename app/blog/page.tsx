import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CalendarDays, Clock3 } from 'lucide-react'
import { blogPosts, formatDate, readingMinutes } from '@/lib/blog'
import { siteConfig } from '@/lib/siteConfig'
import JsonLd from '@/components/JsonLd'
import GlowEffect from '@/components/GlowEffect'

const description =
  'Conseils concrets sur la création de sites web, le référencement, la performance et le choix des technologies. Par un développeur freelance à Reims.'

export const metadata: Metadata = {
  title: 'Blog - Conseils web, SEO et développement',
  description,
  alternates: { canonical: '/blog' },
  openGraph: {
    title: `Blog | ${siteConfig.brand.name}`,
    description,
    url: '/blog',
    type: 'website',
  },
}

export default function BlogPage() {
  const baseUrl = siteConfig.brand.url.replace(/\/$/, '')

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-20 px-5 md:px-6 relative overflow-hidden">
      <GlowEffect intensity={0.25} color="rgba(59, 130, 246, 0.18)" />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          '@id': `${baseUrl}/blog#blog`,
          name: `${siteConfig.brand.name} — Blog`,
          url: `${baseUrl}/blog`,
          description,
          inLanguage: 'fr',
          publisher: { '@id': `${baseUrl}/#person` },
          blogPost: blogPosts.map((post) => ({
            '@type': 'BlogPosting',
            headline: post.title,
            url: `${baseUrl}/blog/${post.slug}`,
            datePublished: `${post.date}T00:00:00Z`,
          })),
        }}
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        <header className="max-w-3xl mb-14 md:mb-16">
          <span className="inline-block text-[10px] md:text-xs uppercase tracking-widest text-white/50 mb-4">
            Blog
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light leading-[1.08] tracking-tight mb-5">
            Des réponses claires sur la{' '}
            <span className="bg-gradient-to-r from-[#3b82f6] via-[#8b5cf6] to-[#ff6b35] bg-clip-text text-transparent">
              création web
            </span>
          </h1>
          <p className="text-base md:text-lg text-white/60 font-light leading-relaxed">
            Budget, choix techniques, référencement : des articles courts et concrets,
            écrits pour décider sereinement avant de lancer un projet.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {blogPosts.map((post, index) => (
            <article
              key={post.slug}
              className={`group relative p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.05] transition-all ${
                index === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-widest text-white/45 mb-4">
                <span className="text-[#60a5fa]">{post.category}</span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="w-3.5 h-3.5" aria-hidden="true" />
                  {readingMinutes(post)} min de lecture
                </span>
              </div>

              <h2 className="text-xl md:text-2xl font-light tracking-tight mb-3 group-hover:text-white transition-colors">
                <Link href={`/blog/${post.slug}`} className="before:absolute before:inset-0">
                  {post.title}
                </Link>
              </h2>
              <p className="text-sm md:text-base text-white/60 font-light leading-relaxed mb-5 max-w-3xl">
                {post.description}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-[11px] text-white/55 border border-white/10 bg-white/[0.03]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 p-7 md:p-10 rounded-3xl border border-white/10 bg-gradient-to-br from-[#3b82f6]/10 via-[#8b5cf6]/5 to-transparent text-center">
          <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-3">
            Un projet en tête ?
          </h2>
          <p className="text-sm md:text-base text-white/60 font-light mb-6 max-w-xl mx-auto">
            Estimez votre budget en quelques minutes, ou discutons directement de votre
            besoin.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/devis"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
            >
              Simuler un devis
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white/85 text-sm hover:bg-white/10 transition-colors"
            >
              Me contacter
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
