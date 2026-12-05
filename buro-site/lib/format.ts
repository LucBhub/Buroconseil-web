import { site } from "@/content/site";

/** "05 61 82 88 39" à partir de n'importe quel format courant. */
export function formatPhone(input: string): string {
  const digits = input.replace(/\D/g, "");
  const national =
    digits.startsWith("33") && digits.length === 11 ? `0${digits.slice(2)}` : digits;

  return national.replace(/(\d{2})(?=\d)/g, "$1 ").trim();
}

/** Lien téléphonique E.164, sans espace ni ponctuation. */
export function telHref(input: string): string {
  const digits = input.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) {
    return `tel:${digits}`;
  }
  if (digits.startsWith("0")) {
    return `tel:+33${digits.slice(1)}`;
  }
  return `tel:${digits}`;
}

/** Nombre d'années révolues entre deux années. */
export function yearsSince(foundingYear: number, currentYear: number): number {
  return Math.max(0, currentYear - foundingYear);
}

/** "a, b et c" — énumération française sans virgule finale. */
export function joinFr(values: readonly string[]): string {
  if (values.length <= 1) {
    return values[0] ?? "";
  }
  return `${values.slice(0, -1).join(", ")} et ${values.at(-1)}`;
}

/** Millésime affiché dans les mentions de pied de page. */
export function currentYear(): number {
  return site.buildYear;
}
