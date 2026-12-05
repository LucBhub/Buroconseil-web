/**
 * Les volets de passage entre le site classique et la face Tech (/tech/).
 * Styles : public/tech/passage.css. Le même balisage est reproduit dans
 * public/tech/index.html : toute retouche se fait des deux côtés.
 *
 * Décor seulement : aria-hidden, aucun contenu interactif.
 */
import type { AnimationEventHandler, ReactNode } from "react";

/** « Le revers » : le volet qui part vers la face Tech. */
export function PassageRevers({
  actif,
  onAnimationEnd,
}: {
  readonly actif: boolean;
  readonly onAnimationEnd: AnimationEventHandler<HTMLDivElement>;
}) {
  return (
    <div
      className="passage passage--revers"
      data-etat={actif ? "depart" : undefined}
      onAnimationEnd={onAnimationEnd}
      aria-hidden="true"
    >
      <div className="passage-feuille">
        <div className="passage-scene">
          <span className="passage-sur">Buro Conseil Tech</span>
          <span className="passage-titre">Le revers</span>
          <span className="passage-sous">DevOps, data et IA</span>
          <span className="passage-ligne">Infrastructure, données, agents</span>
          <span className="passage-console">
            <span>
              <span className="passage-invite">$</span>retourner la feuille
            </span>
            <span className="passage-etat">ouverture de /tech/</span>
          </span>
          <span className="passage-jauge">
            <i />
          </span>
        </div>
      </div>
      <div className="passage-chant" />
    </div>
  );
}

/**
 * « Le recto » à l'arrivée : la face Tech a couvert son écran avec ce volet,
 * le site classique le reprend à l'identique puis le retire. Affiché
 * uniquement quand le script de démarrage pose data-arrivee="recto".
 */
export function PassageRecto({ logo }: { readonly logo: ReactNode }) {
  return (
    <div className="passage passage--recto" id="passage-recto" aria-hidden="true">
      <div className="passage-chant" />
      <div className="passage-feuille">
        <div className="passage-scene">
          <span className="passage-sur">Retour au bureau</span>
          <span className="passage-titre">Le recto</span>
          <span className="passage-logo">{logo}</span>
          <span className="passage-ligne">Le comptoir, l&apos;atelier, depuis 1989</span>
          <span className="passage-registre">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
    </div>
  );
}
