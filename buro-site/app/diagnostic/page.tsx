import type { Metadata } from "next";
import Link from "next/link";

import { DiagnosticApp } from "@/components/diagnostic/diagnostic-app";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PageHeader } from "@/components/ui/page-header";
import { diagnosticIntro } from "@/content/diagnostic";
import { breadcrumbNode, graph, webPageNode } from "@/lib/jsonld";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

const diagnosticTitle = "Diagnostic bureautique en ligne | Buro Conseil";
const diagnosticDescription =
  "Quatre besoins, quelques questions, un bon de pré-diagnostic : panne, impression, équipement ou consommables. Une piste et un e-mail prêt à envoyer.";

export const metadata: Metadata = buildMetadata({
  title: diagnosticTitle,
  description: diagnosticDescription,
  path: ROUTES.diagnostic,
});

/** Le titre du contenu, avec le mot de la tension en brique claire. */
function TitreDiagnostic() {
  const [avant, apres] = diagnosticIntro.title.split("coince");
  if (apres === undefined) {
    return diagnosticIntro.title;
  }
  return (
    <>
      {avant}
      <span className="accent accent-panne">coince</span>
      {apres}
    </>
  );
}

export default function DiagnosticPage() {
  const breadcrumbs = [
    { name: "Accueil", path: ROUTES.home },
    { name: "Diagnostic", path: ROUTES.diagnostic },
  ];

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({
            path: ROUTES.diagnostic,
            name: diagnosticTitle,
            description: diagnosticDescription,
            hasBreadcrumb: true,
          }),
          breadcrumbNode(breadcrumbs),
        )}
      />

      <section className="bande-halle" data-ton="sombre" aria-labelledby="diagnostic-titre">
        <PageHeader
          breadcrumbs={
            <Breadcrumbs
              items={[
                { label: "Accueil", href: ROUTES.home },
                { label: "Diagnostic" },
              ]}
            />
          }
          id="diagnostic-titre"
          title={<TitreDiagnostic />}
          intro={diagnosticIntro.text}
        />
        <div className="enveloppe module-page">
          <DiagnosticApp niveau={2} />
        </div>
      </section>

      <section className="bande bande-papier" data-ton="clair" aria-labelledby="diagnostic-couverture">
        <div className="enveloppe">
          <h2 id="diagnostic-couverture">Ce que couvre le pré-diagnostic</h2>
          <p className="mt-s-4 max-w-mesure text-graphite">
            Chaque réponse prépare un relevé utile pour notre atelier de Grenade-sur-Garonne :
            symptôme exact, format d&apos;impression, volume mensuel ou référence de consommable.
            Aucun tarif ni délai n&apos;est promis avant contrôle.
          </p>
          <div className="mt-s-6 grid gap-s-6 sm:grid-cols-2">
            <div className="border-t border-filet pt-s-5">
              <h3 className="text-t-l font-semibold text-encre">
                Panne de photocopieur, d&apos;imprimante ou d&apos;ordinateur
              </h3>
              <p className="mt-s-3 text-t-s text-graphite">
                Bourrage papier au bac ou dans le four, traces ou lignes à la copie, impression pâle,
                feuille qui ne part plus ou blocage réseau : décrivez le symptôme avant l&apos;appel.
              </p>
              <Link className="lien mt-s-4 inline-block" href={ROUTES.service("reparation")}>
                Réparation et maintenance toutes marques
              </Link>
            </div>
            <div className="border-t border-filet pt-s-5">
              <h3 className="text-t-l font-semibold text-encre">
                Choix d&apos;un photocopieur ou multifonction A3 / A4
              </h3>
              <p className="mt-s-3 text-t-s text-graphite">
                Définition du format, du volume mensuel, du scan vers e-mail ou dossier et de
                l&apos;intérêt d&apos;une machine neuve ou reconditionnée à l&apos;atelier.
              </p>
              <Link className="lien mt-s-4 inline-block" href={ROUTES.service("impression")}>
                Photocopieurs et multifonctions à Grenade
              </Link>
            </div>
            <div className="border-t border-filet pt-s-5">
              <h3 className="text-t-l font-semibold text-encre">
                Équipement informatique et mobilier de bureau
              </h3>
              <p className="mt-s-3 text-t-s text-graphite">
                Postes fixes ou portables, écrans, réseau local pour 1 à 20 postes, bureaux et
                rangements adaptés au local et aux usages quotidiens.
              </p>
              <div className="mt-s-4 flex flex-wrap gap-s-5">
                <Link className="lien" href={ROUTES.service("informatique")}>
                  Informatique professionnelle
                </Link>
                <Link className="lien" href={ROUTES.service("mobilier")}>
                  Mobilier de bureau
                </Link>
              </div>
            </div>
            <div className="border-t border-filet pt-s-5">
              <h3 className="text-t-l font-semibold text-encre">
                Toners, cartouches et papier sur référence exacte
              </h3>
              <p className="mt-s-3 text-t-s text-graphite">
                Vérification de compatibilité à partir du modèle exact de votre machine avant
                retrait au comptoir ou livraison locale, ou demande directe au service.
              </p>
              <div className="mt-s-4 flex flex-wrap gap-s-5">
                <Link className="lien" href={ROUTES.service("fournitures")}>
                  Fournitures et consommables
                </Link>
                <Link className="lien" href={ROUTES.contact}>
                  Contacter le comptoir
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
