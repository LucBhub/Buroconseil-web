"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type ServiceTabsProps = {
  readonly onglets: readonly { readonly slug: string; readonly nom: string }[];
  /** Un panneau par métier, rendu côté serveur, dans le même ordre. */
  readonly panneaux: readonly ReactNode[];
  readonly symbole: string;
};

/**
 * Les cinq métiers : liste à onglets (flèches, Origine, Fin) et établi.
 * Les panneaux sont empilés dans la même case : aucun saut de hauteur.
 */
export function ServiceTabs({ onglets, panneaux, symbole }: ServiceTabsProps) {
  const [actif, setActif] = useState(0);
  const boutons = useRef<(HTMLButtonElement | null)[]>([]);
  const etabli = useRef<HTMLDivElement>(null);

  function choisir(index: number) {
    setActif(index);
    const zone = etabli.current;
    if (!zone || window.innerWidth > 900) {
      return;
    }
    // Mobile : amène l'établi à l'écran s'il est hors champ.
    if (zone.getBoundingClientRect().top > window.innerHeight * 0.7) {
      const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      zone.scrollIntoView({ block: "start", behavior: calme ? "auto" : "smooth" });
    }
  }

  function clavier(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const pas: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    let suivant: number;
    if (event.key === "Home") {
      suivant = 0;
    } else if (event.key === "End") {
      suivant = onglets.length - 1;
    } else if (event.key in pas) {
      suivant = (index + pas[event.key]! + onglets.length) % onglets.length;
    } else {
      return;
    }
    event.preventDefault();
    setActif(suivant);
    boutons.current[suivant]?.focus();
  }

  return (
    <div className="comptoir">
      <div
        className="rayons"
        role="tablist"
        aria-label="Les cinq métiers"
        aria-orientation="vertical"
      >
        {onglets.map((onglet, index) => (
          <button
            key={onglet.slug}
            ref={(node) => {
              boutons.current[index] = node;
            }}
            type="button"
            role="tab"
            className="rayon-btn"
            data-metier={onglet.slug}
            id={`onglet-${onglet.slug}`}
            aria-controls={`panneau-${onglet.slug}`}
            aria-selected={index === actif}
            tabIndex={index === actif ? 0 : -1}
            onClick={() => choisir(index)}
            onKeyDown={(event) => clavier(event, index)}
          >
            <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
              <path d={symbole} />
            </svg>
            {onglet.nom}
          </button>
        ))}
      </div>

      <div ref={etabli} className="etabli">
        {onglets.map((onglet, index) => (
          <div
            key={onglet.slug}
            className="panneau"
            data-metier={onglet.slug}
            role="tabpanel"
            id={`panneau-${onglet.slug}`}
            aria-labelledby={`onglet-${onglet.slug}`}
            data-actif={index === actif ? "" : undefined}
            tabIndex={index === actif ? 0 : -1}
          >
            {panneaux[index]}
          </div>
        ))}
      </div>
    </div>
  );
}
