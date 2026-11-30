/**
 * Injecte un bloc JSON-LD dans la page.
 * Les chevrons sont échappés pour empêcher l'injection de balises HTML.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}
