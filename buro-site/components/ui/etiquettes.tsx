import Link from "next/link";

import { Battement } from "@/components/ui/battement";
import { occasionCategories } from "@/content/occasion";
import { ROUTES } from "@/lib/routes";

type EtiquettesProps = {
  /** Sur l'accueil, un seul lien vers /occasion suffit. */
  readonly liens?: boolean;
  readonly niveau?: 2 | 3;
};

/** Trois étiquettes d'atelier enfilées sur la ligne signal. */
export function Etiquettes({ liens = false, niveau = 3 }: EtiquettesProps) {
  const Titre = niveau === 2 ? "h2" : "h3";

  return (
    <div className="rail">
      <Battement position="9%" />
      <ul className="etiquettes">
        {occasionCategories.map((categorie) => (
          <li
            key={categorie.slug}
            className="etiquette"
            data-metier={categorie.slug === "postes" ? "informatique" : "impression"}
          >
            <div className="etiquette-carton">
              <Titre>{categorie.label}</Titre>
              <p className="etiquette-usage">{categorie.description}</p>
              <dl>
                <div>
                  <dt>Passage à l&apos;atelier</dt>
                  <dd>Avant proposition</dd>
                </div>
                <div>
                  <dt>Disponibilité</dt>
                  <dd>Sur demande</dd>
                </div>
              </dl>
              {liens ? (
                <Link
                  className="lien"
                  href={`${ROUTES.contact}?sujet=Devis&message=${encodeURIComponent(
                    `Bonjour, quelles sont vos disponibilités en occasion : ${categorie.label} ?`,
                  )}`}
                >
                  Demander les disponibilités
                  <span className="sr-only"> : {categorie.label}</span>
                </Link>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
