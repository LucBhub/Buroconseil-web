import type { MetadataRoute } from "next";

import { site } from "@/content/site";
import { INDEXABLE_ROUTES } from "@/lib/routes";
import { SITE_INDEXABLE } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * Date de dernière modification éditoriale du contenu.
 * Fixe volontairement : `new Date()` annonçait une fraîcheur à chaque build.
 */
const CONTENT_UPDATED = new Date("2026-12-05T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  // Démonstration : pas de sitemap, cohérent avec le noindex des pages.
  if (!SITE_INDEXABLE) {
    return [];
  }

  return INDEXABLE_ROUTES.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: CONTENT_UPDATED,
  }));
}
