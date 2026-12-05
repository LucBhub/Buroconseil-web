import type { ReactNode } from "react";

import { Battement } from "@/components/ui/battement";

type PageHeaderProps = {
  readonly id: string;
  readonly title: ReactNode;
  readonly intro: ReactNode;
  readonly actions?: ReactNode;
  readonly breadcrumbs?: ReactNode;
  /** La page Occasion enfile ses étiquettes sur la ligne : pas de doublon. */
  readonly ligne?: boolean;
};

/**
 * Ouverture commune des pages intérieures (design/pages/README.md) : titre à
 * gauche, chapeau aligné sur la dernière ligne, ligne signal en dessous.
 */
export function PageHeader({
  id,
  title,
  intro,
  actions,
  breadcrumbs,
  ligne = true,
}: PageHeaderProps) {
  return (
    <div className="ouverture">
      <div className="enveloppe">
        {breadcrumbs}
        <div className="ouverture-grille">
          <h1 id={id}>{title}</h1>
          <div>
            <p className="chapeau-texte">{intro}</p>
            {actions ? <div className="ouverture-actions">{actions}</div> : null}
          </div>
        </div>
        {ligne ? <Battement position="72%" /> : null}
      </div>
    </div>
  );
}
