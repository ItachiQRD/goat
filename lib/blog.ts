/**
 * Contenus du blog — stockés localement, sans CMS externe.
 * Chaque article est une page statique avec ses propres métadonnées et
 * données structurées BlogPosting.
 */

export type BlogSection = {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export type FaqItem = {
  question: string
  answer: string
}

export type BlogPost = {
  slug: string
  title: string
  description: string
  category: string
  date: string
  tags: string[]
  sections: BlogSection[]
  faq?: FaqItem[]
  related: { href: string; label: string }[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'cout-creation-site-web-2026',
    title: "Combien coûte la création d'un site web en 2026 ?",
    description:
      'Fourchettes de prix réelles pour un site vitrine, une boutique en ligne ou une application web, et les critères qui font varier le budget.',
    category: 'Tarification',
    date: '2026-10-15',
    tags: ['Tarifs', 'Site vitrine', 'E-commerce', 'Budget'],
    sections: [
      {
        heading: 'Les fourchettes à retenir',
        paragraphs: [
          "Le prix d'un site web dépend d'abord de son objectif. Un site vitrine destiné à présenter une activité et à générer des contacts se situe le plus souvent entre 1 500 € et 4 000 € chez un freelance. Cette fourchette couvre généralement la conception, l'intégration responsive, l'optimisation SEO de base et la mise en ligne.",
          "Une boutique en ligne demande davantage de travail : catalogue, panier, paiement sécurisé, gestion des stocks et emails transactionnels. Comptez le plus souvent de 4 000 € à 15 000 € selon le nombre de références et les intégrations nécessaires.",
          "Une application web sur-mesure — espace client, tableau de bord, automatisation interne — démarre rarement en dessous de 8 000 € et peut atteindre plusieurs dizaines de milliers d'euros selon la complexité des workflows.",
        ],
        bullets: [
          'Site vitrine : 1 500 € – 4 000 €',
          'E-commerce : 4 000 € – 15 000 €',
          'Application web sur-mesure : à partir de 8 000 €',
        ],
      },
      {
        heading: 'Les critères qui font vraiment varier le prix',
        paragraphs: [
          "Deux sites qui se ressemblent à l'écran peuvent demander un travail très différent. Ce qui pèse sur le devis, ce sont les fonctionnalités invisibles : la structure des contenus, les intégrations, la qualité des animations et le niveau d'optimisation demandé.",
        ],
        bullets: [
          'Nombre de pages et de langues',
          'Design sur-mesure ou adaptation d’un modèle existant',
          'Fonctionnalités spécifiques : paiement, espace client, API, réservation',
          'Qualité des contenus et des visuels fournis',
          'Objectifs de performance et de référencement',
          'Délais de livraison et niveau d’accompagnement',
        ],
      },
      {
        heading: 'Au temps passé, au forfait ou à l’abonnement ?',
        paragraphs: [
          "La facturation au temps passé convient aux missions évolutives ou mal définies : vous payez le temps réellement consacré, avec un suivi transparent. Le forfait projet est plus rassurant car le prix est fixé à l'avance, à condition que le périmètre soit clair. L'abonnement mensuel, enfin, transforme le site en un service continu : évolutions, maintenance et suivi SEO inclus.",
          "Pour un premier site, le forfait reste le plus fréquent. Pour un outil métier qui doit vivre et évoluer, l'abonnement est souvent plus pertinent à moyen terme.",
        ],
      },
      {
        heading: 'Comment estimer votre budget sereinement',
        paragraphs: [
          "Avant de demander un devis, listez le résultat attendu plutôt que la liste technique : combien de pages, quels contenus, quelle action le visiteur doit-il accomplir, et quels outils doivent être connectés. Cette clarification suffit souvent à réduire le budget de 20 à 30 % en supprimant des fonctionnalités inutiles.",
          "Le simulateur de devis permet d'obtenir une première fourchette en quelques minutes. Il ne remplace pas un échange, mais il évite de se lancer sans repère.",
        ],
      },
    ],
    faq: [
      {
        question: 'Un devis est-il vraiment gratuit ?',
        answer:
          "Oui. La première estimation et l'échange de cadrage sont gratuits et sans engagement. Le devis détaillé est ensuite envoyé par écrit avec le périmètre, le calendrier et le prix.",
      },
      {
        question: 'Combien de temps faut-il pour livrer un site vitrine ?',
        answer:
          "En général entre 4 et 8 semaines, selon le nombre de pages et la rapidité avec laquelle les contenus et les validations sont fournis.",
      },
      {
        question: 'Le prix inclut-il l’hébergement et le nom de domaine ?',
        answer:
          "Non, ces frais sont annuels et facturés séparément par l'hébergeur et le registrar. Ils sont toutefois annoncés à l'avance pour éviter toute surprise.",
      },
      {
        question: 'Puis-je faire évoluer le site après la livraison ?',
        answer:
          "Oui. Le code est livré et reste modifiable. Un accompagnement mensuel peut également être mis en place pour les évolutions, la maintenance et le suivi SEO.",
      },
    ],
    related: [
      { href: '/devis', label: 'Simuler un devis' },
      { href: '/tarification', label: 'Voir les formules' },
      { href: '/services', label: 'Détail des services' },
    ],
  },
  {
    slug: 'site-vitrine-ou-ecommerce',
    title: 'Site vitrine ou e-commerce : quel format choisir ?',
    description:
      'Vendre en ligne ou simplement être trouvé ? Un comparatif concret pour choisir entre site vitrine et boutique en ligne.',
    category: 'Stratégie',
    date: '2026-09-28',
    tags: ['Site vitrine', 'E-commerce', 'Stratégie'],
    sections: [
      {
        heading: 'Le site vitrine : quand il suffit',
        paragraphs: [
          "Un site vitrine a un objectif simple : faire comprendre ce que vous faites, prouver votre sérieux et faciliter le contact. Il est pertinent lorsque la vente se termine hors ligne — devis, rendez-vous, appel téléphonique — ou lorsque vos produits ne sont pas standardisés.",
          "C'est notamment le cas des artisans, des prestataires de services, des consultants et des entreprises qui travaillent sur projet. Dans ce contexte, ajouter un panier ne ferait qu'ajouter de la complexité sans générer de commandes.",
        ],
      },
      {
        heading: 'L’e-commerce : quand il devient utile',
        paragraphs: [
          "La boutique en ligne prend tout son sens lorsque le client peut choisir et payer sans échange préalable : catalogue de produits, prix affiché, stock connu, livraison automatisée. Elle suppose en revanche une rigueur permanente sur les fiches produits, les photos, les prix et les délais.",
          "Le vrai coût d'une boutique ne se situe pas seulement dans sa création, mais dans son exploitation : mises à jour, paiements, retours, emails et suivi des commandes.",
        ],
      },
      {
        heading: 'Et si vous combiniez les deux ?',
        paragraphs: [
          "La frontière n'est pas toujours binaire. Il est courant de construire un site vitrine avec un espace de demande de devis, puis d'ajouter une boutique limitée à quelques produits ou prestations standardisées. Cette approche permet de vérifier la demande avant d'investir dans une infrastructure complète.",
          "L'essentiel est de garder une architecture évolutive dès le départ, pour ne pas avoir à reconstruire le site quelques mois plus tard.",
        ],
      },
      {
        heading: 'La question à poser avant de choisir',
        paragraphs: [
          "Demandez-vous simplement : « Est-ce que mon client peut décider seul, sans que je lui réponde ? » Si la réponse est oui, l'e-commerce est pertinent. Si la réponse est non, un site vitrine bien construit et bien référencé sera plus efficace et moins coûteux.",
        ],
      },
    ],
    faq: [
      {
        question: 'Puis-je commencer par une vitrine puis ajouter une boutique ?',
        answer:
          "Oui, à condition de prévoir l'architecture dès la conception. C'est précisément ce type d'évolution qui est simple avec une base Next.js bien structurée.",
      },
      {
        question: 'Un site vitrine peut-il générer des ventes ?',
        answer:
          "Oui, indirectement : il capte des prospects qualifiés via le référencement et les transforme ensuite par téléphone ou par devis. C'est souvent le canal le plus rentable pour les prestations sur-mesure.",
      },
    ],
    related: [
      { href: '/services#vitrine', label: 'Sites vitrines' },
      { href: '/services#ecommerce', label: 'E-commerce' },
      { href: '/devis', label: 'Estimer mon projet' },
    ],
  },
  {
    slug: 'nextjs-ou-wordpress-2026',
    title: 'Next.js ou WordPress : quel choix pour votre site en 2026 ?',
    description:
      'Performance, liberté de design, maintenance et référencement : un comparatif sans jargon pour choisir la bonne stack.',
    category: 'Développement',
    date: '2026-09-05',
    tags: ['Next.js', 'WordPress', 'Performance', 'SEO'],
    sections: [
      {
        heading: 'WordPress : la simplicité avant tout',
        paragraphs: [
          "WordPress reste la solution la plus répandue, et pour de bonnes raisons : interface d'administration connue, immense catalogue de thèmes et d'extensions, mise à jour du contenu sans développeur. Pour un blog éditorial ou un site simple administré par plusieurs personnes, c'est souvent le choix le plus pragmatique.",
          "Le revers apparaît avec la croissance : empilement d'extensions, surcharge du code, dépendance aux mises à jour de tiers et performances qui se dégradent. Chaque plugin supplémentaire ajoute du poids et une surface de maintenance.",
        ],
      },
      {
        heading: 'Next.js : la performance et la liberté',
        paragraphs: [
          "Next.js est un framework React qui génère des pages rapides, rendues côté serveur ou pré-générées à la construction. Le résultat est un site léger, immédiatement lisible par les moteurs de recherche et particulièrement fluide sur mobile.",
          "La contrepartie est qu'il faut un développeur pour certaines évolutions : il n'existe pas d'interface d'administration universelle. En échange, le site n'est pas limité par un thème et peut intégrer n'importe quel outil métier.",
        ],
      },
      {
        heading: 'Les critères de décision',
        paragraphs: [
          "Le bon choix dépend moins de la technologie que de votre organisation. Si plusieurs personnes doivent publier quotidiennement sans passer par un développeur, un CMS avec interface est un avantage décisif. Si votre priorité est la vitesse, un design distinctive et une intégration métier, un framework comme Next.js prend le dessus.",
        ],
        bullets: [
          'Publication fréquente par plusieurs auteurs → WordPress ou CMS headless',
          'Performance mobile et Core Web Vitals exigeants → Next.js',
          'Design très spécifique ou animations complexes → Next.js',
          'Intégration avec un outil interne ou une API → Next.js',
          'Budget serré et délai très court → thème WordPress bien choisi',
        ],
      },
      {
        heading: 'Ce que cela change pour le référencement',
        paragraphs: [
          "Google privilégie les pages rapides, stables et lisibles. Un site dont le contenu est généré uniquement côté navigateur, ou dont le chargement dépasse plusieurs secondes, part avec un désavantage. La génération statique et le rendu serveur de Next.js répondent directement à ces exigences.",
          "Dans les deux cas, le facteur déterminant reste la qualité du contenu et la structure du site : une stack performante ne compense pas des pages sans intérêt.",
        ],
      },
    ],
    faq: [
      {
        question: 'Next.js est-il compatible avec un hébergeur classique ?',
        answer:
          "Il nécessite un hébergement capable d'exécuter Node.js ou de servir des pages pré-générées (Vercel, Netlify, serveur Node). Les hébergements mutualisés PHP ne sont pas adaptés.",
      },
      {
        question: 'Puis-je avoir un CMS avec Next.js ?',
        answer:
          "Oui, via un CMS headless : l'interface de rédaction reste simple tandis que le site conserve ses performances. C'est souvent le meilleur compromis.",
      },
    ],
    related: [
      { href: '/services#webapp', label: 'Applications web' },
      { href: '/services#seo', label: 'SEO & Performance' },
      { href: '/portfolio', label: 'Voir les réalisations' },
    ],
  },
  {
    slug: 'erreurs-seo-site-web',
    title: "7 erreurs SEO qui empêchent votre site d'être trouvé",
    description:
      'Un audit express des erreurs les plus fréquentes : canonicals, contenu rendu côté client, données structurées et Core Web Vitals.',
    category: 'SEO',
    date: '2026-08-18',
    tags: ['SEO', 'Performance', 'Audit'],
    sections: [
      {
        heading: 'Les bases techniques souvent négligées',
        paragraphs: [
          "Un site peut être parfaitement conçu et pourtant rester invisible à cause de détails techniques. Ces erreurs sont simples à corriger une fois identifiées, mais elles passent souvent inaperçues car elles n'ont aucun impact visuel.",
        ],
        bullets: [
          'Aucune URL canonique : le même contenu est indexé sous plusieurs adresses',
          'Sitemap XML absent ou obsolète',
          'Une directive noindex oubliée sur une page importante',
          'Contenu principal injecté uniquement par JavaScript, absent du HTML serveur',
          'URLs du sitemap et des métadonnées qui pointent vers un domaine de test',
        ],
      },
      {
        heading: 'Le contenu et la sémantique',
        paragraphs: [
          "Un titre unique de trois mots, aucun intertitre structurant et quelques lignes de texte ne donnent à Google que très peu d'informations sur votre activité. Les données structurées (Schema.org) constituent un autre signal précieux : elles décrivent l'entreprise, ses coordonnées et ses prestations de manière lisible pour les moteurs.",
          "Enfin, publier régulièrement du contenu utile reste le levier le plus durable. Un blog bien construit crée des centaines de points d'entrée possibles vers vos pages commerciales.",
        ],
      },
      {
        heading: 'Performance et expérience utilisateur',
        paragraphs: [
          "Les Core Web Vitals mesurent la vitesse de chargement, la stabilité visuelle et la réactivité. Une animation d'introduction de plusieurs secondes, une vidéo lourde ou des images non optimisées dégradent le LCP et repoussent le classement.",
          "La bonne approche consiste à rendre le contenu essentiel immédiatement, puis à charger les effets visuels en arrière-plan, sans jamais bloquer la lecture.",
        ],
      },
      {
        heading: 'Comment vérifier en 30 minutes',
        paragraphs: [
          "Commencez par afficher le code source de votre page d'accueil : le titre, la description, le H1 et le lien canonical doivent y être présents sans exécuter JavaScript. Vérifiez ensuite que /robots.txt et /sitemap.xml répondent et pointent vers le bon domaine. Enfin, passez la page dans un outil de mesure de performance sur mobile.",
          "Ces trois contrôles détectent la majorité des problèmes bloquants avant même de parler de stratégie de mots-clés.",
        ],
      },
    ],
    faq: [
      {
        question: 'Combien de temps avant de voir les effets d’une optimisation SEO ?',
        answer:
          "Les corrections techniques sont souvent prises en compte en quelques jours à quelques semaines. La production de contenu, elle, porte ses fruits sur plusieurs mois.",
      },
      {
        question: 'Faut-il absolument un blog pour être bien référencé ?',
        answer:
          "Ce n'est pas obligatoire, mais c'est le moyen le plus efficace de couvrir les questions que vos prospects posent réellement et de créer des points d'entrée supplémentaires.",
      },
    ],
    related: [
      { href: '/services#seo', label: 'Optimisation SEO' },
      { href: '/contact', label: 'Demander un audit' },
      { href: '/blog', label: 'Tous les articles' },
    ],
  },
  {
    slug: 'site-vitrine-professionnel',
    title: 'Site vitrine professionnel : ce qu’il faut prévoir avant de se lancer',
    description:
      'Pages essentielles, contenus, délais et budget : le guide concret d’un développeur web freelance à Reims pour réussir votre création site internet.',
    category: 'Site vitrine',
    date: '2026-11-10',
    tags: ['site vitrine professionnel', 'création site internet', 'développeur web'],
    sections: [
      {
        heading: 'Les pages qui comptent vraiment',
        paragraphs: [
          "Un site vitrine professionnel n'a pas besoin de dizaines de pages. Il lui faut quelques pages claires, rapides et convaincantes : accueil, présentation de l'activité, détail des prestations, réalisations et contact.",
          "Chaque page doit répondre à une question précise du visiteur : que faites-vous, pour qui, avec quels résultats, et comment vous joindre. C'est cette clarté — plus que le nombre de pages — qui génère des demandes de devis.",
        ],
        bullets: [
          'Accueil : une promesse claire et un appel à l’action visible',
          'Services : une page par prestation principale, avec ses bénéfices',
          'Réalisations : des études de courtes, avec contexte et résultat',
          'Contact : formulaire simple, téléphone et email',
        ],
      },
      {
        heading: 'Les contenus à préparer en amont',
        paragraphs: [
          "Le retard le plus fréquent dans une création site internet vient des contenus : textes non écrits, photos manquantes, coordonnées à confirmer. Préparer ces éléments avant le début du projet réduit sensiblement le délai de livraison.",
          "Un développeur web peut vous aider à structurer ces contenus, mais la substance doit venir de vous : c'est votre expertise qui fait la différence, pas le design.",
        ],
      },
      {
        heading: 'Budget et délai : les ordres de grandeur',
        paragraphs: [
          "Pour un site vitrine professionnel de 5 à 8 pages, comptez en général entre 1 500 € et 4 000 € et un délai de 4 à 8 semaines. Le prix varie surtout avec le niveau de personnalisation du design, le nombre de langues et les intégrations (formulaire, automate, rendez-vous).",
          "Prévoir une petite enveloppe annuelle pour le domaine, l'hébergement et la maintenance évite les mauvaises surprises après la mise en ligne.",
        ],
      },
      {
        heading: 'Ne pas négliger le référencement dès la conception',
        paragraphs: [
          "Un site rapide, avec des titres et descriptions bien écrits et des données structurées, part avec un avantage décisif sur Google. Le référencement naturel SEO ne s'ajoute pas à la fin : il se prépare dès la structure du site et le choix des mots-clés.",
        ],
      },
    ],
    faq: [
      {
        question: 'Combien de pages pour un site vitrine professionnel ?',
        answer:
          "Cinq à huit pages suffisent le plus souvent. Mieux vaut quelques pages utiles et bien écrites qu'un site fourni mais peu lisible.",
      },
      {
        question: 'Un développeur web freelance peut-il aussi écrire les textes ?',
        answer:
          "Oui, pour la structure et la reformulation. Les informations métier restent les vôtres : ce sont elles qui rendent le site crédible.",
      },
    ],
    related: [
      { href: '/services#vitrine', label: 'Sites vitrines' },
      { href: '/devis', label: 'Simuler un devis' },
      { href: '/blog/cout-creation-site-web-2026', label: 'Combien coûte un site ?' },
    ],
  },
  {
    slug: 'creation-site-ecommerce',
    title: 'Création site e-commerce : les étapes clés d’une boutique en ligne',
    description:
      'De la conception de boutique en ligne au paiement sécurisé : les étapes d’un projet e-commerce, les pièges à éviter et le budget à prévoir.',
    category: 'E-commerce',
    date: '2026-11-20',
    tags: ['création site e-commerce', 'creation boutique en ligne', 'conception de boutique en ligne'],
    sections: [
      {
        heading: 'Cadrer avant de concevoir',
        paragraphs: [
          "Une création site e-commerce commence par une question simple : allez-vous vendre des produits standardisés avec un prix affiché, ou des prestations qui nécessitent un échange ? Dans le second cas, une boutique complète n'est pas forcément le bon outil.",
          "Une fois le modèle clarifié, il faut lister les contraintes : nombre de références, variantes, gestion des stocks, moyens de paiement, livraison et règlement fiscal.",
        ],
        bullets: [
          'Catalogue : nombre de produits, variantes, photos et fiches à rédiger',
          'Paiement : carte, PayPal, Apple Pay, échéancier éventuel',
          'Logistique : livraison, retours, suivi de commande',
          'Administration : qui met à jour les produits et les prix ?',
        ],
      },
      {
        heading: 'La conception de boutique en ligne, étape par étape',
        paragraphs: [
          "La conception de boutique en ligne suit le même logique qu'un site vitrine, avec une couche transactionnelle en plus : pages produit, panier, tunnel de commande, comptes clients et emails automatiques.",
          "Le tunnel de commande mérite une attention particulière. Chaque étape supplémentaire augmente le risque d'abandon : un parcours court, clair et rassurant est plus rentable qu'une interface chargée de fonctionnalités.",
        ],
      },
      {
        heading: 'Les postes qui font varier le budget',
        paragraphs: [
          "Une creation boutique en ligne se situe le plus souvent entre 4 000 € et 15 000 €. Les principaux leviers sont le nombre de produits, les intégrations (ERP, CRM, transporteurs), la qualité du design et le niveau d'automatisation.",
          "L'entretien est un poste à part : fiches produits, prix, stock et suivi des commandes demandent du temps chaque semaine. Il faut le prévoir dès le départ.",
        ],
      },
      {
        heading: 'Mesurer et améliorer après la mise en ligne',
        paragraphs: [
          "Une boutique n'est jamais terminée. Suivre le taux de conversion, les pages quittées et les produits les plus consultés permet d'améliorer progressivement les résultats sans refaire le site.",
          "Le référencement naturel joue ici aussi un rôle clé : des fiches produit bien rédigées et des URLs propres attirent des visiteurs qualifiés sans coût publicitaire.",
        ],
      },
    ],
    faq: [
      {
        question: 'Quel est le délai pour lancer une boutique en ligne ?',
        answer:
          "En général entre 8 et 16 semaines, selon le nombre de produits et les intégrations nécessaires. La préparation des fiches produits est souvent l'étape la plus longue.",
      },
      {
        question: 'Puis-je commencer avec peu de produits ?',
        answer:
          "Oui. Lancer une boutique avec une petite sélection permet de valider le parcours d'achat, puis d'enrichir le catalogue progressivement.",
      },
    ],
    related: [
      { href: '/services#ecommerce', label: 'E-commerce sur-mesure' },
      { href: '/devis', label: 'Estimer ma boutique' },
      { href: '/blog/site-vitrine-ou-ecommerce', label: 'Vitrine ou e-commerce ?' },
    ],
  },
]

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function readingMinutes(post: BlogPost): number {
  const text = post.sections
    .flatMap((section) => [
      ...section.paragraphs,
      ...(section.bullets ?? []),
      ...(post.faq?.flatMap((item) => [item.question, item.answer]) ?? []),
    ])
    .join(' ')
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 220))
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}
