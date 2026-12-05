import type { Metadata } from "next";
import Link from "next/link";

import { DiagnosticApp } from "@/components/diagnostic/diagnostic-app";
import { Counter } from "@/components/home/counter";
import { Hero } from "@/components/home/hero";
import { ServicesSection } from "@/components/home/services-section";
import { Etiquettes } from "@/components/ui/etiquettes";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/content/site";
import { BUSINESS_ID, graph, webPageNode } from "@/lib/jsonld";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

const homeTitle = "Buro Conseil — photocopieurs à Grenade-sur-Garonne";
const homeDescription =
  "Depuis 1989, Buro Conseil vend, installe et répare photocopieurs, imprimantes, informatique et mobilier de bureau à Grenade-sur-Garonne.";

export const metadata: Metadata = buildMetadata({
  title: homeTitle,
  description: homeDescription,
  path: ROUTES.home,
});

/** Six temps (design/pages/accueil.md) ; le sixième est le pied commun. */
export default function HomePage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({
            path: ROUTES.home,
            name: homeTitle,
            description: homeDescription,
            mainEntityId: BUSINESS_ID,
          }),
        )}
      />

      <Hero />

      <ServicesSection />

      <section
        id="diagnostic"
        className="bande bande-halle"
        data-ton="sombre"
        aria-labelledby="diagnostic-titre"
      >
        <div className="enveloppe">
          <div className="entete">
            <h2 id="diagnostic-titre">
              Dites-nous
              <br />
              où ça <span className="accent accent-panne">coince</span>.
            </h2>
            <p className="chapeau-texte">
              Deux ou trois questions, pas de jargon. Vous repartez avec une piste
              et un message prêt à envoyer à l&apos;atelier.
            </p>
          </div>
          <DiagnosticApp />
        </div>
      </section>

      <section className="manifeste" data-ton="clair" aria-labelledby="manifeste-titre">
        <div className="enveloppe manifeste-bloc">
          <h2 id="manifeste-titre">La bureautique, c&apos;est un métier de <span className="accent">confiance</span>.</h2>
          <p className="manifeste-texte">
            Depuis {site.foundingYear} à Grenade-sur-Garonne, Buro Conseil a
            connu les fax, les photocopieurs à tambour, les premières
            imprimantes réseau, puis les multifonctions. Nous connaissons le
            matériel, nous savons où sont les pièces, et nous préférons réparer
            plutôt que remplacer.
          </p>
          <Link className="lien" href={ROUTES.atelier}>
            Entrer dans l&apos;atelier
          </Link>
        </div>
      </section>

      <Counter />

      <section
        className="bande bande-brique"
        data-ton="sombre"
        aria-labelledby="occasion-titre"
      >
        <div className="enveloppe">
          <div className="entete">
            <h2 id="occasion-titre">
              Du matériel <span className="accent">révisé</span>, pas du matériel abandonné.
            </h2>
            <p className="chapeau-texte">
              Nous reprenons, contrôlons et révisons dans l&apos;atelier. Le stock
              change vite : la disponibilité est précisée avant toute proposition.
            </p>
          </div>
          <Etiquettes />
          <p className="occasion-apercu-lien">
            <Link className="bouton bouton-liasse" href={ROUTES.occasion}>
              Voir le matériel d&apos;occasion
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
