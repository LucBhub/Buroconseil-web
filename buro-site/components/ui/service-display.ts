import type { Service } from "@/content/services";
import type { ServiceSlug } from "@/lib/routes";

/** Libellé de mise en page : l'esperluette de Fraunces à la place du « et ». */
export function nomService(service: Service): string {
  return service.title.replace(" et ", " & ");
}

/**
 * Bloc « Marques » et « Délai » de design/pages/services.md. Aucune durée
 * chiffrée ; le contenu (content/services.ts) prime lorsqu'il renseigne un délai.
 */
export const MARQUES: Record<ServiceSlug, string> = {
  impression: "Distributeur agréé Nashuatec et Olivetti",
  informatique: "Selon le besoin",
  mobilier: "Sur commande",
  fournitures: "Selon la référence de la machine",
  reparation: "Toutes marques",
};

const DELAIS: Record<ServiceSlug, string> = {
  impression: "Annoncé après vérification du modèle et du stock",
  informatique: "Annoncé avec le devis",
  mobilier: "Selon le fournisseur, annoncé avant commande",
  fournitures: "Stock courant au comptoir, sinon commande",
  reparation: "Après diagnostic : modèle, pièces, coût",
};

export function delaiService(service: Service): string {
  return service.leadTime ?? DELAIS[service.slug];
}
