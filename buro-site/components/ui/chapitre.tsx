import Link from "next/link";

import { Etapes } from "@/components/ui/etapes";
import { Isometrie } from "@/components/ui/isometrie";
import { delaiService, MARQUES, nomService } from "@/components/ui/service-display";
import { serviceDetails } from "@/content/service-details";
import type { Service } from "@/content/services";
import { phoneHref, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";

/** La méthode de l'atelier, reliée par la ligne (CONTENT.md). */
const METHODE = [
  {
    title: "Diagnostic",
    text: "Nous identifions la panne et chiffrons la réparation avant d'agir.",
  },
  {
    title: "Intervention",
    text: "En atelier ou sur site, selon la panne.",
  },
  {
    title: "Suivi",
    text: "Consommables, entretien, prochaine échéance.",
  },
];

type ChapitreProps = {
  readonly service: Service;
  /** Dessin à droite (alternance). */
  readonly inverse?: boolean;
  /** Sur la page d'un service, le titre et l'accroche sont déjà en tête. */
  readonly seul?: boolean;
};

/**
 * Un chapitre de la page Services : dessin 7 colonnes, texte 5 colonnes. La
 * réparation passe sur nuit avec la méthode en trois étapes.
 */
export function Chapitre({ service, inverse = false, seul = false }: ChapitreProps) {
  const reparation = service.slug === "reparation";
  const titreId = `${service.slug}-titre`;
  const SousTitre = seul ? "h2" : "h3";

  return (
    <section
      id={service.slug}
      className={cn("chapitre", reparation ? "bande-nuit" : "bande-papier")}
      data-ton={reparation ? "sombre" : "clair"}
      data-metier={service.slug}
      aria-labelledby={seul ? undefined : titreId}
      aria-label={seul ? `${nomService(service)} en détail` : undefined}
    >
      <div className="enveloppe">
        <div className={cn("chapitre-grille", inverse && "chapitre-inverse")}>
          <div className="chapitre-dessin">
            <Isometrie scene={service.slug} className="iso-differe" />
          </div>

          <div>
            {seul ? null : <h2 id={titreId}>{nomService(service)}</h2>}
            {seul ? null : <h3 className="chapitre-accroche">{service.promise}</h3>}
            <p className="chapitre-texte">{service.summary}</p>

            {seul ? (
              <SousTitre className="chapitre-accroche">
                {serviceDetails[service.slug].offeringsTitle}
              </SousTitre>
            ) : null}
            <ul className="prestations">
              {service.offerings.map((prestation) => (
                <li key={prestation}>{prestation}</li>
              ))}
            </ul>

            <dl className="pratique">
              <div>
                <dt>Pour qui</dt>
                <dd>{service.forWho}</dd>
              </div>
              <div>
                <dt>Marques</dt>
                <dd>{MARQUES[service.slug]}</dd>
              </div>
              <div>
                <dt>Délai</dt>
                <dd>{delaiService(service)}</dd>
              </div>
            </dl>

            <div className="chapitre-actions">
              <Link
                className={cn("bouton", reparation ? "bouton-lampe" : "bouton-buro")}
                href={`${ROUTES.contact}?sujet=${reparation ? "R%C3%A9paration" : "Devis"}`}
              >
                Demander un devis
              </Link>
              <a className="tel-plaque" href={phoneHref}>
                {site.phoneDisplay}
              </a>
              {seul ? null : (
                <Link className="lien" href={ROUTES.service(service.slug)}>
                  La fiche<span className="sr-only"> {nomService(service)}</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {reparation ? (
          <div className="methode">
            <Etapes etapes={METHODE} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
