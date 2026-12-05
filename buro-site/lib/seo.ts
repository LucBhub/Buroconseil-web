import type { Metadata } from "next";

import { site } from "@/content/site";

export const DEFAULT_OG_IMAGE = "/og/og-default.png";

/**
 * Indexation des moteurs.
 *
 * La démonstration ne doit pas être indexée : seuls les hôtes de production
 * listés dans `PRODUCTION_HOSTS`, servis en HTTPS, sont indexables. Sans
 * `NEXT_PUBLIC_SITE_URL` (repli sur `demo.buroconseil.fr`), sur une
 * préproduction, un `*.vercel.app` ou une IP, toutes les pages passent en
 * `noindex`.
 * `NEXT_PUBLIC_SEO_INDEXABLE` force le choix : `false` désindexe n'importe quel
 * hôte, `true` indexe n'importe quel hôte (à réserver au domaine final).
 *
 * Rappel : on n'utilise pas `Disallow` dans robots.txt pour bloquer l'index,
 * Google doit pouvoir lire le `noindex`.
 */
const PRODUCTION_HOSTS = ["buroconseil.fr", "www.buroconseil.fr"];

export const SITE_INDEXABLE: boolean = (() => {
  const flag = process.env.NEXT_PUBLIC_SEO_INDEXABLE?.trim();
  if (flag === "false") return false;

  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return false;

  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }

  if (flag === "true") return true;

  // Canonicals et sitemap sont bâtis sur cette URL : en HTTP, ils
  // désigneraient une seconde version du site. On exige donc HTTPS.
  return url.protocol === "https:" && PRODUCTION_HOSTS.includes(url.hostname.toLowerCase());
})();

export type BuildMetadataInput = {
  readonly title: string;
  readonly description: string;
  /** Chemin interne, avec slash final (voir lib/routes.ts). */
  readonly path: string;
  readonly image?: string;
  readonly noIndex?: boolean;
};

/** Directives robots partagées : extrait complet et aperçu image large en prod. */
export function buildRobots(noIndex = false): NonNullable<Metadata["robots"]> {
  if (noIndex || !SITE_INDEXABLE) {
    return { index: false, follow: true };
  }

  return {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}

/**
 * Métadonnées communes à toutes les pages.
 * Le titre est absolu : la marque est écrite dans chaque titre.
 */
export function buildMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
}: BuildMetadataInput): Metadata {
  const socialTitle = title;
  const socialImage = {
    url: image,
    width: 1200,
    height: 630,
    alt: `${site.name} · ${site.qualifier}`,
  };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url: path,
      siteName: `${site.name} · ${site.qualifier}`,
      title: socialTitle,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
    robots: buildRobots(noIndex),
  };
}
