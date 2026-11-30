import { siteConfig, getActiveSocials } from '@/lib/siteConfig'

/**
 * Données structurées Schema.org (JSON-LD) injectées dans le <head>.
 * Un seul @graph pour éviter les doublons d'entités entre les pages.
 */
export default function StructuredData() {
  const { brand, legal, contact, seo } = siteConfig
  const baseUrl = brand.url.replace(/\/$/, '')

  const postalAddress = {
    '@type': 'PostalAddress',
    streetAddress: legal.address,
    postalCode: legal.postalCode,
    addressLocality: legal.city,
    addressCountry: legal.country === 'France' ? 'FR' : legal.country,
  }

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: brand.name,
        description: seo.defaultDescription,
        inLanguage: 'fr',
        publisher: { '@id': `${baseUrl}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${baseUrl}/#person`,
        name: legal.ownerName,
        alternateName: brand.name,
        legalName: legal.ownerName,
        url: baseUrl,
        jobTitle: 'Développeur web full-stack freelance',
        description: brand.description,
        email: `mailto:${contact.email}`,
        telephone: contact.phone,
        address: postalAddress,
        areaServed: [
          { '@type': 'City', name: legal.city },
          { '@type': 'Country', name: legal.country },
        ],
        knowsAbout: [
          'Création de site internet',
          'Site vitrine professionnel',
          'E-commerce',
          'Développement d’applications web',
          'Référencement naturel SEO',
          'Next.js',
          'React',
        ],
        sameAs: getActiveSocials().map((social) => social.url),
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${baseUrl}/#business`,
        name: brand.name,
        legalName: legal.ownerName,
        description: brand.description,
        url: baseUrl,
        email: `mailto:${contact.email}`,
        telephone: contact.phone,
        address: postalAddress,
        priceRange: '€€',
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
            ],
            opens: '09:00',
            closes: '18:00',
          },
        ],
        areaServed: [
          { '@type': 'City', name: legal.city },
          { '@type': 'Country', name: legal.country },
        ],
        provider: { '@id': `${baseUrl}/#person` },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Prestations de développement web',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Création de site vitrine professionnel',
                description: 'Sites vitrines rapides, responsive et optimisés pour le référencement.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Création de boutique en ligne',
                description: 'E-commerce sur-mesure avec paiement sécurisé et gestion des produits.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Développement d’applications web sur-mesure',
                description: 'Outils métier, tableaux de bord et automatisations.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Audit et optimisation SEO',
                description: 'Performance, Core Web Vitals et référencement naturel.',
              },
            },
          ],
        },
      },
      ...siteConfig.reviews.map((review, index) => ({
        '@type': 'Review',
        '@id': `${baseUrl}/#review-${index + 1}`,
        itemReviewed: { '@id': `${baseUrl}/#business` },
        author: {
          '@type': 'Person',
          name: review.author,
          affiliation: { '@type': 'Organization', name: review.company },
        },
        reviewBody: review.quote,
        inLanguage: 'fr',
        publisher: { '@id': `${baseUrl}/#person` },
      })),
    ],
  }

  return (
    <script
      type="application/ld+json"
      // Échappement des chevrons pour empêcher toute injection de balise
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  )
}
