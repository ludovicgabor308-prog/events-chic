import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/closing-cta";
import { PageShell } from "@/components/page-shell";
import { Photo } from "@/components/photo";
import { services } from "@/lib/services";
import { cn, pad } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Evenimente",
  description:
    "Cununii civile, botezuri, gender reveal, aniversări, burlăcițe, petreceri private și zile la piscină, într-o grădină privată din Iași.",
  alternates: { canonical: "/evenimente" },
};

export default function EventsPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-[88rem] px-5 pt-40 pb-16 md:px-10 md:pt-48">
        <p data-reveal className="t-label text-mauve">
          Evenimente · Chic Event Iași
        </p>
        <h1 data-split className="t-mega mt-6 max-w-6xl">
          Aceeași grădină, <span className="t-it text-mauve">șapte povești.</span>
        </h1>
        <p data-reveal className="t-lead mt-10 max-w-2xl text-ink/75">
          Piscina încălzită, jacuzziul și grădina rămân aceleași. Tot restul se schimbă după voi: florile, masa, culorile, muzica și lumina de seară.
        </p>
      </section>

      <section aria-label="Toate evenimentele" className="mx-auto max-w-[88rem] px-5 pb-32 md:px-10">
        <div className="grid gap-x-8 gap-y-20 md:grid-cols-2">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              href={`/${s.slug}`}
              data-cursor="Descoperă"
              className={cn("group block", i % 2 === 1 && "md:mt-40")}
            >
              <div className="overflow-hidden rounded-[2rem]">
                <div className="transition-transform duration-[1400ms] ease-[var(--ease-out)] group-hover:scale-[1.05]">
                  <Photo id={s.cover} reveal="up" parallax={12} priority={i === 0} className="aspect-[4/5]" sizes="(min-width: 768px) 45vw, 100vw" />
                </div>
              </div>
              <div className="mt-7 flex items-start gap-5">
                <span className="font-display text-xl text-mauve tabular-nums">{pad(i + 1)}</span>
                <div>
                  <h2 data-split className="t-h2">
                    {s.name}
                  </h2>
                  <p data-reveal className="t-body mt-4 max-w-md text-ink/70">
                    {s.intro}
                  </p>
                  <span data-reveal className="t-label mt-6 inline-flex items-center gap-3 text-plum">
                    Citește povestea
                    <span className="h-px w-10 bg-current transition-[width] duration-700 ease-[var(--ease-out)] group-hover:w-16" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <ClosingCta photo="archBalloons" />
    </PageShell>
  );
}
