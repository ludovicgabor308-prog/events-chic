import Link from "next/link";
import { Photo } from "@/components/photo";
import { Parasol, RingText } from "@/components/parasol";
import { moods } from "@/components/service/mood";
import type { Service } from "@/lib/services";
import { waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * First screen of an event page: the title on the left, the main photo in
 * an arch on the right (like the white ceremony arch in the garden) and a
 * second photo overlapping it.
 */
export function ServiceHero({ service, crumb = "Evenimente" }: { service: Service; crumb?: string }) {
  const m = moods[service.mood];
  return (
    <section className={cn("relative overflow-hidden", m.bg, m.fg)}>
      <div className="mx-auto grid max-w-[88rem] items-end gap-14 px-5 pt-36 pb-20 md:px-10 md:pt-44 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28">
        <div>
          <p data-reveal className="t-label flex flex-wrap items-center gap-3 opacity-70">
            <Link href={crumb === "Evenimente" ? "/evenimente" : "/"} className="link-draw">
              {crumb}
            </Link>
            <span className="h-px w-8 bg-current" />
            <span>{service.name}</span>
          </p>
          <h1 data-split className="t-h1 mt-8">
            {service.title} <span className={cn("t-it", m.accent)}>{service.accent}</span>
          </h1>
          <p data-reveal className="t-lead mt-8 max-w-xl opacity-85">
            {service.intro}
          </p>
          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <a href={waLink(service.whatsapp)} target="_blank" rel="noopener noreferrer" className={cn("btn", m.dark ? "btn-light" : "btn-plum")}>
              Verifică data
            </a>
            <a href="#povestea" className={cn("btn", m.dark ? "btn-line-light" : "btn-line")}>
              Citește povestea
            </a>
          </div>
          <p data-reveal className="t-label mt-12 max-w-xl leading-loose opacity-60">
            {service.kicker}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem]">
          <Photo
            id={service.hero}
            reveal="up"
            parallax={14}
            priority
            className="aspect-[4/5] rounded-t-[999px] rounded-b-[2rem]"
            sizes="(min-width: 1024px) 34rem, 90vw"
          />
          <Photo
            id={service.heroSmall}
            reveal="center"
            revealDelay={0.5}
            className="absolute -bottom-10 -left-6 aspect-square w-[42%] rounded-full border-[8px] border-current md:-left-14"
            sizes="240px"
          />
          <div data-reveal className="absolute -top-8 -right-4 size-28 md:size-32">
            <RingText id={`ring-${service.slug}`} text={`${service.name} · Chic Event · `} className="spin-slow absolute inset-0" />
            <Parasol className="absolute inset-[28%]" />
          </div>
        </div>
      </div>
    </section>
  );
}
