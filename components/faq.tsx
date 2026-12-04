import { cn } from "@/lib/utils";

/** Accordion with native <details>; opens smoothly where supported. */
export function Faq({
  items,
  title = "Întrebări",
  accent = "frecvente",
  className,
}: {
  items: { q: string; a: string }[];
  title?: string;
  accent?: string;
  className?: string;
}) {
  return (
    <section className={cn("mx-auto max-w-[88rem] px-5 py-18 md:px-10 md:py-36", className)}>
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p data-reveal className="t-label text-mauve">
            Ce ne întreabă lumea
          </p>
          <h2 data-split className="t-h2 mt-5">
            {title} <span className="t-it text-mauve">{accent}</span>
          </h2>
        </div>
        <div className="border-t border-line">
          {items.map((item, i) => (
            <details key={i} data-reveal className="faq group border-b border-line">
              <summary className="focus-ring flex items-center justify-between gap-6 py-7 text-left">
                <span className="font-display text-2xl leading-tight md:text-3xl">{item.q}</span>
                <span className="faq-icon relative flex size-10 shrink-0 items-center justify-center rounded-full border border-line group-hover:border-mauve">
                  <span className="absolute h-px w-3.5 bg-current" />
                  <span className="absolute h-3.5 w-px bg-current" />
                </span>
              </summary>
              <p className="t-body max-w-2xl pb-8 text-ink/75">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
