import type { FaqItem } from "@/content/faq";
import { services, type Service } from "@/content/services";
import { site } from "@/content/site";
import { ROUTES } from "@/lib/routes";

export const BUSINESS_ID = `${site.url}/#business`;
export const WEBSITE_ID = `${site.url}/#website`;

export type JsonLdNode = Record<string, unknown>;

export type JsonLdGraph = {
  readonly "@context": "https://schema.org";
  readonly "@graph": readonly JsonLdNode[];
};

const AREA_TYPES: Record<string, "City" | "AdministrativeArea" | "Place"> = {
  "Grenade-sur-Garonne": "City",
  Montauban: "City",
  "Haute-Garonne": "AdministrativeArea",
  "Tarn-et-Garonne": "AdministrativeArea",
  "Nord toulousain": "Place",
};

const areaServedNodes = site.areaServed.map((name) => ({
  "@type": AREA_TYPES[name] ?? "AdministrativeArea",
  name,
}));

export function graph(...nodes: readonly JsonLdNode[]): JsonLdGraph {
  return { "@context": "https://schema.org", "@graph": nodes };
}

export function localBusinessNode(): JsonLdNode {
  return {
    "@type": ["LocalBusiness", "OfficeEquipmentStore"],
    "@id": BUSINESS_ID,
    name: `${site.name} · ${site.qualifier}`,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    foundingDate: site.foundingDate,
    vatID: site.identifiers.vat,
    taxID: site.identifiers.siren.replace(/\s+/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    areaServed: areaServedNodes,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phone,
      email: site.email,
      contactType: "customer service",
      availableLanguage: "French",
      areaServed: areaServedNodes,
    },
    openingHoursSpecification: site.openingHours.map((hours) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: hours.days.map((day) => `https://schema.org/${day}`),
      opens: hours.opens,
      closes: hours.closes,
    })),
    knowsAbout: [
      "Photocopieurs",
      "Multifonctions",
      "Imprimantes",
      "Informatique professionnelle",
      "Mobilier de bureau",
      "Fournitures de bureau",
      "Réparation de photocopieurs et imprimantes",
    ],
    brand: [
      { "@type": "Brand", name: "Nashuatec" },
      { "@type": "Brand", name: "Olivetti" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services bureautiques Buro Conseil",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${site.url}${ROUTES.service(service.slug)}#service`,
          name: service.title,
          url: `${site.url}${ROUTES.service(service.slug)}`,
        },
      })),
    },
    image: `${site.url}/og/og-default.png`,
    logo: `${site.url}/logo/logo-horizontal.svg`,
    priceRange: "€€",
  };
}

export function websiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    name: `${site.name} · ${site.qualifier}`,
    description: site.description,
    inLanguage: "fr-FR",
    publisher: { "@id": BUSINESS_ID },
  };
}

export type WebPageInput = {
  readonly path: string;
  readonly name: string;
  readonly description: string;
  readonly type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  readonly hasBreadcrumb?: boolean;
  readonly mainEntityId?: string;
};

export function webPageNode({
  path,
  name,
  description,
  type = "WebPage",
  hasBreadcrumb = false,
  mainEntityId,
}: WebPageInput): JsonLdNode {
  const url = `${site.url}${path}`;
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "fr-FR",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${site.url}/og/og-default.png`,
    },
    ...(hasBreadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    ...(mainEntityId ? { mainEntity: { "@id": mainEntityId } } : {}),
  };
}

export function serviceNode(service: Service): JsonLdNode {
  const url = `${site.url}${ROUTES.service(service.slug)}`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.summary,
    url,
    provider: { "@id": BUSINESS_ID },
    areaServed: areaServedNodes,
    audience: {
      "@type": "Audience",
      audienceType: service.forWho,
    },
    ...(service.brands?.length
      ? {
          brand: service.brands.map((name) => ({ "@type": "Brand", name })),
        }
      : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.offerings.map((offering) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: offering,
        },
      })),
    },
  };
}

export type ItemListEntry = {
  readonly name: string;
  readonly description?: string;
  readonly url?: string;
};

export function itemListNode(
  path: string,
  name: string,
  items: readonly ItemListEntry[],
): JsonLdNode {
  return {
    "@type": "ItemList",
    "@id": `${site.url}${path}#list`,
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.description ? { description: item.description } : {}),
      ...(item.url ? { url: `${site.url}${item.url}` } : {}),
    })),
  };
}

export function faqPageNode(
  items: readonly FaqItem[],
  path: string = ROUTES.faq,
): JsonLdNode {
  return {
    "@type": "FAQPage",
    "@id": `${site.url}${path}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export type BreadcrumbEntry = {
  readonly name: string;
  readonly path: string;
};

export function breadcrumbNode(
  items: readonly BreadcrumbEntry[],
  path: string | undefined = items.at(-1)?.path,
): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    ...(path ? { "@id": `${site.url}${path}#breadcrumb` } : {}),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}
