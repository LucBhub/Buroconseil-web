import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/seo/json-ld";
import { Accordion } from "@/components/ui/accordion";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { faq } from "@/content/faq";
import { phoneHref, site } from "@/content/site";
import { breadcrumbNode, faqPageNode, graph, webPageNode } from "@/lib/jsonld";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

const faqTitle = "Questions fréquentes — Buro Conseil · Grenade";
const faqDescription =
  "Réparations, agréments, zone d'intervention, horaires, devis, occasion et consommables : les réponses de Buro Conseil à Grenade-sur-Garonne.";

export const metadata: Metadata = buildMetadata({
  title: faqTitle,
  description: faqDescription,
  path: ROUTES.faq,
});

export default function FaqPage() {
  const breadcrumbs = [
    { name: "Accueil", path: ROUTES.home },
    { name: "FAQ", path: ROUTES.faq },
  ];

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({
            path: ROUTES.faq,
            name: faqTitle,
            description: faqDescription,
            hasBreadcrumb: true,
          }),
          faqPageNode(faq),
          breadcrumbNode(breadcrumbs),
        )}
      />

      <section className="bande-papier" data-ton="clair" aria-labelledby="faq-titre">
        <PageHeader
          breadcrumbs={
            <Breadcrumbs
              items={[
                { label: "Accueil", href: ROUTES.home },
                { label: "FAQ" },
              ]}
            />
          }
          id="faq-titre"
          title="Les réponses courtes."
          intro="Réparation de photocopieurs et d'imprimantes, agréments, zone d'intervention autour de Grenade-sur-Garonne, devis, occasion et consommables : ce que l'on nous demande le plus souvent au comptoir."
          actions={
            <>
              <Button href={ROUTES.contact}>Nous écrire</Button>
              <a className="tel-plaque" href={phoneHref}>
                {site.phoneDisplay}
              </a>
              <section className="bande bande-calque" data-ton="clair" aria-labelledby="faq-liens-titre">
        <div className="enveloppe">
          <h2 id="faq-liens-titre">Approfondir selon votre besoin</h2>
          <div className="mt-s-6 flex flex-wrap gap-s-5">
            <Link className="lien" href={ROUTES.service("reparation")}>
              Réparation photocopieur et imprimante
            </Link>
            <Link className="lien" href={ROUTES.service("impression")}>
              Photocopieurs et multifonctions A3/A4
            </Link>
            <Link className="lien" href={ROUTES.service("fournitures")}>
              Toners, papier et consommables
            </Link>
            <Link className="lien" href={ROUTES.occasion}>
              Matériel d&apos;occasion révisé
            </Link>
            <Link className="lien" href={ROUTES.diagnostic}>
              Pré-diagnostic en ligne
            </Link>
            <Link className="lien" href={ROUTES.atelier}>
              L&apos;atelier et la zone d&apos;intervention
            </Link>
          </div>
        </div>
      </section>
    </>
          }
        />
      </section>

      <section className="bande bande-papier" data-ton="clair" aria-label="Questions et réponses">
        <div className="enveloppe">
          <div className="faq-liste">
            <Accordion items={faq} />
          </div>
        </div>
      </section>
      <section className="bande bande-calque" data-ton="clair" aria-labelledby="faq-liens-titre">
        <div className="enveloppe">
          <h2 id="faq-liens-titre">Approfondir selon votre besoin</h2>
          <div className="mt-s-6 flex flex-wrap gap-s-5">
            <Link className="lien" href={ROUTES.service("reparation")}>
              Réparation photocopieur et imprimante
            </Link>
            <Link className="lien" href={ROUTES.service("impression")}>
              Photocopieurs et multifonctions A3/A4
            </Link>
            <Link className="lien" href={ROUTES.service("fournitures")}>
              Toners, papier et consommables
            </Link>
            <Link className="lien" href={ROUTES.occasion}>
              Matériel d&apos;occasion révisé
            </Link>
            <Link className="lien" href={ROUTES.diagnostic}>
              Pré-diagnostic en ligne
            </Link>
            <Link className="lien" href={ROUTES.atelier}>
              L&apos;atelier et la zone d&apos;intervention
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
