import type { CSSProperties } from "react";

type EtapesProps = {
  readonly etapes: readonly { readonly title: string; readonly text: string }[];
};

/** Une vraie séquence : pastilles numérotées reliées par la ligne. */
export function Etapes({ etapes }: EtapesProps) {
  return (
    <ol className="etapes" style={{ "--colonnes": etapes.length } as CSSProperties}>
      {etapes.map((etape) => (
        <li key={etape.title}>
          <h3>{etape.title}</h3>
          <p>{etape.text}</p>
        </li>
      ))}
    </ol>
  );
}
