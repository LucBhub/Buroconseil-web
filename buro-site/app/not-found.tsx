import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { phoneHref, site } from "@/content/site";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Page introuvable — Buro Conseil · Grenade" },
  description:
    "Cette page n'existe pas ou a été déplacée. Retrouvez les services, l'atelier et les coordonnées de Buro Conseil à Grenade-sur-Garonne.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bande-halle introuvable" data-ton="sombre" aria-labelledby="introuvable">
      <PageHeader
        id="introuvable"
        title="Cette page n'existe pas."
        intro="Le lien est peut-être ancien, ou la page a été déplacée. Le plus simple reste de nous appeler : nous vous orientons."
        actions={
          <>
            <Button href={phoneHref} variant="lampe">
              {site.phoneDisplay}
            </Button>
            <Button href={ROUTES.home} variant="trait">
              Retour à l&apos;accueil
            </Button>
            <Button href={ROUTES.services} variant="trait">
              Voir les services
            </Button>
          </>
        }
      />
    </section>
  );
}
