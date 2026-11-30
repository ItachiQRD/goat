import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services - Développement web sur-mesure',
  alternates: { canonical: '/services' },
  description:
    'Création site internet et développement web sur-mesure : sites vitrines, e-commerce, applications métier, design UX/UI et référencement SEO. Devis gratuit.',
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children
}
