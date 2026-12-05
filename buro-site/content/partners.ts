export type Partner = {
  readonly name: string;
  readonly role: string;
  readonly note: string;
};

/**
 * Seuls les partenariats explicitement documentés sont affichés.
 * Les autres marques sont évoquées collectivement (« toutes marques »),
 * jamais sous forme de logo ou de certification inventée.
 */
export const partners: readonly Partner[] = [
  {
    name: "Nashuatec",
    role: "Distributeur agréé",
    note: "Multifonctions et solutions d'impression.",
  },
  {
    name: "Olivetti",
    role: "Distributeur agréé",
    note: "Bureautique et impression.",
  },
];
