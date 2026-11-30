import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from 'lucide-react'
import {
  blogPosts,
  formatDate,
  getPost,
  readingMinutes,
} from '@/lib/blog'
import { siteConfig } from '@/lib/siteConfig'
import JsonLd from '@/components/JsonLd'
import GlowEffect from '@/components/GlowEffect'

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPost(params.slug)
  if (!post) return {}

  const url = `/blog/${post.slug}`

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url,
      publishedTime: `${post.date}T00:00:00Z`,
      authors: [siteConfig.legal.ownerName],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = getPost(params.slug)
  if (!post) notFound()

  const { brand, legal } = siteConfig
  const baseUrl = brand.url.replace(/\/$/, '')
  const postUrl = `${baseUrl}/blog/${post.slug}`
  const minutes = readingMinutes(post)

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-20 px-5 md:px-6 relative overflow-hidden">
      <GlowEffect intensity={0.2} color="rgba(139, 92, 246, 0.16)" />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          '@id': `${postUrl}#article`,
          mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
          headline: post.title,
          description: post.description,
          url: postUrl,
          image: `${baseUrl}${siteConfig.seo.ogImage}`,
          datePublished: `${post.date}T00:00:00Z`,
          dateModified: `${post.date}T00:00:00Z`,
          inLanguage: 'fr',
          articleSection: post.category,
          keywords: post.tags.join(', '),
          wordCount: post.sections.reduce(
            (total, section) =>
              total +
              [...section.paragraphs, ...(section.bullets ?? [])]
                .join(' ')
                .split(/\s+/).length,
            0
          ),
          author: { '@id': `${baseUrl}/#person` },
          publisher: { '@id': `${baseUrl}/#person` },
          isPartOf: { '@id': `${baseUrl}/blog#blog` },
        }}
      />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Accueil',
              item: baseUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Blog',
              item: `${baseUrl}/blog`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: post.title,
              item: postUrl,
            },
          ],
        }}
      />

      <article className="container mx-auto max-w-3xl relative z-10">
        <nav aria-label="Fil d’Ariane" className="mb-8 text-xs text-white/45">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/blog" className="hover:text-white transition-colors">
                Blog
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-white/70" aria-current="page">
              {post.category}
            </li>
          </ol>
        </nav>

        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-widest text-white/45 mb-5">
            <span className="text-[#60a5fa]">{post.category}</span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="w-3.5 h-3.5" aria-hidden="true" />
              {minutes} min de lecture
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light leading-[1.12] tracking-tight mb-5">
            {post.title}
          </h1>
          <p className="text-base md:text-lg text-white/60 font-light leading-relaxed">
            {post.description}
          </p>
        </header>

        <div className="space-y-12 mb-14">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl md:text-2xl font-light tracking-tight mb-4 text-white">
                {section.heading}
              </h2>
              <div className="space-y-4">
                {section.paragraphs.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-sm md:text-base text-white/70 font-light leading-[1.85]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-5 space-y-3">
                  {section.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm md:text-base text-white/70 font-light leading-relaxed"
                    >
                      <span className="text-[#60a5fa] mt-0.5" aria-hidden="true">
                        →
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {post.faq && (
          <section className="mb-14">
            <h2 className="text-xl md:text-2xl font-light tracking-tight mb-5">
              Questions fréquentes
            </h2>
            <div className="space-y-3">
              {post.faq.map((item) => (
                <details
                  key={item.question}
                  className="group p-5 rounded-2xl bg-white/[0.03] border border-white/10 open:border-white/20"
                >
                  <summary className="cursor-pointer list-none text-sm md:text-base font-light text-white/90 flex items-start justify-between gap-4">
                    {item.question}
                    <span
                      className="text-[#60a5fa] transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-sm text-white/60 font-light leading-relaxed">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        <section className="mb-14 p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.02]">
          <h2 className="text-lg font-light tracking-tight mb-3">
            À propos de l’auteur
          </h2>
          <p className="text-sm text-white/60 font-light leading-relaxed">
            {legal.ownerName} — {legal.ownerStatus.toLowerCase()} à {legal.city}.{' '}
            {brand.description} Un seul interlocuteur, du cadrage à la mise en ligne.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 mt-4 text-sm text-[#60a5fa] hover:text-white transition-colors"
          >
            Me contacter
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </section>

        <section className="mb-14">
          <h2 className="text-xl md:text-2xl font-light tracking-tight mb-5">
            Pour aller plus loin
          </h2>
          <div className="flex flex-wrap gap-3">
            {post.related.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/[0.03] text-sm text-white/75 hover:text-white hover:border-white/30 transition-colors"
              >
                {link.label}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-white/10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Tous les articles
          </Link>
          <Link
            href="/devis"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
          >
            Simuler un devis
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </div>
  )
}
