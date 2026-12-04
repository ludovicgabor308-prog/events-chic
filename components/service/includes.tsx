import { moods } from "@/components/service/mood";
import type { Service } from "@/lib/services";
import { cn, pad } from "@/lib/utils";

/** What the event includes, as a calm numbered grid. */
export function Includes({ service }: { service: Service }) {
  const m = moods[service.mood];
  return (
    <section aria-labelledby="includes-title" className={cn(m.dark ? "bg-blush/50" : m.soft)}>
      <div className="mx-auto max-w-[88rem] px-5 py-20 md:px-10 md:py-36">
        <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
          <h2 id="includes-title" data-split className="t-h2">
            Ce pregătim <span className="t-it text-mauve">pentru voi</span>
          </h2>
          <p data-reveal className="t-body max-w-md text-ink/70 md:justify-self-end">
            Tot ce vezi mai jos se adaptează evenimentului vostru. Detaliile exacte le stabilim împreună pe WhatsApp.
          </p>
        </div>
        <ul className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {service.includes.map((item, i) => (
            <li key={item.title} data-reveal className="group border-t border-plum/15 py-8">
              <span className="font-display text-lg text-mauve tabular-nums">{pad(i + 1)}</span>
              <h3 className="t-h3 mt-3 transition-transform duration-700 ease-[var(--ease-out)] group-hover:translate-x-2">{item.title}</h3>
              <p className="t-body mt-3 text-ink/70">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
