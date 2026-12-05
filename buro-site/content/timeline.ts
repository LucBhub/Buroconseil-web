import { BUILD_YEAR, site } from "@/content/site";

export type TimelineEntry = {
  readonly year: string;
  readonly title: string;
  readonly text: string;
};

export const timeline: readonly TimelineEntry[] = [
  {
    year: "1989",
    title: "Création de Buro Conseil",
    text: "L'entreprise ouvre à Grenade-sur-Garonne. Le comptoir et l'atelier ne bougeront plus de la bastide.",
  },
  {
    year: "2009",
    title: "Yves Boillat prend la présidence",
    text: "Yves Boillat devient président de l'entreprise, installée au 29A avenue du Président Kennedy. Le comptoir et l'atelier restent à Grenade.",
  },
  {
    year: "2018",
    title: "Reprise du fonds de commerce de Buro-Team 82",
    text: "L'activité et le savoir-faire d'un acteur local rejoignent l'atelier.",
  },
  {
    year: String(BUILD_YEAR),
    title: `${site.yearsOfActivity} ans d'activité`,
    text: "Un atelier, un comptoir, et toujours la même idée : faire durer le matériel.",
  },
];
