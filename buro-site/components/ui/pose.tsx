"use client";

import { useEffect } from "react";

/** Les dessins .iso-differe se posent à leur première entrée à l'écran. */
export function PoseAuDefilement() {
  useEffect(() => {
    const dessins = document.querySelectorAll(".iso-differe:not([data-vu])");
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (entree.isIntersecting) {
            entree.target.setAttribute("data-vu", "");
            observateur.unobserve(entree.target);
          }
        }
      },
      { threshold: 0.25 },
    );
    dessins.forEach((dessin) => observateur.observe(dessin));
    return () => observateur.disconnect();
  }, []);

  return null;
}
