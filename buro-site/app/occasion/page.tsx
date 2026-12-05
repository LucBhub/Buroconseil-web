import type { Metadata } from "next";
import Link from "next/link";

import { OccasionForm } from "@/components/forms/occasion-form";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Etapes } from "@/components/ui/etapes";
import { Etiquettes } from "@/components/ui/etiquettes";
import { PageHeader } from "@/components/ui/page-header";
import { occasionCategories, occasionProcess, occasionTransparency } from "@/content/occasion";
import { breadcrumbNode, graph, itemListNode, webPageNode } from "@/lib/jsonld";
import { ROUTES } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

const occasionTitle = "Bureautique d'occasion révisée | Buro Conseil Grenade";
const occasionDescription =
  "Multifonctions, imprimantes et informatique d'occasion révisés à l'atelier de Buro Conseil, à Grenade-sur-Garonne. État décrit, stock variable.";

export const metadata: Metadata = buildMetadata({
  title: occasionTitle,
  description: occasionDescription,
  path: ROUTES.occasion,
});

export default function OccasionPage() {
  const breadcrumbs = [
    { name: "Accueil", path: ROUTES.home },
    { name: "Occasion", path: ROUTES.occasion },
  ];

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({
            path: ROUTES.occasion,
            name: occasionTitle,
            description: occasionDescription,
            type: "CollectionPage",
            hasBreadcrumb: true,
          }),
          itemListNode(
            ROUTES.occasion,
            "Matériel bureautique d'occasion révisé",
            occasionCategories.map((categorie) => ({
              name: categorie.label,
              description: categorie.description,
            })),
          ),
          breadcrumbNode(breadcrumbs),
        )}
      />

      <section
        className="bande-brique occasion-etiquettes-bande"
        data-ton="sombre"
        aria-labelledby="occasion-titre"
      >
        <PageHeader
          breadcrumbs={
            <Breadcrumbs
              items={[
                { label: "Accueil", href: ROUTES.home },
                { label: "Occasion" },
              ]}
            />
          }
          id="occasion-titre"
          title={
            <>
              Du matériel <span className="accent">révisé</span>, pas du matériel abandonné.
            </>
          }
          intro="Photocopieurs, multifonctions A3/A4, imprimantes et postes informatiques d'occasion révisés à Grenade-sur-Garonne. Le stock change vite : le passage à l'atelier et la disponibilité sont précisés avant toute proposition."
          ligne={false}
        />
        <div className="enveloppe">
          <Etiquettes liens niveau={2} />
        </div>
      </section>

      <section className="bande bande-nuit" data-ton="sombre" aria-labelledby="passages-titre">
        <div className="enveloppe">
          <h2 id="passages-titre">Quatre passages avant de repartir.</h2>
          <Etapes etapes={occasionProcess} />
        </div>
      </section>

      <section className="bande bande-papier" data-ton="clair" aria-labelledby="controles-titre">
        <div className="enveloppe">
          <h2 id="controles-titre">Contrôles en atelier avant mise en vente</h2>
          <div className="mt-s-6 grid gap-s-6 md:grid-cols-3">
            {occasionCategories.map((categorie) => (
              <div key={categorie.slug} className="border-t border-filet pt-s-5">
                <h3 className="text-t-l font-semibold text-encre">{categorie.label}</h3>
                <ul className="mt-s-4 grid gap-s-2 text-t-s text-graphite">
                  {categorie.checks.map((check) => (
                    <li key={check}>{check}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-s-6 flex flex-wrap gap-s-5">
            <Link className="lien" href={ROUTES.service("reparation")}>
              Notre atelier de réparation et révision
            </Link>
            <Link className="lien" href={ROUTES.service("informatique")}>
              Postes de travail et informatique
            </Link>
          </div>
        </div>
      </section>

      <section className="bande bande-calque" data-ton="clair" aria-labelledby="transparence-titre">
        <div className="enveloppe">
          <h2 id="transparence-titre">Transparence</h2>
          <p className="transparence-texte">{occasionTransparency}</p>
          <p className="transparence-texte">
            Besoin d&apos;aide pour choisir un{" "}
            <Link
              className="font-semibold underline decoration-filet underline-offset-4 hover:text-buro"
              href={ROUTES.service("impression")}
            >
              photocopieur ou multifonction
            </Link>{" "}
            ? La fiche impression détaille les formats, le scan et l&apos;installation.
          </p>
        </div>
      </section>

      <section
        id="disponibilites"
        className="bande bande-papier"
        data-ton="clair"
        aria-labelledby="disponibilites-titre"
      >
        <div className="enveloppe demande">
          <div>
            <h2 id="disponibilites-titre">Vous cherchez un modèle précis&nbsp;?</h2>
            <p className="chapeau-texte">
              Dites-nous le format, le volume et, si vous le souhaitez, un budget
              indicatif. Aucun prix ni délai n&apos;est promis avant vérification.
            </p>
          </div>
          <div className="formulaire">
            <OccasionForm />
          </div>
        </div>
      </section>
    </>
  );
}
