import Link from "next/link";

import { phoneHref, site } from "@/content/site";
import { ROUTES } from "@/lib/routes";

/** Clôture sur « halle » des pages Services (design/pages/services.md §4). */
export function Cloture() {
  return (
    <section className="bande bande-halle cloture" data-ton="sombre" aria-labelledby="cloture-titre">
      <div className="enveloppe">
        <h2 id="cloture-titre">Vous ne savez pas dans quelle case vous êtes&nbsp;?</h2>
        <div className="cloture-actions">
          <a className="tel-plaque" href={phoneHref}>
            {site.phoneDisplay}
          </a>
          <Link className="bouton bouton-lampe" href={ROUTES.diagnostic}>
            Dites-nous où ça coince
          </Link>
        </div>
      </div>
    </section>
  );
}
