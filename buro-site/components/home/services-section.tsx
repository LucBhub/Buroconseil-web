import Link from "next/link";

import { ServiceTabs } from "@/components/home/service-tabs";
import { Isometrie } from "@/components/ui/isometrie";
import { SYMBOLE_PATH } from "@/components/ui/logo";
import { delaiService, nomService } from "@/components/ui/service-display";
import { services, type Service } from "@/content/services";
import { ROUTES } from "@/lib/routes";

function Fiche({ service }: { readonly service: Service }) {
  const reparation = service.slug === "reparation";
  const nom = nomService(service);

  return (
    <>
      <Isometrie scene={service.slug} />
      <div className="fiche">
        <p className="fiche-nom">{nom}</p>
        <h3>{service.promise}</h3>
        <ul>
          {service.offerings.slice(0, 4).map((prestation) => (
            <li key={prestation}>{prestation}</li>
          ))}
        </ul>
        <div className="fiche-cote">
          <dl>
            <div>
              <dt>Pour qui</dt>
              <dd>{service.forWho}</dd>
            </div>
            <div>
              <dt>Délai</dt>
              <dd>{delaiService(service)}</dd>
            </div>
          </dl>
          <div className="fiche-actions">
            {reparation ? (
              <a className="bouton bouton-brique" href="#diagnostic">
                Signaler une panne
              </a>
            ) : (
              <Link className="bouton bouton-buro" href={`${ROUTES.contact}?sujet=Devis`}>
                Demander un devis
              </Link>
            )}
            <Link className="lien" href={ROUTES.service(service.slug)}>
              Voir le métier {nom}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bande bande-papier"
      data-ton="clair"
      aria-labelledby="services-titre"
    >
      <div className="enveloppe">
        <div className="entete">
          <h2 id="services-titre">
            Cinq métiers,
            <br />
            un seul interlocuteur.
          </h2>
          <p className="chapeau-texte">
            Nous vendons, installons, dépannons et fournissons. Si nous ne savons
            pas faire, nous vous le disons et nous vous orientons.
          </p>
        </div>

        <ServiceTabs
          symbole={SYMBOLE_PATH}
          onglets={services.map((s) => ({ slug: s.slug, nom: nomService(s) }))}
          panneaux={services.map((s) => (
            <Fiche key={s.slug} service={s} />
          ))}
        />
      </div>
    </section>
  );
}
