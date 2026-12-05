import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { legalSections } from "@/content/legal";
import { phoneHref, site } from "@/content/site";
import { breadcrumbNode, graph, webPageNode } from "@/lib/jsonld";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

const legalTitle = "Mentions légales — Buro Conseil · Grenade";
const legalDescription =
  "Éditeur, hébergement, données personnelles et propriété intellectuelle du site de Buro Conseil, bureautique à Grenade-sur-Garonne.";

export const metadata: Metadata = buildMetadata({
  title: legalTitle,
  description: legalDescription,
  path: ROUTES.legal,
});

const IDENTIFIANTS = [
  ["SIREN", site.identifiers.siren],
  ["SIRET (siège)", site.identifiers.siret],
  ["RCS", site.identifiers.rcs],
  ["TVA intracommunautaire", site.identifiers.vat],
  [
    "Date de création",
    new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" }).format(
      new Date(site.foundingDate),
    ),
  ],
] as const;

export default function MentionsLegalesPage() {
  const breadcrumbs = [
    { name: "Accueil", path: ROUTES.home },
    { name: "Mentions légales", path: ROUTES.legal },
  ];

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({
            path: ROUTES.legal,
            name: legalTitle,
            description: legalDescription,
            hasBreadcrumb: true,
          }),
          breadcrumbNode(breadcrumbs),
        )}
      />

      <section className="legal bande-papier" data-ton="clair" aria-labelledby="legal-titre">
        <div className="enveloppe">
          <Breadcrumbs
            items={[
              { label: "Accueil", href: ROUTES.home },
              { label: "Mentions légales" },
            ]}
          />
          <div className="legal-colonne">
            <h1 id="legal-titre">Mentions légales</h1>

            <h2 id="editeur">Éditeur du site</h2>
            <p>
              {site.legalName}, SAS au capital de {site.identifiers.capital}
              <br />
              {site.address.street}, {site.address.postalCode} {site.address.city}
              <br />
              Téléphone : <a href={phoneHref}>{site.phoneDisplay}</a>
              <br />
              E-mail : <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <dl className="identifiants">
              {IDENTIFIANTS.map(([terme, valeur]) => (
                <div key={terme}>
                  <dt>{terme}</dt>
                  <dd>{valeur}</dd>
                </div>
              ))}
            </dl>

            <h2>Directeur de la publication</h2>
            <p>{site.identifiers.director}</p>

            {legalSections
              .filter((section) => section.id !== "editeur")
              .map((section) => (
                <article key={section.id} id={section.id}>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </article>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
