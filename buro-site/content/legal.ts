import { site } from "@/content/site";

export type LegalSection = {
  readonly id: string;
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly list?: readonly string[];
};

export const legalSections: readonly LegalSection[] = [
  {
    id: "editeur",
    title: "Éditeur du site",
    paragraphs: [
      `${site.legalName}, SAS au capital de ${site.identifiers.capital}, ${site.address.street}, ${site.address.postalCode} ${site.address.city}.`,
      `SIREN ${site.identifiers.siren} — SIRET ${site.identifiers.siret} — RCS ${site.identifiers.rcs} — TVA intracommunautaire ${site.identifiers.vat}.`,
      `Directeur de la publication : ${site.identifiers.director}.`,
      `Contact : ${site.phoneDisplay} — ${site.email}.`,
    ],
  },
  {
    id: "hebergement",
    title: "Hébergement",
    paragraphs: [
      "Ce site est une démonstration locale. Il n'est pas publié et n'est hébergé sur aucun serveur public à ce jour.",
      "Les informations d'hébergement seront complétées si le site est mis en ligne.",
    ],
  },
  {
    id: "donnees",
    title: "Données personnelles",
    paragraphs: [
      "Le formulaire de contact de cette démonstration ne collecte ni ne transmet aucune donnée : il prépare un message dans votre logiciel de messagerie, que vous restez libre d'envoyer ou non.",
      "Aucun cookie de mesure d'audience, de publicité ou de réseau social n'est déposé. Aucun profil n'est constitué.",
      "Si vous nous contactez directement par téléphone ou par email, les informations transmises servent uniquement à répondre à votre demande.",
    ],
  },
  {
    id: "propriete",
    title: "Propriété intellectuelle",
    paragraphs: [
      "Les textes, visuels, éléments graphiques et le code de cette démonstration sont produits pour Buro Conseil. Toute reproduction sans autorisation est interdite.",
      "Les marques Nashuatec et Olivetti, ainsi que les autres marques citées, appartiennent à leurs propriétaires respectifs. Elles sont mentionnées à titre informatif.",
    ],
  },
  {
    id: "responsabilite",
    title: "Responsabilité",
    paragraphs: [
      "Les informations présentées (services, disponibilités, horaires) sont données à titre indicatif et peuvent évoluer. Elles ne constituent pas un engagement contractuel.",
      "Les tarifs, délais et conditions de garantie sont précisés dans le devis ou au moment de la vente.",
    ],
  },
];
