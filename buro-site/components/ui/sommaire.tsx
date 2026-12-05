"use client";

import { useEffect, useRef, useState } from "react";

import { traceBattement } from "@/components/ui/battement";

type SommaireProps = {
  readonly entrees: readonly { readonly id: string; readonly nom: string }[];
};

/**
 * Sommaire collant des services : les noms sur la ligne signal, le battement se
 * place sous la section lue. En mobile, rangée défilable.
 */
export function Sommaire({ entrees }: SommaireProps) {
  const [actif, setActif] = useState<string | null>(null);
  const rangee = useRef<HTMLDivElement>(null);
  const battement = useRef<SVGSVGElement>(null);

  useEffect(() => {
    let attente = 0;
    function maj() {
      attente = 0;
      let courant: string | null = null;
      for (const entree of entrees) {
        const section = document.getElementById(entree.id);
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          courant = entree.id;
        }
      }
      setActif(courant);
    }
    function demander() {
      if (!attente) {
        attente = requestAnimationFrame(maj);
      }
    }
    demander();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander, { passive: true });
    return () => {
      cancelAnimationFrame(attente);
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
    };
  }, [entrees]);

  useEffect(() => {
    const conteneur = rangee.current;
    const trait = battement.current;
    if (!conteneur || !trait) {
      return;
    }
    const lien = conteneur.querySelector<HTMLElement>(`a[href="#${actif ?? entrees[0]?.id}"]`);
    if (!lien) {
      return;
    }
    trait.style.transform = `translateX(${lien.offsetLeft}px)`;
    if (conteneur.scrollWidth > conteneur.clientWidth) {
      conteneur.scrollTo({ left: actif ? lien.offsetLeft - 16 : 0 });
    }
  }, [actif, entrees]);

  return (
    <nav className="sommaire" aria-label="Les cinq services">
      <div className="enveloppe">
        <div ref={rangee} className="sommaire-defile">
          <div className="sommaire-piste">
            <ul>
              {entrees.map((entree) => (
                <li key={entree.id} data-metier={entree.id}>
                  <a href={`#${entree.id}`} aria-current={entree.id === actif ? "true" : undefined}>
                    {entree.nom}
                  </a>
                </li>
              ))}
            </ul>
            <span className="sommaire-ligne" aria-hidden="true" />
            <svg
              ref={battement}
              className="sommaire-battement"
              width="17.4"
              height="28.8"
              viewBox="0 0 17.4 28.8"
              aria-hidden="true"
              focusable="false"
            >
              <path d={`M0 19.2 ${traceBattement(0, 19.2, 0.6)}`} />
            </svg>
          </div>
        </div>
      </div>
    </nav>
  );
}
