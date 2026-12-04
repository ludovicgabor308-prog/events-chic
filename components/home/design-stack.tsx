"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { blurProps, type PhotoKey, photos } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const looks: { photo: PhotoKey; name: string; palette: string[] }[] = [
  { photo: "tableGerbera", name: "Gerbera & lumânări crem", palette: ["#b8262f", "#efe3cf", "#a28b63"] },
  { photo: "tableBlackGold", name: "Alb, negru & auriu", palette: ["#111111", "#f7f4ee", "#c8a46b"] },
  { photo: "tablePeony", name: "Bujor roz & salvie", palette: ["#efb7c4", "#9fb08f", "#8a8d90"] },
  { photo: "revealTable", name: "Roz & bleu, pentru întrebarea cea mare", palette: ["#f3c4cf", "#9cc3e6", "#ffffff"] },
  { photo: "dessert", name: "Candy bar în roz", palette: ["#f19db4", "#fbe3e8", "#5c2f2a"] },
];

const angles = [-6, 4, -3, 7, -2];

function Palette({ colors }: { colors: string[] }) {
  return (
    <div className="flex gap-2">
      {colors.map((c) => (
        <span key={c} className="size-5 rounded-full ring-1 ring-plum/15" style={{ backgroundColor: c }} />
      ))}
    </div>
  );
}

/**
 * "Every table tells a story".
 *
 * Desktop: the section pins and the table designs are dealt onto a pile one
 * by one, like photos laid on a table; the name and palette of the top card
 * follow. Only transforms and opacity animate, so it stays on the GPU.
 *
 * Phones and tablets: no pinning at all. The designs sit in a native
 * swipe carousel with scroll-snap and a small progress bar: smooth on any
 * phone, nothing fights the thumb.
 */
export function DesignStack() {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      const media = gsap.matchMedia();
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-look]", scope);
        const shades = gsap.utils.toArray<HTMLElement>("[data-look-shade]", scope);
        const names = gsap.utils.toArray<HTMLElement>("[data-look-name]", scope);
        gsap.set(cards.slice(1), { yPercent: 140, rotate: (i: number) => angles[i + 1] * 3 });
        gsap.set(cards[0], { rotate: angles[0] });
        gsap.set(names.slice(1), { yPercent: 100, autoAlpha: 0 });

        const tl = gsap.timeline({
          scrollTrigger: { trigger: scope, start: "top top", end: `+=${cards.length * 60}%`, pin: true, scrub: 0.6 },
        });
        cards.slice(1).forEach((card, i) => {
          tl.to(card, { yPercent: 0, rotate: angles[i + 1], duration: 1, ease: "power2.out" }, i)
            .to(cards[i], { scale: 0.92, duration: 1, ease: "none" }, i)
            .to(shades[i], { opacity: 0.25, duration: 1, ease: "none" }, i)
            .to(names[i], { yPercent: -100, autoAlpha: 0, duration: 0.5 }, i + 0.2)
            .fromTo(names[i + 1], { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5 }, i + 0.5);
        });
        tl.to({}, { duration: 0.4 });
      });
    },
    { scope: root },
  );

  const onRailScroll = () => {
    const el = rail.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    setCurrent(Math.round(el.scrollLeft / (card.offsetWidth + 16)));
  };

  return (
    <section ref={root} aria-labelledby="design-title" className="relative overflow-hidden bg-blush/60">
      <div className="mx-auto grid max-w-[88rem] items-center gap-10 py-20 lg:min-h-[100svh] lg:grid-cols-[1fr_1.05fr] lg:px-10 lg:py-0">
        <div className="relative z-10 px-5 md:px-10 lg:px-0">
          <p data-reveal className="t-label text-mauve">
            Design personalizat
          </p>
          <h2 id="design-title" data-split className="t-h1 mt-5">
            Fiecare masă <span className="t-it text-mauve">spune o poveste.</span>
          </h2>
          <p data-reveal className="t-lead mt-7 max-w-md text-ink/75">
            Nu avem un decor pe care îl punem la toată lumea. Ne spui ce sărbătorești și ce iubești, iar noi construim florile, masa și lumina în jurul tău.
          </p>
          {/* Desktop: name and palette of the top card. */}
          <div className="relative mt-10 hidden h-20 overflow-hidden lg:block">
            {looks.map((l, i) => (
              <div key={l.name} data-look-name className={`absolute inset-x-0 top-0 ${i > 0 ? "motion-reduce:hidden" : ""}`}>
                <p className="font-display text-3xl italic">{l.name}</p>
                <div className="mt-3">
                  <Palette colors={l.palette} />
                </div>
              </div>
            ))}
          </div>
          <Link href="/design-si-catering" className="btn btn-plum mt-8 hidden lg:inline-flex">
            Descoperă designul
          </Link>
        </div>

        {/* Desktop: the pile. */}
        <div className="relative mx-auto hidden aspect-[4/5] w-full max-w-[30rem] lg:block">
          {looks.map((l, i) => (
            <div
              key={l.name}
              data-look
              className="absolute inset-0 overflow-hidden rounded-[1.75rem] border-[10px] border-paper bg-paper shadow-[0_40px_80px_-30px_rgb(46_20_38/0.5)] will-change-transform"
              style={{ zIndex: i }}
            >
              <Image src={photos[l.photo].src} alt={photos[l.photo].alt} fill sizes="30rem" className="object-cover" {...blurProps(photos[l.photo])} />
              <div data-look-shade className="absolute inset-0 bg-plum opacity-0" />
            </div>
          ))}
        </div>

        {/* Phones and tablets: native swipe carousel. */}
        <div className="min-w-0 lg:hidden">
          <div
            ref={rail}
            onScroll={onRailScroll}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-5 pt-3 pb-2 [scrollbar-width:none] md:px-10 [&::-webkit-scrollbar]:hidden"
            aria-label="Modele de mese, glisează"
          >
            {looks.map((l, i) => (
              <figure key={l.name} className="w-[74vw] max-w-[22rem] shrink-0 snap-center first:ml-0">
                <div
                  className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border-[6px] border-paper bg-paper shadow-[0_24px_50px_-28px_rgb(46_20_38/0.55)]"
                  style={{ rotate: `${angles[i] / 3}deg` }}
                >
                  <Image src={photos[l.photo].src} alt={photos[l.photo].alt} fill sizes="(min-width: 768px) 22rem, 74vw" className="object-cover" {...blurProps(photos[l.photo])} />
                </div>
                <figcaption className="mt-5 px-1">
                  <p className="font-display text-xl leading-tight italic">{l.name}</p>
                  <div className="mt-2.5">
                    <Palette colors={l.palette} />
                  </div>
                </figcaption>
              </figure>
            ))}
            <span aria-hidden="true" className="w-1 shrink-0" />
          </div>
          <div className="mt-7 flex items-center justify-between gap-4 px-5 md:px-10">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {looks.map((l, i) => (
                <span key={l.name} className={`h-1 rounded-full transition-all duration-500 ${i === current ? "w-8 bg-plum" : "w-3 bg-plum/25"}`} />
              ))}
            </div>
            <Link href="/design-si-catering" className="btn btn-plum min-h-12 shrink-0 px-5 whitespace-nowrap">
              Vezi designul
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
