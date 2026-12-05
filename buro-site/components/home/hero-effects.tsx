"use client";

import { useEffect } from "react";

import { traceBattement } from "@/components/ui/battement";

const borne = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * Mouvements du hero (motion.md §3 à 5), sans bibliothèque ni re-rendu :
 * - la ligne sort de l'axe des rouleaux et son battement suit la souris ;
 * - au défilement, la feuille devient la page (clip-path d'une nappe) ;
 * - l'impression ne se joue qu'une fois par session.
 */
export function HeroEffects() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (!hero) {
      return;
    }
    const signal = hero.querySelector<SVGSVGElement>(".signal");
    const rouleaux = hero.querySelector<HTMLElement>(".rouleaux");
    const guichet = hero.querySelector<HTMLElement>(".guichet");
    const feuille = hero.querySelector<HTMLElement>(".feuille");
    const nappe = hero.querySelector<HTMLElement>(".nappe");
    if (!signal || !rouleaux || !guichet || !feuille || !nappe) {
      return;
    }
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)");

    let cible = 0;
    let position: number | null = null;
    let anime = 0;
    let attente = 0;

    try {
      sessionStorage.setItem("bc-hero-vu", "1");
    } catch {
      /* stockage indisponible : l'impression pourra se rejouer */
    }
    const imprime = window.setTimeout(
      () => document.documentElement.setAttribute("data-impression", "deja"),
      2900,
    );

    function geometrie() {
      const h = hero!.getBoundingClientRect();
      const r = rouleaux!.getBoundingClientRect();
      const g = guichet!.getBoundingClientRect();
      return {
        debut: r.right - h.left + 20,
        y: r.top - h.top + 46,
        fin: h.width,
        colonne: g.left - h.left,
      };
    }

    function dessiner() {
      const { debut, y, fin, colonne } = geometrie();
      position ??= colonne + 40;
      const x = borne(position, debut + 6, fin - 70);
      const d = `M${debut} ${y} ${traceBattement(x, y, 1.55)} L${fin} ${y}`;
      signal!.querySelectorAll("path").forEach((p) => p.setAttribute("d", d));
    }

    function suivre() {
      position = (position ?? cible) + (cible - (position ?? cible)) * 0.12;
      dessiner();
      anime = Math.abs(cible - position) > 0.5 ? requestAnimationFrame(suivre) : 0;
    }

    function pointeur(event: PointerEvent) {
      if (calme.matches || event.pointerType !== "mouse") {
        return;
      }
      const { debut } = geometrie();
      cible = Math.max(debut + 6, event.clientX - hero!.getBoundingClientRect().left - 24);
      if (!anime) {
        anime = requestAnimationFrame(suivre);
      }
    }

    /* La feuille s'élargit jusqu'aux bords, sous le texte. */
    function nappage() {
      attente = 0;
      const p =
        calme.matches || window.innerWidth <= 900
          ? 0
          : borne((window.scrollY - window.innerHeight * 0.18) / (window.innerHeight * 0.5));
      hero!.style.setProperty("--p", p.toFixed(3));
      if (p <= 0) {
        nappe!.style.display = "none";
        return;
      }
      const h = hero!.getBoundingClientRect();
      const f = feuille!.getBoundingClientRect();
      const r = rouleaux!.getBoundingClientRect();
      const t = p * p * (3 - 2 * p);
      const gauche = (f.left - h.left) * (1 - t);
      const droite = (h.right - f.right) * (1 - t);
      nappe!.style.display = "block";
      nappe!.style.top = `${r.bottom - h.top - 8}px`;
      nappe!.style.clipPath = `inset(0 ${droite}px 0 ${gauche}px)`;
    }

    function demander() {
      if (!attente) {
        attente = requestAnimationFrame(nappage);
      }
    }

    function redimensionner() {
      position = null;
      dessiner();
      demander();
    }

    dessiner();
    demander();
    void document.fonts.ready.then(redimensionner);
    hero.addEventListener("pointermove", pointeur);
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", redimensionner, { passive: true });

    return () => {
      window.clearTimeout(imprime);
      cancelAnimationFrame(anime);
      cancelAnimationFrame(attente);
      hero.removeEventListener("pointermove", pointeur);
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", redimensionner);
    };
  }, []);

  return null;
}
