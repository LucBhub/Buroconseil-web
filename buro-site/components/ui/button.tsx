import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export type ButtonVariant = "buro" | "lampe" | "trait";

type ButtonProps = {
  readonly children: ReactNode;
  readonly href?: string;
  readonly variant?: ButtonVariant;
  readonly className?: string;
  readonly type?: "button" | "submit";
};

function isExternal(href: string): boolean {
  return href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
}

/** Bouton de la DA : 52 px, descend de 2 px à l'appui, sans pictogramme. */
export function Button({
  children,
  href,
  variant = "buro",
  className,
  type = "button",
}: ButtonProps) {
  const classes = cn("bouton", `bouton-${variant}`, className);

  if (!href) {
    return (
      <button type={type} className={classes}>
        {children}
      </button>
    );
  }

  if (isExternal(href)) {
    return (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
