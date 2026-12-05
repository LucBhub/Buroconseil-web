"use client";

import Link from "next/link";
import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

import { primaryCta, type NavItem } from "@/content/navigation";
import { phoneHref, site } from "@/content/site";

type MobileNavProps = {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly onRevers: (event: MouseEvent<HTMLAnchorElement>) => void;
  readonly logo: ReactNode;
  readonly links: readonly NavItem[];
};

/**
 * Menu mobile en <dialog> natif : piège de focus, Échap et retour du focus.
 */
export function MobileNav({ open, onClose, onRevers, logo, links }: MobileNavProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      id="menu-mobile"
      aria-label="Menu"
      className="volet"
      data-ton="sombre"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key !== "Tab") {
          return;
        }
        const focusables = Array.from(
          dialogRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ) ?? [],
        ).filter((node) => node.offsetParent !== null);
        if (focusables.length === 0) {
          return;
        }
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }}
    >
      <div className="volet-interieur">
        <div className="volet-tete">
          {logo}
          <button type="button" className="tete-menu" onClick={onClose}>
            Fermer
          </button>
        </div>

        <nav aria-label="Navigation mobile">
          <ul className="volet-liens">
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={onClose}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a href="/tech/" className="volet-revers" onClick={onRevers}>
          <span>Le revers</span>
          <small>DevOps, data et IA</small>
        </a>

        <div className="volet-bas">
          <a href={phoneHref} className="tel-plaque" onClick={onClose}>
            {site.phoneDisplay}
          </a>
          <Link href={primaryCta.href} className="bouton bouton-lampe" onClick={onClose}>
            {primaryCta.label}
          </Link>
          <p>
            {site.address.street}
            <br />
            {site.address.postalCode} {site.address.city}
          </p>
        </div>
      </div>
    </dialog>
  );
}
