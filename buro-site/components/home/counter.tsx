"use client";

import { useEffect, useRef, useState } from "react";

import { traceBattement } from "@/components/ui/battement";
import { timeline } from "@/content/timeline";

const ANNEES = timeline.map((jalon) => Number(jalon.year));
const DEBUT = ANNEES[0]!;
const FIN = ANNEES[ANNEES.length - 1]!;
const DERNIER = ANNEES.length - 1;

const borne = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const pos = (annee: number) => (annee - DEBUT) / (FIN - DEBUT);

/** La frise-signal : un battement par jalon, car chaque jalon est un événement. */
function frise(largeur: number, jusqua: number) {
  const y = 40;
  const k = largeur < 600 ? 0.55 : 0.9;
  const marques = ANNEES.map((a) => borne(pos(a) * largeur - 14 * k, 0, largeur - 30 * k));

  let fond = `M0 ${y}`;
  for (const x of marques) {
    fond += ` ${traceBattement(x, y, k)}`;
  }
  fond += ` L${largeur} ${y}`;

  const tete = jusqua * largeur;
  let trace = `M0 ${y}`;
  let dernier = 0;
  for (const x of marques) {
    if (x <= tete + 1) {
      trace += ` ${traceBattement(x, y, k)}`;
      dernier = x + 29 * k;
    }
  }
  trace += ` L${Math.max(tete, dernier)} ${y}`;
  return { fond, trace };
}

const FINALE = frise(1000, 1);

/**
 * Compteur à tambours. Rendu serveur dans son état final (année en cours,
 * quatre récits, frise complète) ; le mode collant de motion.md §9 s'active
 * avec html[data-compteur="anime"] : 35 % d'arrêt, 45 % de comptage, 20 %
 * d'arrêt par intervalle.
 */
export function Counter() {
  const section = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [vue, setVue] = useState({ annee: FIN, etape: DERNIER });

  useEffect(() => {
    const node = section.current;
    const dessin = svg.current;
    if (!node || !dessin) {
      return;
    }
    const racine = document.documentElement;
    const grand = window.matchMedia("(min-width: 901px) and (min-height: 600px)");
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)");
    let attente = 0;
    let anneeTracee = -1;
    let largeurTracee = -1;

    function maj() {
      attente = 0;
      let annee = FIN;
      let etape = DERNIER;

      if (racine.dataset.compteur === "anime") {
        const r = node!.getBoundingClientRect();
        const course = Math.max(r.height - window.innerHeight, 1);
        const t = borne(-r.top / course) * DERNIER;
        const i = Math.min(DERNIER - 1, Math.floor(t));
        const f = borne((t - i - 0.35) / 0.45);
        annee = Math.round(ANNEES[i]! + (ANNEES[i + 1]! - ANNEES[i]!) * f);
        etape = f >= 0.999 ? i + 1 : i;
      }

      setVue((v) => (v.annee === annee && v.etape === etape ? v : { annee, etape }));

      const largeur = dessin!.clientWidth || 1000;
      if (annee !== anneeTracee || largeur !== largeurTracee) {
        anneeTracee = annee;
        largeurTracee = largeur;
        const d = frise(largeur, pos(annee));
        dessin!.setAttribute("viewBox", `0 0 ${largeur} 60`);
        dessin!.querySelector(".frise-fond")!.setAttribute("d", d.fond);
        dessin!.querySelector(".frise-trace")!.setAttribute("d", d.trace);
      }
    }

    function demander() {
      if (!attente) {
        attente = requestAnimationFrame(maj);
      }
    }

    function mode() {
      racine.toggleAttribute("data-compteur", false);
      if (grand.matches && !calme.matches) {
        racine.setAttribute("data-compteur", "anime");
      }
      demander();
    }

    mode();
    grand.addEventListener("change", mode);
    calme.addEventListener("change", mode);
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander, { passive: true });
    return () => {
      cancelAnimationFrame(attente);
      grand.removeEventListener("change", mode);
      calme.removeEventListener("change", mode);
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
    };
  }, []);

  return (
    <section
      ref={section}
      id="atelier"
      className="compteur"
      data-ton="clair"
      aria-labelledby="compteur-titre"
    >
      <div className="compteur-fixe">
        <div className="enveloppe compteur-grille">
          <h2 id="compteur-titre">Le compteur tourne depuis {DEBUT}.</h2>

          <div className="tambours" role="img" aria-label={`Année ${vue.annee}`}>
            {String(vue.annee)
              .split("")
              .map((chiffre, i) => (
                <div key={i} className="tambour" aria-hidden="true">
                  <ol style={{ transform: `translateY(-${Number(chiffre) * 10}%)` }}>
                    {Array.from({ length: 10 }, (_, n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ol>
                </div>
              ))}
          </div>

          <ol className="recits">
            {timeline.map((jalon, i) => (
              <li key={jalon.year} className="recit" data-actif={i === vue.etape ? "" : undefined}>
                <h3>
                  <span className="sr-only">{jalon.year} : </span>
                  {jalon.title}
                </h3>
                <p>{jalon.text}</p>
              </li>
            ))}
          </ol>

          <div className="frise" aria-hidden="true">
            <svg ref={svg} viewBox="0 0 1000 60" preserveAspectRatio="none" focusable="false">
              <path className="frise-fond" d={FINALE.fond} />
              <path className="frise-trace" d={FINALE.trace} />
            </svg>
            <ol>
              {ANNEES.map((annee) => (
                <li
                  key={annee}
                  style={{ left: `${pos(annee) * 100}%` }}
                  data-atteint={annee <= vue.annee ? "" : undefined}
                  data-courant={annee === ANNEES[vue.etape] ? "" : undefined}
                >
                  {annee}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
