import Link from "next/link";

import { footerNavigation } from "@/content/navigation";
import { mapsUrl, phoneHref, site } from "@/content/site";

/** Pied géant : le téléphone est le dernier grand objet de chaque page. */
export function SiteFooter() {
  return (
    <footer className="pied" data-ton="sombre">
      <div className="enveloppe">
        <p className="pied-appel">
          Un besoin, une <span className="accent">panne</span>, un projet ?
        </p>
        <p className="pied-texte">
          Appelez-nous ou passez au comptoir. Nous vous répondons pendant les
          heures d&apos;ouverture.
        </p>
        <a className="pied-tel" href={phoneHref}>
          {site.phoneDisplay}
        </a>

        <div className="pied-grille">
          <address className="not-italic">
            Buro Conseil
            <br />
            {site.address.street}
            <br />
            {site.address.postalCode} {site.address.city}
          </address>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            Grenade, nord toulousain, Montauban
            <br />
            Haute-Garonne et Tarn-et-Garonne
          </p>
          <p>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
              Préparer l&apos;itinéraire
            </a>
            <br />
            SAS au capital de {site.identifiers.capital}
            <br />
            RCS {site.identifiers.rcs} {site.identifiers.siren}
          </p>
        </div>

        <nav className="pied-plan" aria-label="Plan du site">
          <ul>
            {footerNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="pied-note">
          Distributeur agréé Nashuatec et Olivetti. {site.openingHoursDisplay}.
        </p>
        <p className="pied-note">
          © {site.buildYear} Buro Conseil, Grenade. Démonstration locale, site non
          publié.
        </p>
      </div>
    </footer>
  );
}
