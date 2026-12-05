import Link from "next/link";

import { HeroEffects } from "@/components/home/hero-effects";
import { phoneHref, site } from "@/content/site";
import { ROUTES } from "@/lib/routes";

/** Les cinq encres de la mire : une par métier (design/color-relief.md). */
const TEINTES = ["impression", "informatique", "mobilier", "fournitures", "reparation"] as const;

const GRIS = [1, 0.86, 0.72, 0.58, 0.45, 0.33, 0.22, 0.13, 0.06];

const heure = (valeur: string) => valeur.replace(/^0/, "").replace(":", "h").replace(/h00$/, "h");

/**
 * Hero « la sortie machine » : deux rouleaux, la feuille qui sort, le guichet.
 * Tout le texte est rendu côté serveur ; le mouvement vient du CSS et de
 * HeroEffects.
 */
export function Hero() {
  const [matin, apresMidi] = site.openingHours;

  return (
    <section
      className="hero"
      id="haut"
      data-hero
      data-ton="sombre"
      aria-labelledby="accueil-titre"
    >
      <div className="machine">
        <div className="rouleaux" aria-hidden="true">
          <div className="palier palier-g">
            <i />
            <i />
          </div>
          <div className="rouleau rouleau-haut" />
          <div className="rouleau rouleau-bas" />
          <div className="palier palier-d">
            <i />
            <i />
          </div>
        </div>

        <div className="sortie">
          <div className="feuille">
            <h1 id="accueil-titre">
              <span>Votre bureau</span> <span>fonctionne.</span>{" "}
              <span>On s&apos;occupe</span> <span className="accent">du reste.</span>
            </h1>
            <p className="feuille-chapeau">
              <span className="surligne" data-metier="impression">Photocopieurs</span>,{" "}
              <span className="surligne" data-metier="informatique">informatique</span>,{" "}
              <span className="surligne" data-metier="mobilier">mobilier</span>,{" "}
              <span className="surligne" data-metier="fournitures">fournitures</span>. Nous
              vendons, installons et{" "}
              <span className="surligne" data-metier="reparation">réparons</span> le matériel
              qui fait tourner votre bureau, toutes marques, au comptoir de Grenade.
            </p>
            <div className="mire">
              <p className="mire-mention">
                Grenade-sur-Garonne, depuis {site.foundingYear}
              </p>
              <div className="mire-teintes" aria-hidden="true">
                {TEINTES.map((metier) => (
                  <i key={metier} data-metier={metier} />
                ))}
              </div>
              <div className="mire-gris" aria-hidden="true">
                {GRIS.map((opacite) => (
                  <i key={opacite} style={{ opacity: opacite }} />
                ))}
              </div>
              <svg viewBox="0 0 40 40" className="mire-cible" aria-hidden="true">
                <circle cx="20" cy="20" r="14" />
                <circle cx="20" cy="20" r="6" />
                <path d="M20 0V40M0 20H40" />
              </svg>
              <div className="mire-lignes" aria-hidden="true" />
            </div>
          </div>
          <div className="lampe" aria-hidden="true" />
        </div>
      </div>

      <svg className="signal" aria-hidden="true" focusable="false">
        <path className="signal-halo" />
        <path className="signal-trait" />
      </svg>

      <aside className="guichet" aria-label="Contacter l'atelier">
        <p className="guichet-titre">
          En <span className="accent-panne">panne</span> ce matin&nbsp;?
        </p>
        <a className="guichet-tel" href={phoneHref}>
          {site.phoneDisplay}
        </a>
        <div className="guichet-bas">
          <p>
            {site.address.street}
            <br />
            {site.address.postalCode} {site.address.city}
          </p>
          <p>
            Du lundi au vendredi
            <br />
            {heure(matin!.opens)} à {heure(matin!.closes)}, {heure(apresMidi!.opens)} à{" "}
            {heure(apresMidi!.closes)}
            <br />
            Appelez pour confirmer
          </p>
          <a className="bouton bouton-lampe" href="#diagnostic">
            Dites-nous où ça coince
          </a>
          <Link className="lien guichet-devis" href={ROUTES.contact}>
            Demander un devis
          </Link>
          <p className="agrement">
            {site.yearsOfActivity} ans d&apos;activité. Distributeur agréé
            Nashuatec et Olivetti.
          </p>
        </div>
      </aside>

      <div className="nappe" aria-hidden="true" />
      <HeroEffects />
    </section>
  );
}
