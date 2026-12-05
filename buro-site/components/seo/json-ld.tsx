type JsonLdProps = {
  readonly data: unknown;
};

/**
 * Injecte un graphe JSON-LD.
 * `<` est échappé pour empêcher toute fermeture prématurée de la balise.
 */
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
