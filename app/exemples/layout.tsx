import type { Metadata } from 'next'

/**
 * Les pages d'exemples sont des démonstrations techniques : elles ne doivent
 * pas concurrencer les pages commerciales dans les résultats de recherche.
 * `follow: true` conserve néanmoins le maillage interne vers le reste du site.
 */
export const metadata: Metadata = {
  title: 'Exemples interactifs',
  description:
    'Démonstrations interactives des compétences en développement web : calculateur, gestion de données, panier et tableaux de bord.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function ExemplesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
