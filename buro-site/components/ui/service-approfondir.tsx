import Link from "next/link";

import { Accordion } from "@/components/ui/accordion";
import type { Service } from "@/content/services";
import { serviceDetails } from "@/content/service-details";

/**
 * Approfondissement d'une fiche service : texte propre, repères factuels,
 * questions fréquentes et liens contextuels. Contenu rendu côté serveur
 * (aucun JavaScript requis) et visible à l'écran : le balisage FAQPage posé
 * par la page décrit donc exactement ce que le visiteur lit.
 */
export function ServiceApprofondir({ service }: { readonly service: Service }) {
  const detail = serviceDetails[service.slug];
  const titreId = `${service.slug}-approfondir`;

  return (
    <section
      className="bande bande-papier"
      data-ton="clair"
      aria-labelledby={titreId}
    >
      <div className="enveloppe">
        <div className="max-w-mesure">
          <h2 id={titreId}>{detail.title}</h2>
          {detail.paragraphs.map((paragraphe) => (
            <p key={paragraphe.slice(0, 32)} className="mt-s-5 text-graphite">
              {paragraphe}
            </p>
          ))}
        </div>

        <dl className="mt-s-7 grid gap-s-5 border-t border-filet pt-s-6 sm:grid-cols-2 lg:grid-cols-4">
          {detail.reperes.map((repere) => (
            <div key={repere.label}>
              <dt className="text-t-xs uppercase tracking-wide text-graphite">
                {repere.label}
              </dt>
              <dd className="mt-s-2 text-t-s text-encre">{repere.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-s-8 grid gap-s-7 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            <h3 className="text-t-l font-semibold">
              Questions fréquentes : {service.title.toLowerCase()}
            </h3>
            <Accordion className="mt-s-5" items={detail.faq} />
          </div>

          <div>
            <h3 className="text-t-l font-semibold">À voir aussi</h3>
            <ul className="mt-s-5 grid gap-s-4">
              {detail.links.map((lien) => (
                <li key={lien.href}>
                  <Link className="lien" href={lien.href}>
                    {lien.label}
                  </Link>
                  <p className="mt-s-2 text-t-s text-graphite">{lien.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
