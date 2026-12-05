import type { MetadataRoute } from "next";

import { site } from "@/content/site";
import { SITE_INDEXABLE } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Démonstration : on laisse explorer (le noindex des pages fait le tri)
  // mais on ne publie pas de sitemap ni de directive Host.
  if (!SITE_INDEXABLE) {
    return { rules: [{ userAgent: "*", allow: "/" }] };
  }

  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
