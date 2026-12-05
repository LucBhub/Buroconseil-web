import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Serveur statique minimal pour vérifier ./out en local.
 * Aucune dépendance : Node http + fs. Port 4173 par défaut.
 */

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");
const port = Number(process.env.PORT ?? 4173);
const host = process.env.HOST ?? "127.0.0.1";

const mimeTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".xml", "application/xml; charset=utf-8"],
  [".txt", "text/plain; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".ico", "image/x-icon"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
  [".webmanifest", "application/manifest+json"],
]);

if (!fs.existsSync(outDir)) {
  console.error(
    "Le dossier out/ est absent. Lancez `npm run build` avant `npm run serve`.",
  );
  process.exit(1);
}

function resolvePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0].split("#")[0]);
  let normalized = path.normalize(decoded).replace(/^([/\\])+/, "");

  // Next 16 prefetch RSC : la requête emploie un point là où l'export écrit
  // un dossier (`__next.services.__PAGE__.txt` → `__next.services/__PAGE__.txt`).
  normalized = normalized.replace(
    /__next\.([^/]+?)\.(__PAGE__)\.txt$/,
    (_, route, page) => {
      const [first, ...rest] = route.split(".");
      return `__next.${first}${rest.length ? `/${rest.join("/")}` : ""}/${page}.txt`;
    },
  );

  const candidate = path.join(outDir, normalized);

  if (!candidate.startsWith(outDir)) {
    return null;
  }

  if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
    return path.join(candidate, "index.html");
  }

  if (fs.existsSync(candidate)) {
    return candidate;
  }

  if (!path.extname(candidate)) {
    const withIndex = path.join(candidate, "index.html");
    if (fs.existsSync(withIndex)) {
      return withIndex;
    }
  }

  return null;
}

const server = http.createServer((request, response) => {
  const url = request.url ?? "/";
  let filePath = resolvePath(url);

  if (!filePath) {
    filePath = path.join(outDir, "404.html");
  }

  if (!fs.existsSync(filePath)) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("404 — fichier introuvable");
    return;
  }

  const extension = path.extname(filePath).toLowerCase();
  const contentType =
    mimeTypes.get(extension) ?? "application/octet-stream";
  const status = path.basename(filePath) === "404.html" ? 404 : 200;

  response.writeHead(status, {
    "Content-Type": contentType,
    "Cache-Control": "no-store",
  });
  fs.createReadStream(filePath).pipe(response);
});

server.listen(port, host, () => {
  console.log(`Buro Conseil — démonstration servie sur http://${host}:${port}/`);
  console.log(`Racine : ${outDir}`);
});
