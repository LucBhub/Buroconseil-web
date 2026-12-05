import type { CSSProperties } from "react";

import { cn } from "@/lib/cn";

/**
 * Géométrie d'un battement (design-system.md §7), depuis (x, y), à l'échelle k.
 * Creux 16, crête 32, plats courts, jonctions en onglet.
 */
export function traceBattement(x: number, y: number, k: number): string {
  return `L${x} ${y} L${x + 5.5 * k} ${y + 16 * k} h${4 * k} L${x + 17.5 * k} ${y - 32 * k} h${5 * k} L${x + 29 * k} ${y}`;
}

type BattementProps = {
  /** Échelle : 1,55 hero, 0,9 frise et pages, 0,3 progression. */
  readonly k?: number;
  /** Position du battement depuis le bord gauche du segment. */
  readonly position?: string;
  readonly className?: string;
};

/**
 * Ligne signal horizontale : un seul battement par segment, jamais étiré.
 * Les deux traits sont en CSS, le battement en SVG à taille fixe.
 */
export function Battement({ k = 0.9, position = "68%", className }: BattementProps) {
  return (
    <div
      className={cn("battement", className)}
      style={{ "--k": k, "--position": position } as CSSProperties}
      aria-hidden="true"
    >
      <span className="battement-trait battement-avant" />
      <svg
        width={29 * k}
        height={48 * k}
        viewBox={`0 0 ${29 * k} ${48 * k}`}
        focusable="false"
      >
        <path d={`M0 ${32 * k} ${traceBattement(0, 32 * k, k)}`} />
      </svg>
      <span className="battement-trait battement-apres" />
    </div>
  );
}
