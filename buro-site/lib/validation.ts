import { site } from "@/content/site";

export const CONTACT_SUBJECTS = [
  "Devis",
  "Réparation",
  "Consommables",
  "Autre",
] as const;

export type ContactSubject = (typeof CONTACT_SUBJECTS)[number];

export type ContactValues = {
  readonly name: string;
  readonly company: string;
  readonly email: string;
  readonly phone: string;
  readonly subject: string;
  readonly message: string;
  readonly consent: boolean;
};

export type ContactField = keyof ContactValues;

export type ContactErrors = Partial<Record<ContactField, string>>;

export const emptyContactValues: ContactValues = {
  name: "",
  company: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  consent: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+0-9][0-9 ().-]{5,19}$/;

/**
 * Validation pure, exécutée côté client avant de préparer l'email.
 * Aucun envoi réseau : ce site de démonstration n'a pas de backend.
 */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Indiquez votre nom et prénom (2 caractères minimum).";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Indiquez une adresse email valide, par exemple nom@exemple.fr.";
  }

  if (values.phone.trim() && !PHONE_PATTERN.test(values.phone.trim())) {
    errors.phone = "Ce numéro ne semble pas valide. Laissez-le vide si vous préférez.";
  }

  if (!CONTACT_SUBJECTS.includes(values.subject as ContactSubject)) {
    errors.subject = "Choisissez un sujet.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Décrivez votre demande en quelques mots (10 caractères minimum).";
  } else if (values.message.length > 1500) {
    errors.message = "Le message est trop long (1 500 caractères maximum).";
  }

  if (!values.consent) {
    errors.consent =
      "Merci d'accepter que votre message soit préparé dans votre logiciel de messagerie.";
  }

  return errors;
}

export function hasContactErrors(errors: ContactErrors): boolean {
  return Object.keys(errors).length > 0;
}

/** Corps du message, lisible et sans donnée superflue. */
export function buildContactBody(values: ContactValues): string {
  return [
    `Nom : ${values.name.trim()}`,
    values.company.trim() ? `Société : ${values.company.trim()}` : null,
    `Email : ${values.email.trim()}`,
    values.phone.trim() ? `Téléphone : ${values.phone.trim()}` : null,
    `Sujet : ${values.subject}`,
    "",
    values.message.trim(),
    "",
    "— Message préparé depuis le site de démonstration Buro Conseil.",
  ]
    .filter((line): line is string => line !== null)
    .join("\r\n");
}

/** Lien mailto : le message part depuis le logiciel de messagerie du visiteur. */
export function buildContactMailto(values: ContactValues): string {
  const subject = `[Site] ${values.subject} — ${values.name.trim()}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(buildContactBody(values))}`;
}
