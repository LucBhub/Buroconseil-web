"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { MobileNav } from "@/components/layout/mobile-nav";
import { PassageRevers } from "@/components/layout/passage";
import { traceBattement } from "@/components/ui/battement";
import { mainNavigation, primaryCta, type NavItem } from "@/content/navigation";
import { phoneHref, site } from "@/content/site";

function isActive(pathname: string, href: string): boolean {
  const base = href.replace(/\/$/, "");
  return base !== "" && !href.startsWith("#") && pathname.startsWith(base);
}

/** Sur l'accueil, « Diagnostic » est une ancre placée après « Services ». */
function navigation(pathname: string): readonly NavItem[] {
  if (pathname !== "/") {
    return mainNavigation;
  }
  const [services, ...reste] = mainNavigation;
  return [services!, { label: "Diagnostic", href: "#diagnostic" }, ...reste];
}

const SOMBRES = ["/", "/atelier/", "/diagnostic/", "/occasion/"];

/** Page statique hors du routeur Next : on la charge comme un document. */
const TECH = "/tech/";

/** Secours si animationend ne vient pas (départ prévu à 600 ms). */
const SECOURS_MS = 900;

/** Les polices du volet, demandées dès que l'intention se voit. */
function preparerVolet() {
  void document.fonts?.load('600 1em "BC Passage Grotesk"').catch(() => {});
  void document.fonts?.load('400 1em "BC Passage Mono"').catch(() => {});
}

/**
 * En-tête fixe de 72 px. Son ton suit la section située dessous et la ligne de
 * progression avance avec la lecture : tout passe par des attributs et un
 * transform, sans re-rendu React au défilement.
 */
export function SiteHeader({ logo }: { readonly logo: ReactNode }) {
  const pathname = usePathname();
  const tete = useRef<HTMLElement>(null);
  const curseur = useRef<HTMLDivElement>(null);
  const bouton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [passage, setPassage] = useState(false);
  const attentes = useRef<number[]>([]);
  const parti = useRef(false);
  const liens = navigation(pathname);
  const tonInitial = SOMBRES.includes(pathname) ? "sombre" : "clair";

  function closeMenu() {
    setOpen(false);
    window.requestAnimationFrame(() => bouton.current?.focus());
  }

  /** Une seule navigation, que ce soit la fin d'animation ou le secours. */
  function partir() {
    if (parti.current) {
      return;
    }
    parti.current = true;
    // /tech/ est un document statique, pas une route : useRouter ne le connaît pas.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(TECH);
  }

  function ranger() {
    attentes.current.forEach((id) => window.clearTimeout(id));
    attentes.current = [];
    parti.current = false;
    setPassage(false);
  }

  /** Le revers : le volet couvre la page, puis la face Tech prend le relais. */
  function ouvrirRevers(event: React.MouseEvent<HTMLAnchorElement>) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    // Mouvement réduit : le lien natif suffit, sans volet.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(false);
      return;
    }
    event.preventDefault();
    if (attentes.current.length) {
      return;
    }
    // Le menu mobile est un <dialog> modal : ouvert, il passerait devant le volet.
    event.currentTarget.closest("dialog")?.close();
    preparerVolet();
    try {
      sessionStorage.setItem("bc-passage", `revers:${Date.now()}`);
    } catch {
      // stockage refusé : la face Tech s'ouvrira sans volet d'accueil
    }
    setPassage(true);
    attentes.current = [
      window.setTimeout(partir, SECOURS_MS),
      // navigation restée sans effet : on ne laisse pas la page masquée
      window.setTimeout(ranger, 8000),
    ];
  }

  function finDuVolet(event: React.AnimationEvent<HTMLDivElement>) {
    if (event.animationName === "passage-couvre-revers") {
      partir();
    }
  }

  // Retour du navigateur (cache arrière/avant) : le volet ne doit pas rester.
  useEffect(() => {
    function revenir(event: PageTransitionEvent) {
      if (event.persisted) {
        ranger();
      }
    }
    window.addEventListener("pageshow", revenir);
    return () => window.removeEventListener("pageshow", revenir);
  }, []);

  useEffect(() => {
    let attente = 0;

    function maj() {
      attente = 0;
      const node = tete.current;
      const trait = curseur.current;
      if (!node || !trait) {
        return;
      }

      const zones = [
        ...document.querySelectorAll<HTMLElement>(
          "#contenu > [data-ton], body > footer[data-ton]",
        ),
      ];
      const sous = zones.filter((z) => z.getBoundingClientRect().top <= 74).pop() ?? zones[0];
      let ton = sous?.dataset.ton ?? "clair";

      // La feuille du hero est devenue la page.
      if (sous?.hasAttribute("data-hero") && window.innerWidth > 900) {
        const p =
          (window.scrollY - window.innerHeight * 0.18) / (window.innerHeight * 0.5);
        if (p > 0.95 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          ton = "clair";
        }
      }
      node.dataset.ton = ton;

      const total = document.documentElement.scrollHeight - window.innerHeight;
      const largeur = node.clientWidth;
      const x = Math.max(1, (total > 0 ? window.scrollY / total : 0) * (largeur - 24));
      trait.style.transform = `translateX(${x + 8.7 - largeur}px)`;
      trait.toggleAttribute("data-actif", window.scrollY >= 4);
    }

    function demander() {
      if (!attente) {
        attente = window.requestAnimationFrame(maj);
      }
    }

    demander();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander, { passive: true });
    return () => {
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
      window.cancelAnimationFrame(attente);
    };
  }, [pathname]);

  return (
    <>
      <header ref={tete} className="tete" data-ton={tonInitial}>
        <Link href="/" className="marque" aria-label="Buro Conseil, Grenade, accueil">
          {logo}
        </Link>

        <nav className="menu" aria-label="Navigation principale">
          {liens.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={TECH}
          className="tete-revers"
          onClick={ouvrirRevers}
          onPointerEnter={preparerVolet}
          onFocus={preparerVolet}
          aria-label="Le revers : découvrir Buro Conseil Tech, DevOps, data et IA"
          title="Le revers — DevOps, data et IA"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M3 2.5h6.5L13 6v7.5H3Z" fill="none" stroke="currentColor" strokeWidth="1.3" />
            <path d="M9.5 2.5V6H13" fill="none" stroke="currentColor" strokeWidth="1.3" />
            <path d="M5.7 9h4.1M7.8 7l2 2-2 2" fill="none" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          <span>Le revers</span>
        </a>

        <a className="tete-tel tel-plaque" href={phoneHref}>
          {site.phoneDisplay}
        </a>
        <Link className="tete-devis" href={primaryCta.href}>
          {primaryCta.label}
        </Link>

        <button
          ref={bouton}
          type="button"
          className="tete-menu"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => {
            preparerVolet();
            setOpen(true);
          }}
        >
          Menu
        </button>

        <div className="progression" aria-hidden="true">
          <div ref={curseur} className="progression-curseur">
            <span />
            <svg width="8.7" height="18" viewBox="0 0 8.7 18" focusable="false">
              <path d={`M0 9.6 ${traceBattement(0, 9.6, 0.3)}`} />
            </svg>
          </div>
        </div>

        <MobileNav
          open={open}
          onClose={closeMenu}
          onRevers={ouvrirRevers}
          logo={logo}
          links={liens}
        />
      </header>

      {/* Hors de l'en-tête : son z-index créerait un contexte d'empilement. */}
      <PassageRevers actif={passage} onAnimationEnd={finDuVolet} />
    </>
  );
}
