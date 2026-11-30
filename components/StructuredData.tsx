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
        url: baseUrl,
        jobTitle: 'Développeur web full-stack freelance',
        description: brand.description,
        email: `mailto:${contact.email}`,
        telephone: contact.phone,
        address: postalAddress,
        sameAs: getActiveSocials().map((social) => social.url),
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${baseUrl}/#business`,
        name: brand.name,
        description: brand.description,
        url: baseUrl,
        email: `mailto:${contact.email}`,
        telephone: contact.phone,
        address: postalAddress,
        priceRange: '€€',
        areaServed: [
          { '@type': 'City', name: legal.city },
          { '@type': 'Country', name: legal.country },
        ],
        provider: { '@id': `${baseUrl}/#person` },
      },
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
