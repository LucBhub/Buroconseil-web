import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export const controlClass = "champ-controle";

export function fieldDescribedBy(
  id: string,
  hint?: string,
  error?: string,
): string | undefined {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(
    (value): value is string => value !== null,
  );
  return ids.length > 0 ? ids.join(" ") : undefined;
}

type FieldProps = {
  readonly id: string;
  readonly label: string;
  readonly hint?: string;
  readonly error?: string;
  readonly required?: boolean;
  readonly className?: string;
  /** Le contrôle (input, select, textarea) avec son id et son aria-describedby. */
  readonly children: ReactNode;
};

/** Libellé visible au-dessus ; l'aide et l'erreur sous le champ. */
export function Field({
  id,
  label,
  hint,
  error,
  required,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cn("champ", className)}>
      <label htmlFor={id}>
        {label}
        {required ? null : <span> (facultatif)</span>}
      </label>

      {children}

      {hint ? (
        <p id={`${id}-hint`} className="champ-aide">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={`${id}-error`} className="champ-erreur">
          {error}
        </p>
      ) : null}
    </div>
  );
}
