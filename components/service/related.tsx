import Link from "next/link";
import { Photo } from "@/components/photo";
import { type Service, services } from "@/lib/services";

/** Three other events, so the story continues. */
export function Related({ current }: { current: string }) {
  const index = Math.max(0, services.findIndex((s) => s.slug === current));
  const picks: Service[] = [1, 2, 3].map((k) => services[(index + k) % services.length]).filter((s) => s.slug !== current);
  return (
    <section aria-labelledby="related-title" className="mx-auto max-w-[88rem] px-5 pb-28 md:px-10 md:pb-36">
      <div className="flex items-end justify-between gap-6 border-t border-line pt-16">
        <h2 id="related-title" data-split className="t-h2">
          Alte <span className="t-it text-mauve">povești</span>
        </h2>
        <Link href="/evenimente" className="link-draw t-label">
          Toate evenimentele
        </Link>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {picks.map((s) => (
          <Link key={s.slug} href={`/${s.slug}`} data-reveal data-cursor="Vezi" className="group block">
            <div className="overflow-hidden rounded-[1.5rem]">
              <div className="transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-105">
                <Photo id={s.cover} className="aspect-[4/5]" sizes="(min-width: 768px) 30vw, 100vw" />
              </div>
            </div>
            <p className="t-label mt-5 text-mauve">{s.tags[0]}</p>
            <h3 className="t-h3 mt-2">
              {s.title} <span className="t-it">{s.accent}</span>
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
