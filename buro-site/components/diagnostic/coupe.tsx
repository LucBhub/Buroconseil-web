import type { ReactNode } from "react";

/** Les onze pièces dessinées (design/prototype/index.html). */
export type Zone =
  | "adf"
  | "glass"
  | "laser"
  | "toner"
  | "drum"
  | "fuser"
  | "exit"
  | "regist"
  | "pickup"
  | "cassette"
  | "net";

/** Ce que fait chaque pièce : la couleur au repos aide à lire la coupe. */
const FONCTIONS: Record<Zone, "numeriser" | "image" | "fusion" | "papier" | "reseau"> = {
  adf: "numeriser",
  glass: "numeriser",
  laser: "image",
  toner: "image",
  drum: "image",
  fuser: "fusion",
  exit: "papier",
  regist: "papier",
  pickup: "papier",
  cassette: "papier",
  net: "reseau",
};

const LEGENDE = [
  ["numeriser", "Numérisation"],
  ["image", "Image"],
  ["fusion", "Fusion"],
  ["papier", "Papier"],
  ["reseau", "Réseau"],
] as const;

/** Centre de la forme principale de chaque pièce, pour les ondes de repérage. */
const REPERES: Record<Zone, readonly [number, number]> = {
  adf: [310, 64],
  glass: [314, 104],
  laser: [444, 203],
  toner: [412, 289],
  drum: [338, 326],
  fuser: [190, 336],
  exit: [146, 262],
  regist: [448, 350],
  pickup: [486, 436],
  cassette: [316, 487],
  net: [573, 202],
};

const CHEMIN =
  "M300 463H486C512 463 514 436 506 418L478 380C468 366 458 364 440 364H338H250C226 364 214 361 190 361C160 361 146 340 146 310V250C146 236 138 226 118 224H96";

const DESSINS: readonly (readonly [Zone, ReactNode])[] = [
  [
    "adf",
    <>
      <path className="piece" d="M150 40H470L500 88H120Z" />
      <path className="feuillet" d="M178 40L222 10H430" />
      <circle className="galet" cx="420" cy="64" r="13" />
      <circle className="galet" cx="382" cy="70" r="9" />
      <text x="150" y="70">Chargeur</text>
    </>,
  ],
  [
    "glass",
    <>
      <path className="vitre" d="M104 100H524V108H104Z" />
      <path className="piece" d="M300 114H356V134H300Z" />
      <path className="faisceau" d="M328 114L328 108" />
      <text x="108" y="134">Vitre et lampe</text>
    </>,
  ],
  [
    "laser",
    <>
      <path className="piece" d="M368 180H520V226H368Z" />
      <path className="faisceau" d="M392 226L352 298" />
      <text x="382" y="208">Bloc d&apos;écriture</text>
    </>,
  ],
  [
    "toner",
    <>
      <path className="piece" d="M372 256H452V322H372Z" />
      <text x="462" y="280">Toner</text>
    </>,
  ],
  [
    "drum",
    <>
      <circle className="piece" cx="338" cy="326" r="32" />
      <circle className="axe" cx="338" cy="326" r="6" />
      <circle className="galet" cx="338" cy="376" r="16" />
      <text x="264" y="296">Tambour</text>
    </>,
  ],
  [
    "fuser",
    <>
      <circle className="piece" cx="190" cy="336" r="26" />
      <circle className="piece" cx="190" cy="386" r="22" />
      <circle className="axe" cx="190" cy="336" r="6" />
      <circle className="axe" cx="190" cy="386" r="5" />
      <text x="162" y="430">Four</text>
    </>,
  ],
  [
    "exit",
    <>
      <path className="bac" d="M92 232H250" />
      <circle className="galet" cx="146" cy="262" r="11" />
      <circle className="galet" cx="146" cy="286" r="11" />
      <text x="96" y="196">Sortie</text>
    </>,
  ],
  [
    "regist",
    <>
      <circle className="galet" cx="448" cy="350" r="13" />
      <circle className="galet" cx="448" cy="378" r="13" />
      <text x="470" y="370">Calage</text>
    </>,
  ],
  [
    "pickup",
    <>
      <circle className="piece" cx="486" cy="436" r="22" />
      <circle className="axe" cx="486" cy="436" r="5" />
      <text x="346" y="422">Entraînement</text>
    </>,
  ],
  [
    "cassette",
    <>
      <path className="piece" d="M96 462H536V512H96Z" />
      <path className="rame" d="M118 470H500M118 477H500M118 484H500M118 491H500" />
      <text x="108" y="450">Bac à papier</text>
    </>,
  ],
  [
    "net",
    <>
      <path className="piece" d="M560 180H586V224H560Z" />
      <path className="cable" d="M586 202C612 202 606 262 606 300V530" />
      <text x="478" y="168">Réseau</text>
    </>,
  ],
];

type CoupeProps = {
  readonly visees: readonly Zone[];
  readonly onPiece: (zone: Zone) => void;
  /** Panne (brique) ou simple article concerné (liasse). */
  readonly panne: boolean;
  /** Le bon est émis : les pièces visées y sont notées. */
  readonly bon: boolean;
};

/**
 * Coupe technique du multifonction. Cliquer une pièce est un raccourci,
 * redondant avec la liste des choix : le clavier passe par la liste.
 */
export function Coupe({ visees, onPiece, panne, bon }: CoupeProps) {
  const cle = visees.join("-");
  // La couleur n'est jamais seule : le voyant le dit aussi en toutes lettres.
  const etat = !cle ? "pret" : bon ? "bon" : panne ? "panne" : "concerne";
  const VOYANT = {
    pret: "Prêt",
    panne: "À contrôler",
    concerne: "Concerné",
    bon: "Sur le bon",
  } as const;

  return (
    <figure className="coupe" data-panne={panne ? "" : undefined} data-etat={etat}>
      <svg viewBox="0 0 620 560" role="img" aria-labelledby="coupe-titre">
        <title id="coupe-titre">
          Coupe d&apos;un multifonction : chemin du papier, du bac jusqu&apos;à
          la sortie
        </title>
        {/* le volume de la caisse : ombre au sol, flanc et dessus */}
        <ellipse className="sol-ombre" cx="336" cy="534" rx="274" ry="13" />
        <path className="flanc" d="M560 88L580 76V516L560 530Z" />
        <path className="capot" d="M70 88L90 76H580L560 88Z" />
        <path className="caisse" d="M70 150H560V530H70Z" />
        <path className="caisse" d="M70 88H560V150H70Z" />
        <path className="creux" d="M92 170H330V232H92Z" />

        {DESSINS.map(([zone, dessin]) => (
          <g
            key={zone}
            className={visees.includes(zone) ? "zone est-visee" : "zone"}
            data-zone={zone}
            data-fonction={FONCTIONS[zone]}
            onClick={() => onPiece(zone)}
          >
            {dessin}
          </g>
        ))}

        <g className="voyant">
          <rect x="406" y="115" width="140" height="28" rx="5" />
          <circle cx="423" cy="129" r="6" />
          <text x="437" y="134">{VOYANT[etat]}</text>
        </g>

        <path className="chemin" d={CHEMIN} />
        {cle ? (
          <g key={cle}>
            <path className="chemin-feuille" d={CHEMIN} pathLength={940} />
            {visees.map((zone) => (
              <circle
                key={zone}
                className="repere"
                cx={REPERES[zone][0]}
                cy={REPERES[zone][1]}
                r="38"
              />
            ))}
          </g>
        ) : null}
        {/* une pastille de liasse sur chaque pièce inscrite au bon */}
        {bon
          ? visees.map((zone) => (
              <g
                key={zone}
                className="pastille"
                transform={`translate(${REPERES[zone][0] + 24} ${REPERES[zone][1] - 22})`}
              >
                <circle r="12" />
                <path d="M-5 0L-1.5 4L6 -4" />
              </g>
            ))
          : null}
      </svg>
      <ul className="legende" aria-label="Légende du schéma">
        {LEGENDE.map(([cleFonction, nom]) => (
          <li key={cleFonction} data-fonction={cleFonction}>
            {nom}
          </li>
        ))}
        <li data-fonction={panne ? "visee" : "concerne"}>
          {panne ? "À contrôler" : "Concerné"}
        </li>
      </ul>
      <figcaption>Schéma de principe. Chaque modèle a ses particularités.</figcaption>
    </figure>
  );
}
