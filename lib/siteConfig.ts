/**
 * ====================================================
 * CONFIGURATION CENTRALE DU SITE
 * ====================================================
 * Source identité : Attestation RNE / INPI (20/11/2025)
 * SIREN 978 081 354 — EL QARDAOUI Ilyesse
 * ====================================================
 */

export const siteConfig = {
  // ─── IDENTITÉ ─────────────────────────────────────────
  brand: {
    name: 'EQ DEV',
    tagline: 'Sites web modernes et applications sur-mesure',
    description:
      "Développeur full-stack indépendant. Je crée des sites web modernes, rapides et efficaces qui boostent votre visibilité en ligne.",
    // Domaine canonique : surchargeable en production via NEXT_PUBLIC_SITE_URL
    // (utile pour prévisualiser sur Vercel sans polluer le référencement)
    domain: 'eq-dev.fr',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://eq-dev.fr',
    logo: '/logo.png',
    logoWithout: '/logowithout.png',
  },

  // ─── INFORMATIONS LÉGALES ─────────────────────────────
  legal: {
    ownerName: 'Ilyesse El Qardaoui',
    ownerStatus: 'Entrepreneur individuel (micro-entreprise)',

    address: '5 Allée des Bretons',
    postalCode: '51100',
    city: 'Reims',
    country: 'France',

    siret: '97808135400018',
    siren: '978081354',
    // EI : pas de RCS société — immatriculation au RNE
    rcs: 'Non applicable (entrepreneur individuel — RNE)',
    // Micro-entreprise : franchise en base de TVA (à corriger si vous êtes assujetti)
    tvaIntracom: 'TVA non applicable, art. 293 B du CGI',
    apeNaf: '7022Z',

    hosting: {
      name: 'Vercel Inc.',
      address: '440 N Barranca Avenue #4133',
      city: 'Covina, CA 91723',
      country: 'États-Unis',
      website: 'https://vercel.com',
    },

    publicationDirector: 'Ilyesse El Qardaoui',
  },

  // ─── CONTACT ────────────────────────────────────────
  contact: {
    email: 'contact@eq-dev.fr',
    phone: '+33658389940',
    phoneDisplay: '06 58 38 99 40',
    location: 'Reims, France',
    remoteAvailable: true,
    responseTime: '24h',
  },

  // ─── RÉSEAUX SOCIAUX ─────────────────────────────────
  social: {
    github: 'https://github.com/Itachi-QRD',
    linkedin: 'https://linkedin.com/in/ilyesse-el-qardaoui',
    twitter: null as string | null,
    instagram: null as string | null,
  },

  // ─── RGPD / COOKIES ──────────────────────────────────
  rgpd: {
    lastUpdate: '09/09/2026',
    dpoEmail: 'contact@eq-dev.fr',
    cookies: {
      necessary: true,
      analytics: false,
      marketing: false,
    },
  },

  // ─── TÉMOIGNAGES ────────────────────────────────────
  reviews: [
    {
      author: 'Jamal Bendaoud',
      company: 'Rozafa',
      quote:
        'Je loue la qualité des services de ce développeur. Il m’a réalisé un site propre et très efficace : son référencement, son SEO et sa présentation sont au top. De nombreux clients ont loué ce site et m’ont contacté via le formulaire.',
    },
  ],

  // ─── SEO ─────────────────────────────────────────────
  seo: {
    defaultTitle: 'Création site internet & développeur web freelance | EQ DEV',
    titleTemplate: '%s | EQ DEV',
    defaultDescription:
      'développeur web indépendant à Reims : création site internet, création site web sur-mesure et e-commerce. SEO, performance, design. Devis gratuit, réponse sous 24 h.',
    // H1 sémantique de la page d'accueil (visible pour les moteurs, masqué
    // visuellement pour préserver l'animation du hero)
    homepageH1:
      'EQ DEV — développeur web freelance à Reims : création site internet, e-commerce et applications sur-mesure',
    keywords: [
      'EQ DEV',
      'développeur web freelance',
      'création site internet',
      'site vitrine',
      'e-commerce sur-mesure',
      'application web',
      'Next.js',
      'React',
      'développeur full-stack',
      'Reims',
    ],
    ogImage: '/og-image.png',
    locale: 'fr_FR',
  },
} as const

export type SiteConfig = typeof siteConfig

export function getActiveSocials() {
  return Object.entries(siteConfig.social)
    .filter(([, url]) => url && !String(url).startsWith('[À REMPLIR'))
    .map(([name, url]) => ({ name, url: url as string }))
}

export function getMailtoEmail(): string {
  const email = siteConfig.contact.email
  if (email.startsWith('[À REMPLIR')) return ''
  return email
}

export function isPlaceholder(value: string): boolean {
  return typeof value === 'string' && value.startsWith('[À REMPLIR')
}
