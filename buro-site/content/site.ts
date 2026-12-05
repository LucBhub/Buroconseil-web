/**
 * Identité, NAP et faits vérifiés.
 * Toutes les valeurs viennent de BRIEF.md / CONTENT.md ; aucune donnée
 * commerciale confidentielle (CA, trésorerie) n'est exposée ici.
 */

/** Année du build : aucune année n'est figée en dur dans les pages. */
export const BUILD_YEAR = new Date().getFullYear();

export const FOUNDING_YEAR = 1989;

/** Date de création vérifiée (BRIEF.md). */
export const FOUNDING_DATE = "1989-04-06";

export type OpeningHours = {
  readonly days: readonly string[];
  readonly opens: string;
  readonly closes: string;
};

export const site = {
  name: "Buro Conseil",
  qualifier: "Grenade",
  legalName: "BURO CONSEIL",
  claim: "Votre partenaire bureautique, depuis 1989.",
  promise: "Votre bureau fonctionne. On s'occupe du reste.",
  description:
    "Depuis 1989, Buro Conseil vend, installe et répare photocopieurs, imprimantes, informatique et mobilier de bureau à Grenade-sur-Garonne. Agréé Nashuatec et Olivetti.",
  url: (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://demo.buroconseil.fr").replace(
    /\/$/,
    "",
  ),
  phone: "+33561828839",
  phoneDisplay: "05 61 82 88 39",
  email: "buro.conseil@buroconseil.fr",
  address: {
    street: "29A avenue du Président Kennedy",
    postalCode: "31330",
    city: "Grenade-sur-Garonne",
    region: "Occitanie",
    country: "FR",
  },
  foundingYear: FOUNDING_YEAR,
  foundingDate: FOUNDING_DATE,
  buildYear: BUILD_YEAR,
  yearsOfActivity: BUILD_YEAR - FOUNDING_YEAR,
  // Horaires issus de CONTENT.md, à reconfirmer avant publication.
  openingHours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "12:00",
    },
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "14:00",
      closes: "17:30",
    },
  ] satisfies readonly OpeningHours[],
  openingHoursDisplay:
    "Du lundi au vendredi · 8h30–12h / 14h–17h30 · Appelez pour confirmer",
  areaServed: [
    "Grenade-sur-Garonne",
    "Nord toulousain",
    "Montauban",
    "Haute-Garonne",
    "Tarn-et-Garonne",
  ],
  identifiers: {
    siren: "350 323 341",
    siret: "350 323 341 00031",
    vat: "FR61350323341",
    rcs: "Toulouse",
    capital: "50 000 €",
    director: "Yves Boillat",
  },
} as const;

export type Site = typeof site;

/** Coordonnées formatées pour un lien `tel:` (déjà en E.164). */
export const phoneHref = `tel:${site.phone}`;

/** Adresse sur une ligne, pour les liens d'itinéraire. */
export const addressLine = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  addressLine,
)}`;
