import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Chapitre } from "@/components/ui/chapitre";
import { Cloture } from "@/components/ui/cloture";
import { PageHeader } from "@/components/ui/page-header";
import { PoseAuDefilement } from "@/components/ui/pose";
import { nomService } from "@/components/ui/service-display";
import { Sommaire } from "@/components/ui/sommaire";
import { services } from "@/content/services";
import { breadcrumbNode, graph, itemListNode, webPageNode } from "@/lib/jsonld";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

const servicesTitle = "Nos services de bureautique | Buro Conseil Grenade";
const servicesDescription =
  "Impression, informatique, mobilier, fournitures et réparation : cinq familles de services, un seul interlocuteur à Grenade-sur-Garonne, depuis 1989.";

export const metadata: Metadata = buildMetadata({
  title: servicesTitle,
  description: servicesDescription,
  path: ROUTES.services,
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({
            path: ROUTES.services,
            name: servicesTitle,
            description: servicesDescription,
            type: "CollectionPage",
            hasBreadcrumb: true,
          }),
          itemListNode(
            ROUTES.services,
            "Services bureautiques Buro Conseil",
            services.map((service) => ({
              name: service.title,
              description: service.promise,
              url: ROUTES.service(service.slug),
            })),
          ),
          breadcrumbNode([
            { name: "Accueil", path: ROUTES.home },
            { name: "Services", path: ROUTES.services },
          ]),
        )}
      />

      <section className="bande-papier" data-ton="clair" aria-labelledby="services-page-titre">
        <PageHeader
          breadcrumbs={
            <Breadcrumbs
              items={[
                { label: "Accueil", href: ROUTES.home },
                { label: "Services" },
              ]}
            />
          }
          id="services-page-titre"
          title={
            <>
              Ce que nous faisons, <span className="accent">concrètement</span>.
            </>
          }
          intro="Photocopieurs, informatique, mobilier, fournitures et réparation à Grenade-sur-Garonne : cinq familles de services bureautiques, un seul interlocuteur depuis 1989. Nous vendons, installons, dépannons et orientons avec transparence."
          ligne={false}
        />
      </section>

      <Sommaire entrees={services.map((s) => ({ id: s.slug, nom: nomService(s) }))} />

      {services.map((service, i) => (
        <Chapitre key={service.slug} service={service} inverse={i % 2 === 1} />
      ))}

      <Cloture />
      <PoseAuDefilement />
    </>
  );
}
