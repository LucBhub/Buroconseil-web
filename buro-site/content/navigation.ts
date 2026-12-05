import { ROUTES } from "@/lib/routes";

export type NavItem = {
  readonly label: string;
  readonly href: string;
};

export const mainNavigation: readonly NavItem[] = [
  { label: "Services", href: ROUTES.services },
  { label: "L'atelier", href: ROUTES.atelier },
  { label: "Occasion", href: ROUTES.occasion },
  { label: "Contact", href: ROUTES.contact },
];

/** Le diagnostic est une ancre de l'accueil, pas une entrée de la nav. */
export const diagnosticCta: NavItem = {
  label: "Faire le diagnostic",
  href: ROUTES.diagnostic,
};

export const footerNavigation: readonly NavItem[] = [
  ...mainNavigation,
  { label: "FAQ", href: ROUTES.faq },
  { label: "Mentions légales", href: ROUTES.legal },
];

export const primaryCta: NavItem = {
  label: "Demander un devis",
  href: ROUTES.contact,
};
