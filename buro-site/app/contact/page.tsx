import type { Metadata } from "next";
import Link from "next/link";

import { ContactForm } from "@/components/forms/contact-form";
import { SiteMap } from "@/components/layout/site-map";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CopyButton } from "@/components/ui/copy-button";
import { PageHeader } from "@/components/ui/page-header";
import { phoneHref, site } from "@/content/site";
import { BUSINESS_ID, breadcrumbNode, graph, webPageNode } from "@/lib/jsonld";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

const contactTitle = "Contact — Buro Conseil, Grenade-sur-Garonne";
const contactDescription =
  "Appelez le 05 61 82 88 39 ou passez au 29A avenue du Président Kennedy, à Grenade-sur-Garonne. Devis, réparation et consommables.";

export const metadata: Metadata = buildMetadata({
  title: contactTitle,
  description: contactDescription,
  path: ROUTES.contact,
});

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Accueil", path: ROUTES.home },
    { name: "Contact", path: ROUTES.contact },
  ];

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({
            path: ROUTES.contact,
            name: contactTitle,
            description: contactDescription,
            type: "ContactPage",
            hasBreadcrumb: true,
            mainEntityId: BUSINESS_ID,
          }),
          breadcrumbNode(breadcrumbs),
        )}
      />

      <section className="bande-papier" data-ton="clair" aria-labelledby="contact-titre">
        <PageHeader
          breadcrumbs={
            <Breadcrumbs
              items={[
                { label: "Accueil", href: ROUTES.home },
                { label: "Contact" },
              ]}
            />
          }
          id="contact-titre"
          title={
            <>
              Parlons de votre <span className="accent">bureau</span>.
            </>
          }
          intro="Une panne, un devis, une machine à remplacer, une question sur un consommable : le plus simple est d'appeler, d'écrire ou de passer."
        />
      </section>

      <section
        className="bande bande-papier contact-bande"
        data-ton="clair"
        aria-label="Coordonnées, plan et formulaire"
      >
        <div className="enveloppe contact">
          <div className="contact-coordonnees">
            <a href={phoneHref} className="contact-tel">
              {site.phoneDisplay}
            </a>
            <CopyButton value={site.phoneDisplay} label="Copier le numéro" done="Numéro copié" />

            <dl className="coordonnees">
              <div>
                <dt>Adresse</dt>
                <dd>
                  <address>
                    {site.address.street}
                    <br />
                    {site.address.postalCode} {site.address.city}
                  </address>
                </dd>
              </div>
              <div>
                <dt>E-mail</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                  <br />
                  <CopyButton value={site.email} label="Copier l'adresse" done="Adresse copiée" />
                </dd>
              </div>
              <div>
                <dt>Horaires</dt>
                <dd>{site.openingHoursDisplay}</dd>
              </div>
            </dl>
          </div>

          <SiteMap />

          <div id="formulaire" className="formulaire">
            <h2>Écrivez-nous.</h2>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="bande bande-calque" data-ton="clair" aria-labelledby="contact-preparation">
        <div className="enveloppe">
          <h2 id="contact-preparation">Préparer votre appel ou votre passage</h2>
          <p className="mt-s-4 max-w-mesure text-graphite">
            Buro Conseil intervient à Grenade-sur-Garonne (31330), dans le nord toulousain,
            à Montauban, en Haute-Garonne et dans le Tarn-et-Garonne pour les entreprises,
            professions libérales, collectivités, associations et particuliers.
          </p>
          <div className="mt-s-6 flex flex-wrap gap-s-5">
            <Link className="lien" href={ROUTES.diagnostic}>
              Qualifier une panne en ligne
            </Link>
            <Link className="lien" href={ROUTES.service("reparation")}>
              Réparation photocopieurs et imprimantes
            </Link>
            <Link className="lien" href={ROUTES.service("fournitures")}>
              Vérifier une référence de toner
            </Link>
            <Link className="lien" href={ROUTES.occasion}>
              Disponibilités en occasion révisée
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
