import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";

import { BootScript } from "@/components/layout/boot-script";
import { PassageRecto } from "@/components/layout/passage";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { StickyCall } from "@/components/layout/sticky-call";
import { Logo } from "@/components/ui/logo";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/content/site";
import { graph, localBusinessNode, websiteNode } from "@/lib/jsonld";
import { buildRobots, DEFAULT_OG_IMAGE } from "@/lib/seo";

import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["opsz"],
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
  axes: ["wdth"],
});

const homeTitle = "Buro Conseil — photocopieurs à Grenade-sur-Garonne";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: homeTitle,
    template: `%s | ${site.name} · ${site.qualifier}`,
  },
  description: site.description,
  applicationName: `${site.name} · ${site.qualifier}`,
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "bureautique",
  keywords: [
    "Buro Conseil",
    "Grenade-sur-Garonne",
    "bureautique",
    "photocopieur",
    "multifonction",
    "réparation imprimante",
    "informatique",
    "mobilier de bureau",
    "fournitures",
    "Toulouse",
    "Montauban",
  ],
  formatDetection: { email: false, address: false, telephone: false },
  robots: buildRobots(),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: `${site.name} · ${site.qualifier}`,
    title: homeTitle,
    description: site.description,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${site.name} · ${site.qualifier}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: site.description,
    images: [DEFAULT_OG_IMAGE],
  },
  icons: {
    icon: [
      { url: "/logo/favicon.svg", type: "image/svg+xml" },
      { url: "/logo/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/logo/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/logo/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0b241c",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${instrument.variable}`}
      // le script de démarrage ajoute des attributs data-* avant l'hydratation
      suppressHydrationWarning
    >
      <head>
        {/* pas de premier rendu avant le volet d'arrivée : sur réseau lent, le
            fond seul s'afficherait pendant que le HTML finit d'arriver */}
        <link rel="expect" href="#passage-recto" {...{ blocking: "render" }} />
      </head>
      <body>
        <BootScript />
        {/* avant tout le reste : au retour de /tech/, il couvre le premier rendu */}
        <PassageRecto logo={<Logo />} />
        <JsonLd data={graph(localBusinessNode(), websiteNode())} />
        <SkipLink />
        <SiteHeader logo={<Logo />} />
        <main id="contenu" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <StickyCall />
      </body>
    </html>
  );
}
