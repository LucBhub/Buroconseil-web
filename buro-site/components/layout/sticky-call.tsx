"use client";

import { useEffect, useState } from "react";

import { phoneHref, site } from "@/content/site";

/**
 * Barre d'appel mobile : après 60 % du premier écran. Le pied réserve sa place.
 */
export function StickyCall() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <a href={phoneHref} className="barre-appel">
      Appeler le {site.phoneDisplay}
    </a>
  );
}
