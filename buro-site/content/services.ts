import type { ServiceSlug } from "@/lib/routes";
import type { FaqItem } from "@/content/faq";

export type Service = {
  readonly slug: ServiceSlug;
  readonly title: string;
  readonly eyebrow: string;
  /** 1 phrase, orientée bénéfice. */
  readonly promise: string;
  /** 2 à 3 phrases de présentation. */
  readonly summary: string;
  readonly offerings: readonly string[];
  readonly forWho: string;
  readonly brands?: readonly string[];
  /** Délai réel, ou formulation prudente quand il n'est pas connu. */
  readonly leadTime?: string;
  readonly seo: { readonly title: string; readonly description: string };
  readonly faq?: readonly FaqItem[];
};

export const services: readonly Service[] = [
  {
    slug: "impression",
    title: "Impression et multifonctions",
    eyebrow: "01",
    promise: "Des machines choisies pour votre usage, pas pour le catalogue.",
    summary:
      "Photocopieurs et multifonctions A3/A4, couleur ou noir et blanc, neufs ou d'occasion. Nous définissons ensemble le volume, les formats, le recto-verso, le scan et les finitions dont vous avez besoin. Nous installons, configurons et formons vos équipes.",
    offerings: [
      "Vente et installation de multifonctions neufs et d'occasion",
      "Configuration réseau, scan vers email/dossier, comptes utilisateurs",
      "Maintenance et suivi des consommables, sur devis",
      "Fourniture de toners, cartouches et pièces",
      "Agréé Nashuatec et Olivetti",
    ],
    forWho: "TPE/PME, cabinets, écoles, collectivités, associations.",
    brands: ["Nashuatec", "Olivetti"],
    leadTime: "Installation planifiée avec vous après validation du devis.",
    seo: {
      title: "Photocopieurs et multifonctions | Buro Conseil Grenade",
      description:
        "Vente, installation et maintenance de photocopieurs et multifonctions A3 ou A4, neufs ou révisés, à Grenade-sur-Garonne. Réseau, scan, prise en main.",
    },
  },
  {
    slug: "informatique",
    title: "Informatique professionnelle",
    eyebrow: "02",
    promise: "Le poste de travail, le réseau, les périphériques. Le socle.",
    summary:
      "Nous équipons et dépannons les ordinateurs, écrans, imprimantes et périphériques de bureau. Nous installons et configurons le réseau local, les sauvegardes simples et les accès. Pour les projets serveurs ou cloud plus vastes, nous travaillons avec des partenaires spécialisés.",
    offerings: [
      "Postes de travail fixes et portables",
      "Écrans, claviers, souris, stations d'accueil",
      "Réseau local, Wi-Fi, partage de fichiers et d'imprimantes",
      "Diagnostic et réparation, réinstallation système",
      "Conseil sur le renouvellement et la sauvegarde",
    ],
    forWho: "Bureaux de 1 à 20 postes, commerces, cabinets, associations.",
    seo: {
      title: "Informatique et dépannage | Buro Conseil Grenade",
      description:
        "Postes, écrans, réseau local et imprimantes partagées pour les bureaux de 1 à 20 personnes, à Grenade-sur-Garonne et dans le nord toulousain.",
    },
  },
  {
    slug: "mobilier",
    title: "Mobilier et aménagement",
    eyebrow: "03",
    promise: "Un bureau qui tient debout, des rangements qui tiennent dans le bureau.",
    summary:
      "Bureaux, sièges, caissons, armoires, tables de réunion, banques d'accueil. Nous équipons un poste ou un plateau complet, avec livraison et montage organisés selon le projet. Nous privilégions le mobilier robuste, réparable et adapté aux contraintes du local.",
    offerings: [
      "Bureaux droits et d'angle, sièges opérateurs",
      "Caissons, armoires, étagères, rangements",
      "Tables de réunion et espaces collectifs",
      "Livraison et montage sur devis",
      "Conseil d'implantation",
    ],
    forWho: "TPE/PME, cabinets, collectivités, associations.",
    seo: {
      title: "Mobilier de bureau | Buro Conseil Grenade",
      description:
        "Bureaux, sièges, caissons, armoires, tables de réunion et banques d'accueil. Livraison et montage sur devis, depuis Grenade-sur-Garonne.",
    },
  },
  {
    slug: "fournitures",
    title: "Fournitures et consommables",
    eyebrow: "04",
    promise: "Le papier, le toner, la cartouche. Au bon moment.",
    summary:
      "Papier, toners, cartouches, classement, petits matériels de bureau. Nous vérifions la disponibilité des références courantes et commandons le reste. Retrait au comptoir, ou livraison locale à organiser.",
    offerings: [
      "Papier A4/A3, formats spéciaux",
      "Toners et cartouches pour multifonctions et imprimantes",
      "Classement, archivage, petits matériels",
      "Retrait au comptoir ou livraison locale",
      "Vérification de la référence avant commande",
    ],
    forWho: "Tous les bureaux, du particulier au service administratif.",
    leadTime: "Disponibilité confirmée au comptoir ; le reste est commandé.",
    seo: {
      title: "Fournitures et consommables | Buro Conseil Grenade",
      description:
        "Papier, toners et cartouches vérifiés à la référence exacte de votre machine. Retrait au comptoir de Grenade-sur-Garonne ou livraison locale.",
    },
  },
  {
    slug: "reparation",
    title: "Réparation et maintenance",
    eyebrow: "05",
    promise: "On ouvre, on teste, on répare.",
    summary:
      "Photocopieurs, multifonctions, imprimantes, ordinateurs, périphériques. Nous diagnostiquons la panne, chiffrons la réparation et intervenons en atelier ou, selon la panne, sur site. Nous assurons aussi l'entretien préventif et le travail à façon.",
    offerings: [
      "Diagnostic et devis de réparation",
      "Réparation toutes marques",
      "Entretien préventif et nettoyage",
      "Intervention en atelier ou sur site selon la panne",
      "Travail à façon (impression, duplication, assemblage)",
    ],
    forWho: "Entreprises, écoles, collectivités, particuliers.",
    leadTime: "Délai confirmé après diagnostic, selon la pièce et l'atelier.",
    seo: {
      title: "Réparation photocopieur et imprimante | Buro Conseil",
      description:
        "Réparation de photocopieurs, imprimantes et ordinateurs, toutes marques, en atelier à Grenade-sur-Garonne ou sur site selon la panne.",
    },
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
