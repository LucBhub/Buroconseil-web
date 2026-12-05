export type OccasionCategory = {
  readonly slug: string;
  readonly label: string;
  readonly description: string;
  /** Ce qui est recontrôlé avant la mise à disposition. */
  readonly checks: readonly string[];
};

export const occasionCategories: readonly OccasionCategory[] = [
  {
    slug: "multifonctions",
    label: "Multifonctions A3 / A4",
    description:
      "Impression, copie, scan, recto-verso. Des modèles adaptés aux petits et moyens volumes.",
    checks: [
      "Fonctions d'impression, de copie et de scan testées",
      "Nettoyage et vérification de l'usure",
      "Pièces d'usure remplacées si nécessaire",
      "Accessoires et consommables nécessaires précisés",
    ],
  },
  {
    slug: "imprimantes",
    label: "Imprimantes et périphériques",
    description: "Imprimantes laser, scanners et accessoires révisés dans l'atelier.",
    checks: [
      "Test des fonctions principales",
      "Nettoyage intérieur et extérieur",
      "Vérification des connexions et des accessoires",
      "État et limites expliqués avant la vente",
    ],
  },
  {
    slug: "postes",
    label: "Postes de travail et écrans",
    description:
      "Ordinateurs et écrans révisés pour équiper un bureau, sans promesse de performance inventée.",
    checks: [
      "Démarrage et fonctionnement système vérifiés",
      "Nettoyage du poste et des périphériques",
      "Configuration de base contrôlée",
      "État réel décrit, sans formule « comme neuf »",
    ],
  },
];

export type OccasionStep = {
  readonly title: string;
  readonly text: string;
};

export const occasionProcess: readonly OccasionStep[] = [
  {
    title: "Reprise",
    text: "Nous récupérons le matériel auprès d'entreprises ou de particuliers.",
  },
  {
    title: "Contrôle",
    text: "Test des fonctions principales, nettoyage, vérification de l'usure.",
  },
  {
    title: "Révision",
    text: "Remplacement des pièces d'usure si nécessaire.",
  },
  {
    title: "Mise à disposition",
    text: "L'appareil est proposé avec ses accessoires et une explication claire de son état.",
  },
];

export const occasionTransparency =
  "Nous ne vendons pas une machine « comme neuve » si elle ne l'est pas. Nous décrivons son état, ses fonctions, ses limites et les consommables nécessaires. Les conditions de prise en charge sont précisées avant la vente.";
