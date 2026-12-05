# Buro Conseil — site web

Site de Buro Conseil (Grenade-sur-Garonne) : partie classique « bureau, atelier, comptoir » et face Tech « Le revers » (DevOps, data et IA).

## Stack

- Next.js 16 (App Router, export statique)
- React 19, TypeScript, Tailwind CSS 4
- Polices auto-hébergées (Fraunces, Instrument Sans, Space Grotesk)
- Aucun serveur applicatif : le site est exporté dans `out/` et peut être hébergé sur n'importe quel hébergeur statique.

## Démarrer

```bash
npm install
npm run dev
```

Ouvrir `http://localhost:3000`.

## Vérifier et construire

```bash
npm run verify   # typecheck + lint + build
npm run build    # export statique dans out/
npm run serve    # sert out/ sur http://127.0.0.1:4173
```

## Pages

- `/` — accueil : hero, services, diagnostic, atelier, compteur, occasion, contact
- `/services` et `/services/[slug]` — cinq métiers
- `/diagnostic` — parcours de pré-diagnostic
- `/atelier` — histoire et méthode
- `/occasion` — matériel d'occasion
- `/contact` — coordonnées et formulaire (mailto)
- `/faq`, `/mentions-legales`
- `/tech/` — face Tech statique intégrée, accessible par le bouton « Le revers »

## Organisation

- `app/` — routes et mise en page
- `components/` — interface, sections, diagnostic, transitions
- `content/` — textes et données métier
- `lib/` — logique du diagnostic, SEO, JSON-LD
- `styles/` — jetons de design et styles
- `public/` — images, logos, polices, page statique `public/tech/`
- `scripts/serve.mjs` — serveur local du dossier `out/`

## Notes

- Le formulaire de contact et le diagnostic fonctionnent sans backend : ils préparent un e-mail (`mailto:`) et ne stockent aucune donnée.
- Les informations pratiques (horaires, stock, livraison, garanties) sont à confirmer avec l'entreprise avant mise en ligne.
- Le site officiel `buroconseil.fr` n'est pas modifié par ce dépôt.
