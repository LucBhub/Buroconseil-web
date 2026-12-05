import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/cn";
import type { ServiceSlug } from "@/lib/routes";

/**
 * Isométrie maison à 30° : pavés à trois faces, contour encre, grille de sol.
 * Scènes portées de design/prototype/app.js (pave() et SCENES), rendues en SVG
 * côté serveur.
 *
 * Passe couleur et relief (design/color-relief.md) : aplats par métier, arête
 * éclairée, ombre portée au sol (lumière venant de la gauche, donc l'ombre part
 * vers +x). La brique pleine reste réservée à la pièce d'usure.
 */

const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

const TONS = {
  papier: ["#ffffff", "#e3e8dd", "#bcc8b9"],
  vert: ["#35a077", "#11704a", "#0b4c31"],
  nuit: ["#356b56", "#173f31", "#0b241c"],
  liasse: ["#fbf4c4", "#efdf7e", "#c9b13f"],
  brique: ["#d8795a", "#a8462a", "#762d19"],
  rose: ["#fbc6b2", "#f0a084", "#c47257"],
  bois: ["#e8bd8d", "#cd9562", "#986539"],
  brume: ["#c6dacf", "#9dbbad", "#6f9185"],
  lampe: ["#e6fdef", "#bdf5d3", "#7fc9a2"],
} as const;

type Ton = keyof typeof TONS;
type Point = readonly [number, number, number];

const iso = ([x, y, z]: Point): readonly [number, number] => [
  320 + (x - y) * COS,
  250 + (x + y) * SIN - z,
];

/** Un dixième de pixel suffit, sans « .0 » : le SVG voyage deux fois. */
const court = (v: number) => String(Math.round(v * 10) / 10);

const points = (liste: readonly Point[]) =>
  liste
    .map((p) =>
      iso(p)
        .map(court)
        .join(","),
    )
    .join(" ");

/** Un pavé : dessus, face avant gauche (y+d), face avant droite (x+w). */
function pave(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  ton: Ton = "papier",
): ReactNode {
  const [dessus, gauche, droite] = TONS[ton];
  return (
    <g key={`${x}.${y}.${z}.${w}.${d}.${ton}`}>
      <polygon
        fill={dessus}
        points={points([
          [x, y, z + h],
          [x + w, y, z + h],
          [x + w, y + d, z + h],
          [x, y + d, z + h],
        ])}
      />
      <polygon
        fill={gauche}
        points={points([
          [x, y + d, z],
          [x + w, y + d, z],
          [x + w, y + d, z + h],
          [x, y + d, z + h],
        ])}
      />
      <polygon
        fill={droite}
        points={points([
          [x + w, y, z],
          [x + w, y + d, z],
          [x + w, y + d, z + h],
          [x + w, y, z + h],
        ])}
      />
      {/* l'arête qui prend la lumière */}
      {h >= 8 && w >= 24 ? (
        <path
          className="arete"
          d={`M${points([
            [x + 2, y + d - 1.5, z + h],
            [x + w - 1.5, y + d - 1.5, z + h],
            [x + w - 1.5, y + 2, z + h],
          ])}`}
        />
      ) : null}
    </g>
  );
}

/** Aplat posé sur un dessus (impression, étiquette, lumière). */
function dessus(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  couleur: string,
  classe = "aplat",
): ReactNode {
  return (
    <polygon
      key={`d${x}.${y}.${z}.${w}.${d}.${couleur}`}
      className={classe}
      fill={couleur}
      points={points([
        [x, y, z],
        [x + w, y, z],
        [x + w, y + d, z],
        [x, y + d, z],
      ])}
    />
  );
}

/** Aplat sur une face avant (écran, façade). */
function facade(
  x0: number,
  x1: number,
  z0: number,
  z1: number,
  y: number,
  couleur: string,
  classe = "aplat",
): ReactNode {
  return (
    <polygon
      key={`f${x0}.${x1}.${z0}.${z1}.${y}`}
      className={classe}
      fill={couleur}
      points={points([
        [x0, y, z0],
        [x1, y, z0],
        [x1, y, z1],
        [x0, y, z1],
      ])}
    />
  );
}

/** Flaque de lumière : une ellipse posée à plat sur un dessus. */
function halo(cx: number, cy: number, z: number, rx: number, ry: number): ReactNode {
  return (
    <polygon
      key={`h${cx}.${cy}.${z}`}
      className="aplat lumiere"
      fill="#fbf4c4"
      points={points(
        serie(24).map((i): Point => {
          const a = (i / 24) * Math.PI * 2;
          return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, z];
        }),
      )}
    />
  );
}

/** Ombre portée au sol, vers +x : la hauteur de l'objet règle sa longueur. */
function ombre(x: number, y: number, w: number, d: number, portee: number): ReactNode {
  return (
    <g key={`o${x}.${y}.${w}.${d}`} className="ombre">
      {dessus(x, y + 4, -104, w + portee, d, "#0b241c", "ombre-longue")}
      {dessus(x + 2, y + 4, -104, w + 8, d + 3, "#0b241c", "ombre-contact")}
    </g>
  );
}

function ligne(liste: readonly Point[], classe = "t"): ReactNode {
  const d = `M${liste
    .map((p) =>
      iso(p)
        .map(court)
        .join(" "),
    )
    .join("L")}`;
  return <path key={`${classe}${d}`} className={classe} d={d} />;
}

function sol(): ReactNode[] {
  const lignes: ReactNode[] = [];
  for (let i = -240; i <= 240; i += 48) {
    lignes.push(
      ligne(
        [
          [i, -192, -104],
          [i, 192, -104],
        ],
        "sol",
      ),
      ligne(
        [
          [-240, i * 0.8, -104],
          [240, i * 0.8, -104],
        ],
        "sol",
      ),
    );
  }
  return lignes;
}

const serie = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Ombres de chaque scène : posées d'emblée, elles ne tombent pas avec les pièces. */
const OMBRES: Record<ServiceSlug, () => ReactNode[]> = {
  impression: () => [ombre(-80, -70, 160, 130, 62), ombre(110, -48, 54, 104, 12)],
  informatique: () => [
    ombre(-150, -90, 70, 130, 56),
    ombre(-38, -52, 96, 62, 44),
    ombre(-62, 62, 150, 58, 8),
  ],
  mobilier: () => [ombre(-140, -74, 240, 124, 40), ombre(-72, 82, 66, 62, 26)],
  fournitures: () => [
    ombre(-142, -62, 126, 88, 42),
    ombre(30, -80, 120, 80, 20),
    ombre(-150, 62, 50, 50, 28),
    ombre(-30, 64, 170, 38, 16),
  ],
  reparation: () => [ombre(-80, -65, 160, 125, 66), ombre(-40, 114, 84, 54, 3)],
};

/** Chaque entrée du tableau est un bloc qui se pose à son tour. */
const SCENES: Record<ServiceSlug, () => ReactNode[]> = {
  impression: () => [
    [pave(-80, -70, -104, 160, 130, 42), pave(-28, 60, -86, 56, 3, 9, "vert")],
    [pave(-80, -70, -60, 160, 130, 42), pave(-28, 60, -42, 56, 3, 9, "vert")],
    [pave(-80, -70, -16, 160, 130, 36), facade(-80, 80, 4, 13, 60, "#11704a")],
    [pave(-80, -70, 22, 38, 130, 44, "vert"), pave(-42, -70, 22, 122, 30, 44)],
    // la page qui sort : une impression couleur
    [
      pave(-34, -28, 22, 98, 76, 3),
      dessus(-24, -18, 25.5, 32, 28, "#11704a"),
      dessus(16, -18, 25.5, 40, 9, "#a8462a"),
      dessus(16, -4, 25.5, 40, 9, "#f2e49a"),
      dessus(-24, 18, 25.5, 80, 6, "#9dbbad"),
      dessus(-24, 31, 25.5, 56, 6, "#9dbbad"),
    ],
    [pave(-80, -70, 68, 160, 130, 22, "nuit"), facade(-70, -10, 76, 82, 60.5, "#bdf5d3", "aplat led")],
    <g key="capot" className="leve">
      {pave(-66, -60, 92, 128, 108, 18, "vert")}
      {pave(-50, -44, 111, 96, 76, 3)}
      {pave(-40, -36, 114, 70, 56, 2, "liasse")}
    </g>,
    [
      pave(42, 62, 70, 36, 12, 16, "nuit"),
      facade(47, 57, 75, 81, 74.5, "#bdf5d3", "aplat led"),
      facade(61, 73, 75, 81, 74.5, "#f2e49a"),
    ],
    // les quatre toners, prêts à côté de la machine
    (["nuit", "vert", "rose", "liasse"] as const).map((ton, i) => [
      pave(110, -48 + i * 28, -104, 54, 17, 17, ton),
      pave(164, -44 + i * 28, -100, 7, 9, 9, "papier"),
    ]),
  ],
  informatique: () => [
    [
      pave(-150, -90, -104, 70, 130, 150, "nuit"),
      facade(-140, -92, 22, 27, 40.5, "#bdf5d3", "aplat led"),
      facade(-140, -92, 8, 12, 40.5, "#6f9185"),
      facade(-140, -92, -2, 2, 40.5, "#6f9185"),
    ],
    pave(-38, -52, -104, 96, 62, 7, "brume"),
    pave(0, -30, -97, 20, 16, 62, "brume"),
    pave(-88, -18, -50, 196, 12, 128, "nuit"),
    [
      pave(-78, -6, -40, 176, 1, 108, "vert"),
      // fenêtre de document
      facade(-68, 2, -30, 58, -4.8, "#f4f5f0"),
      facade(-68, 2, 48, 58, -4.8, "#9dbbad"),
      facade(-60, -14, 34, 40, -4.6, "#11704a"),
      facade(-60, -8, 20, 25, -4.6, "#c9cfc4"),
      facade(-60, -22, 8, 13, -4.6, "#c9cfc4"),
      facade(-60, -6, -4, 1, -4.6, "#c9cfc4"),
      facade(-60, -34, -18, -9, -4.6, "#f2e49a"),
      // fenêtre de suivi
      facade(12, 88, -30, 36, -4.8, "#0b241c"),
      facade(22, 36, -22, -4, -4.6, "#bdf5d3", "aplat led"),
      facade(43, 57, -22, 12, -4.6, "#f2e49a"),
      facade(64, 78, -22, 24, -4.6, "#f0a084"),
    ],
    <g key="note" className="leve">
      {facade(70, 106, 44, 76, -3.5, "#f2e49a", "note")}
      {facade(76, 100, 64, 67, -3.3, "#47584f")}
      {facade(76, 94, 55, 58, -3.3, "#47584f")}
    </g>,
    [
      pave(-62, 62, -104, 150, 58, 8),
      ...serie(3).flatMap((r) =>
        serie(9).map((i) =>
          pave(
            -55 + i * 15.6,
            70 + r * 15,
            -96,
            11,
            10,
            3,
            r === 0 && i === 0 ? "rose" : r === 1 && i === 8 ? "vert" : r === 2 && i > 1 && i < 7 ? "brume" : "papier",
          ),
        ),
      ),
    ],
    [pave(104, 76, -104, 30, 42, 12, "vert"), dessus(114, 80, -91.5, 10, 14, "#bdf5d3", "aplat led")],
  ],
  mobilier: () => [
    [
      pave(-140, -70, -104, 8, 8, 104, "nuit"),
      pave(-140, 42, -104, 8, 8, 104, "nuit"),
      pave(92, -70, -104, 8, 8, 104, "nuit"),
    ],
    [
      pave(40, -62, -104, 56, 106, 98),
      facade(44, 92, -100, -70, 44.5, "#cd9562"),
      facade(44, 92, -66, -38, 44.5, "#cd9562"),
      facade(44, 92, -34, -8, 44.5, "#cd9562"),
      ligne([
        [56, 45, -54],
        [80, 45, -54],
      ]),
      ligne([
        [56, 45, -84],
        [80, 45, -84],
      ]),
      ligne([
        [56, 45, -21],
        [80, 45, -21],
      ]),
    ],
    pave(-150, -80, 0, 260, 140, 12, "bois"),
    // la lampe de bureau et sa flaque de lumière
    [
      halo(-84, -14, 12.5, 40, 40),
      pave(-136, -66, 12, 26, 26, 4, "nuit"),
      pave(-125, -55, 16, 5, 5, 62, "nuit"),
      pave(-125, -55, 74, 42, 5, 5, "nuit"),
      pave(-100, -62, 66, 34, 22, 9, "vert"),
    ],
    <g key="dossiers" className="leve">
      {pave(-62, -34, 12, 64, 46, 5, "rose")}
      {pave(-48, -28, 17, 62, 44, 3, "liasse")}
      {dessus(-40, -18, 20.5, 44, 5, "#47584f")}
      {dessus(-40, -6, 20.5, 32, 5, "#47584f")}
    </g>,
    [pave(34, -50, 12, 24, 24, 28, "vert"), pave(40, -26, 18, 12, 8, 14, "vert")],
    [
      pave(-70, 108, -104, 62, 10, 6, "nuit"),
      pave(-44, 82, -104, 10, 62, 6, "nuit"),
      pave(-44, 108, -98, 10, 10, 46, "nuit"),
    ],
    pave(-72, 80, -52, 66, 62, 14, "vert"),
    pave(-72, 134, -38, 66, 12, 80, "vert"),
  ],
  fournitures: () => [
    [pave(-140, -60, -104, 120, 84, 24), pave(-106, -60, -104, 36, 84, 24.5, "vert")],
    [pave(-136, -62, -80, 120, 84, 24), pave(-102, -62, -80, 36, 84, 24.5, "rose")],
    [pave(-142, -58, -56, 120, 84, 24), pave(-108, -58, -56, 36, 84, 24.5, "liasse")],
    <g key="ramette" className="leve">
      {pave(-134, -60, -32, 120, 84, 24, "vert")}
      {pave(-102, -60, -32, 36, 84, 24.5)}
    </g>,
    // papiers de couleur, en éventail
    (["papier", "liasse", "rose", "lampe", "brume", "liasse", "rose"] as const).map((ton, i) =>
      pave(30 + i * 3, -70 - i * 2, -104 + i * 7, 104, 74, 5, ton),
    ),
    // classeurs debout
    (["vert", "liasse", "bois"] as const).map((ton, i) => [
      pave(-150 + i * 18, 62, -104, 14, 50, 74 - i * 4, ton),
      facade(-147 + i * 18, -139 + i * 18, -62, -44, 112.5, "#ffffff"),
    ]),
    [
      pave(-30, 64, -104, 170, 38, 34, "nuit"),
      facade(-14, 74, -96, -78, 102.5, "#bdf5d3"),
      facade(86, 124, -96, -78, 102.5, "#f2e49a"),
      pave(140, 72, -98, 14, 22, 22, "vert"),
      pave(-6, 74, -70, 60, 18, 4, "brume"),
    ],
  ],
  reparation: () => [
    pave(-80, -65, -104, 160, 125, 34),
    [
      ligne(
        [
          [-80, 60, -70],
          [-80, 60, 126],
        ],
        "guide",
      ),
      ligne(
        [
          [80, 60, -70],
          [80, 60, 126],
        ],
        "guide",
      ),
      ligne(
        [
          [80, -65, -70],
          [80, -65, 126],
        ],
        "guide",
      ),
    ],
    [pave(-80, -65, -42, 160, 125, 28, "brume"), facade(-66, -20, -32, -24, 60.5, "#f2e49a")],
    ligne(
      [
        [-58, -46, 14],
        [58, -46, 14],
        [58, -24, 14],
        [-58, -24, 14],
        [-58, -46, 14],
      ],
      "guide",
    ),
    [pave(-58, -8, 14, 116, 20, 14, "nuit"), pave(-58, 28, 14, 116, 14, 12, "vert")],
    pave(-80, -65, 68, 160, 125, 20, "nuit"),
    <g key="capot" className="leve">
      {pave(-66, -55, 116, 128, 104, 14, "vert")}
      {dessus(-50, -40, 130.5, 96, 72, "#ffffff", "note")}
    </g>,
    // la pièce d'usure, seule en brique, sortie de la machine
    [
      ligne(
        [
          [58, -46, 34],
          [100, -46, 34],
        ],
        "guide",
      ),
      ligne(
        [
          [58, -24, 14],
          [100, -24, 14],
        ],
        "guide",
      ),
      <g key="piece-sortie" className="piece-sortie">
        {pave(100, -46, 14, 116, 22, 20, "brique")}
      </g>,
    ],
    // le bon posé au sol, puis le tournevis
    [
      pave(-40, 114, -104, 84, 54, 2, "liasse"),
      dessus(-30, 124, -101.5, 46, 4, "#0f2f25"),
      dessus(-30, 136, -101.5, 62, 3, "#47584f"),
      dessus(-30, 146, -101.5, 62, 3, "#47584f"),
      dessus(-30, 156, -101.5, 40, 3, "#47584f"),
    ],
    [pave(-190, 104, -104, 70, 5, 5, "brume"), pave(-120, 98, -104, 52, 17, 14, "vert")],
  ],
};

export const SCENE_ALT: Record<ServiceSlug, string> = {
  impression: "Dessin d'un multifonction sur ses deux tiroirs",
  informatique: "Dessin d'un écran, d'un clavier et d'une unité centrale",
  mobilier: "Dessin d'un bureau avec caisson et chaise",
  fournitures: "Dessin de ramettes, de papier couleur et d'une cartouche",
  reparation: "Vue éclatée d'un multifonction, pièce d'usure sortie",
};

type IsometrieProps = {
  readonly scene: ServiceSlug;
  readonly className?: string;
};

export function Isometrie({ scene, className }: IsometrieProps) {
  return (
    <svg
      className={cn("iso", className)}
      viewBox="0 0 640 480"
      role="img"
      aria-label={SCENE_ALT[scene]}
    >
      {sol()}
      <g aria-hidden="true">{OMBRES[scene]()}</g>
      {SCENES[scene]().map((bloc, i) => (
        <g key={i} className="bloc" style={{ "--i": i } as CSSProperties}>
          {bloc}
        </g>
      ))}
    </svg>
  );
}
