/**
 * Source unique des URLs du site.
 * Aucune autre partie du code ne doit écrire un chemin en dur :
 * navigation, sitemap, maillage interne et tests lisent ce module.
 */

export const SERVICE_SLUGS = [
  "impression",
  "informatique",
  "mobilier",
  "fournitures",
  "reparation",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export const ROUTES = {
  home: "/",
  services: "/services/",
  service: (slug: ServiceSlug) => `/services/${slug}/` as const,
  atelier: "/atelier/",
  occasion: "/occasion/",
  diagnostic: "/diagnostic/",
  faq: "/faq/",
  contact: "/contact/",
  legal: "/mentions-legales/",
} as const;

export const SERVICE_ROUTES = SERVICE_SLUGS.map((slug) => ({
  slug,
  path: ROUTES.service(slug),
}));

/** Toutes les URLs indexables, dans l'ordre du plan du site. */
export const INDEXABLE_ROUTES: readonly string[] = [
  ROUTES.home,
  ROUTES.services,
  ...SERVICE_ROUTES.map((route) => route.path),
  ROUTES.atelier,
  ROUTES.occasion,
  ROUTES.diagnostic,
  ROUTES.faq,
  ROUTES.contact,
  ROUTES.legal,
];
