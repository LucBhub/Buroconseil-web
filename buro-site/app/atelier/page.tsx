import type { Metadata } from "next";
import Link from "next/link";

import { Counter } from "@/components/home/counter";
import { SiteMap } from "@/components/layout/site-map";
import { JsonLd } from "@/components/seo/json-ld";
import { Battement } from "@/components/ui/battement";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Etapes } from "@/components/ui/etapes";
import { partners } from "@/content/partners";
import { site } from "@/content/site";
import { BUSINESS_ID, breadcrumbNode, graph, webPageNode } from "@/lib/jsonld";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

const atelierTitle = "L'atelier Buro Conseil, à Grenade depuis 1989";
const atelierDescription =
  "Depuis 1989, l'atelier Buro Conseil répare photocopieurs, imprimantes et ordinateurs à Grenade-sur-Garonne. Engagements et zone d'intervention.";

export const metadata: Metadata = buildMetadata({
  title: atelierTitle,
  description: atelierDescription,
  path: ROUTES.atelier,
});

/* Textes : CONTENT.md, « Page L'atelier ». */
const ENGAGEMENTS = [
  {
    title: "La réparation avant le remplacement.",
    text: "Une machine entretenue dure plus longtemps. Nous chiffrons avant d'agir.",
  },
  {
    title: "Le conseil avant la vente.",
    text: "Le bon format, le bon volume, le bon coût à la page. Pas la machine la plus chère du catalogue.",
  },
  {
    title: "La proximité.",
    text: "Un comptoir à Grenade, des interventions sur Grenade, le nord toulousain et le Tarn-et-Garonne.",
  },
  {
    title: "La transparence.",
    text: "Si une réparation n'est pas rentable, nous le disons. Si nous ne savons pas faire, nous orientons.",
  },
];

const ETAPES = [
  { title: "Vous nous appelez", text: "Vous décrivez le besoin ou la panne." },
  { title: "Nous vérifions", text: "Modèle, pièces, coût, délai." },
  { title: "Nous intervenons", text: "Atelier ou sur site." },
  { title: "Nous suivons", text: "Consommables, entretien, prochaine échéance." },
];

export default function AtelierPage() {
  const breadcrumbs = [
    { name: "Accueil", path: ROUTES.home },
    { name: "L'atelier", path: ROUTES.atelier },
  ];

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({
            path: ROUTES.atelier,
            name: atelierTitle,
            description: atelierDescription,
            type: "AboutPage",
            hasBreadcrumb: true,
            mainEntityId: BUSINESS_ID,
          }),
          breadcrumbNode(breadcrumbs),
        )}
      />

      <section className="atelier-ouverture" data-ton="sombre" aria-labelledby="atelier-page-titre">
        <div className="enveloppe">
          <Breadcrumbs
            items={[
              { label: "Accueil", href: ROUTES.home },
              { label: "L'atelier" },
            ]}
          />
          <h1 id="atelier-page-titre">
            Un atelier, un comptoir, une <span className="accent">mémoire</span> de machines.
          </h1>
        </div>
        <Battement k={1.55} position="62%" />
        <div className="enveloppe">
          <p className="chapeau-texte">
            Buro Conseil existe depuis {site.foundingYear} à Grenade-sur-Garonne.
            Nous avons réparé, installé et suivi des générations de
            photocopieurs, d&apos;imprimantes et d&apos;ordinateurs. Cette
            continuité est notre meilleur argument : nous connaissons le
            matériel, les pièces et les habitudes de nos clients.
          </p>
        </div>
      </section>

      <Counter />

      <section className="bande bande-papier" data-ton="clair" aria-labelledby="engagements-titre">
        <div className="enveloppe">
          <div className="entete">
            <h2 id="engagements-titre">Ce que nous défendons</h2>
            <p className="chapeau-texte">
              L&apos;entreprise est dirigée par {site.identifiers.director} depuis
              2009. Une petite équipe, volontairement proche du terrain : on prend
              le téléphone, on ouvre la machine, on commande la pièce, on rappelle
              le client.
            </p>
          </div>
          <ul className="engagements">
            {ENGAGEMENTS.map((engagement) => (
              <li key={engagement.title}>
                <h3>{engagement.title}</h3>
                <p>{engagement.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bande bande-halle" data-ton="sombre" aria-labelledby="methode-titre">
        <div className="enveloppe">
          <h2 id="methode-titre">Comment nous travaillons</h2>
          <Etapes etapes={ETAPES} />
        </div>
      </section>

      <section className="bande bande-calque" data-ton="clair" aria-labelledby="zone-titre">
        <div className="enveloppe zone-grille">
          <div>
            <h2 id="zone-titre">Zone d&apos;intervention</h2>
            <p className="zone-texte">
              Grenade-sur-Garonne et les communes voisines, le nord toulousain,
              Montauban et le Tarn-et-Garonne.
            </p>
            <div className="flex flex-wrap gap-s-5">
              <Link className="lien" href={ROUTES.contact}>
                Vérifier une intervention
              </Link>
              <Link className="lien" href={ROUTES.service("reparation")}>
                Réparation et maintenance à Grenade
              </Link>
            </div>
          </div>
          <SiteMap />
        </div>
      </section>

      <section className="bande bande-papier" data-ton="clair" aria-labelledby="partenaires-titre">
        <div className="enveloppe">
          <h2 id="partenaires-titre">Des marques que nous connaissons.</h2>
          <ul className="partenaires-noms">
            {partners.map((partner) => (
              <li key={partner.name}>
                <strong>{partner.name}</strong>
                {partner.role}
              </li>
            ))}
            <li>
              <strong>Autres marques</strong>
              Interventions sur les principales marques du marché
            </li>
          </ul>
          <div className="mt-s-6 flex flex-wrap gap-s-5">
            <Link className="lien" href={ROUTES.service("impression")}>
              Photocopieurs Nashuatec et Olivetti
            </Link>
            <Link className="lien" href={ROUTES.occasion}>
              Matériel d&apos;occasion révisé à l&apos;atelier
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
