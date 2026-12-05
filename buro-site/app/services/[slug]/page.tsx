import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Chapitre } from "@/components/ui/chapitre";
import { Cloture } from "@/components/ui/cloture";
import { PageHeader } from "@/components/ui/page-header";
import { PoseAuDefilement } from "@/components/ui/pose";
import { nomService } from "@/components/ui/service-display";
import { ServiceApprofondir } from "@/components/ui/service-approfondir";
import { serviceDetails } from "@/content/service-details";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";
import { breadcrumbNode, faqPageNode, graph, serviceNode, webPageNode } from "@/lib/jsonld";
import { ROUTES, SERVICE_SLUGS } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

type ServicePageProps = {
  readonly params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return buildMetadata({
      title: "Service introuvable — Buro Conseil · Grenade",
      description:
        "Ce service n'existe pas ou a été déplacé. Retrouvez les cinq métiers de Buro Conseil à Grenade-sur-Garonne.",
      path: `${ROUTES.services}${slug}/`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: ROUTES.service(service.slug),
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Accueil", path: ROUTES.home },
    { name: "Services", path: ROUTES.services },
    { name: service.title, path: ROUTES.service(service.slug) },
  ];

  const detail = serviceDetails[service.slug];

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({
            path: ROUTES.service(service.slug),
            name: service.seo.title,
            description: service.seo.description,
            hasBreadcrumb: true,
            mainEntityId: `${site.url}${ROUTES.service(service.slug)}#service`,
          }),
          serviceNode(service),
          faqPageNode(detail.faq, ROUTES.service(service.slug)),
          breadcrumbNode(breadcrumbs),
        )}
      />

      <section className="bande-papier ouverture-service" data-ton="clair" aria-labelledby="service-titre">
        <PageHeader
          id="service-titre"
          title={nomService(service)}
          intro={service.promise}
          breadcrumbs={
            <Breadcrumbs
              items={[
                { label: "Accueil", href: ROUTES.home },
                { label: "Services", href: ROUTES.services },
                { label: nomService(service) },
              ]}
            />
          }
        />
      </section>

      <Chapitre service={service} seul />

      <ServiceApprofondir service={service} />

      <section className="bande bande-calque" data-ton="clair" aria-labelledby="autres-titre">
        <div className="enveloppe">
          <h2 id="autres-titre">Les autres métiers</h2>
          <ul className="autres">
            {services
              .filter((item) => item.slug !== service.slug)
              .map((item) => (
                <li key={item.slug} data-metier={item.slug}>
                  <Link href={ROUTES.service(item.slug)}>
                    <strong>{nomService(item)}</strong>
                    <span>{item.promise}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <Cloture />
      <PoseAuDefilement />
    </>
  );
}
