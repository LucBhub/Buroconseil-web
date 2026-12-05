import { cn } from "@/lib/cn";

export type AccordionItem = {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
};

type AccordionProps = {
  readonly items: readonly AccordionItem[];
  readonly className?: string;
};

/**
 * Accordéon sans JavaScript : <details>/<summary> natifs.
 * Clavier, lecteurs d'écran et recherche dans la page fonctionnent sans hydratation.
 */
export function Accordion({ items, className }: AccordionProps) {
  return (
    <div className={cn("border-t border-filet", className)}>
      {items.map((item) => (
        <details key={item.id} className="group border-b border-filet">
          <summary className="flex min-h-14 items-center justify-between gap-s-4 py-s-4 text-t-l font-semibold text-encre transition-colors hover:text-buro">
            <span>{item.question}</span>
            <span
              aria-hidden="true"
              className="shrink-0 text-t-h3 font-normal leading-none text-buro transition-transform duration-150 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="max-w-mesure pb-s-5 text-graphite">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
