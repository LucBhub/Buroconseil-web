import path from "node:path";
import { fileURLToPath } from "node:url";

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Démonstration sans backend : chaque page est pré-rendue dans ./out.
  output: "export",
  // URLs avec slash final : /services/ devient services/index.html, plus
  // robuste sur un hébergement statique quelconque.
  trailingSlash: true,
  images: {
    // L'optimiseur Next exige un serveur, indisponible en export statique.
    unoptimized: true,
  },
  reactStrictMode: true,
  poweredByHeader: false,
  // Empêche Turbopack de remonter jusqu'à un lockfile parent
  // (C:\Users\l.boillat\package-lock.json) et de mal résoudre les modules.
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
};

export default nextConfig;
