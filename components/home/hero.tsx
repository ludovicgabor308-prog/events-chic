"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Parasol, RingText } from "@/components/parasol";
import { blurProps, photos } from "@/lib/images";
import { isDesktop, whenReady } from "@/lib/motion";
import { waLink } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const lines = [
  { text: "Ziua ta,", className: "" },
  { text: "în cel mai chic", className: "t-it text-rose" },
  { text: "colț din Iași.", className: "" },
];

/**
 * Opening scene. The drone shot of the garden opens like a parasol (a circle
 * growing from the centre), the title rises line by line, then on scroll the
 * photo shrinks into a framed card and the title drifts away.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-hero-in]", { autoAlpha: 1 });
      });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const frame = scope.querySelector<HTMLElement>("[data-hero-frame]");
        /*
         * Desktop: the parasol-opening reveal. Phones: photo and text are painted
         * straight from the HTML (they are the LCP); the title rises with CSS.
         */
        const big = isDesktop();
        if (big) {
          gsap.set(frame, { clipPath: "circle(0% at 50% 55%)" });
          gsap.set("[data-hero-line]", { yPercent: 115 });
          gsap.set("[data-hero-in]", { autoAlpha: 1 });
          gsap.set("[data-hero-fade]", { autoAlpha: 0, y: 24 });
          gsap.set("[data-hero-badge]", { autoAlpha: 0, scale: 0.4, rotate: -90 });
        }

        let scrollTl: gsap.core.Timeline | null = null;
        const intro = gsap.timeline({
          paused: true,
          onComplete: () => {
            /* From here the frame is a rectangle, so the scroll can round its corners. */
            gsap.set(frame, { clipPath: "inset(0% 0% 0% 0% round 0px)" });
            scrollTl = gsap
              .timeline({ scrollTrigger: { trigger: scope, start: "top top", end: "bottom top", scrub: true } })
              .to(frame, { clipPath: big ? "inset(7% 4% 0% 4% round 36px)" : "inset(4% 3% 0% 3% round 24px)", ease: "none" }, 0)
              .to("[data-hero-img]", { yPercent: 14, scale: 1.18, ease: "none" }, 0)
              .to("[data-hero-copy]", { yPercent: -35, autoAlpha: 0, ease: "none" }, 0)
              .to("[data-hero-badge]", { rotate: 200, y: -120, ease: "none" }, 0);
          },
        });
        if (big) {
          intro
            .to(frame, { clipPath: "circle(80% at 50% 55%)", duration: 1.8, ease: "expo.inOut" }, 0)
            .fromTo("[data-hero-img]", { scale: 1.45 }, { scale: 1.06, duration: 2.6, ease: "expo.out" }, 0)
            .to("[data-hero-line]", { yPercent: 0, duration: 1.4, ease: "expo.out", stagger: 0.12 }, 0.75)
            .to("[data-hero-fade]", { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.08 }, 1.15)
            .to("[data-hero-badge]", { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.4, ease: "expo.out" }, 1.3);
        }
        const cancel = whenReady(() => intro.play());

        /* The photo drifts a little after the mouse. */
        const img = scope.querySelector("[data-hero-drift]");
        const mx = gsap.quickTo(img, "x", { duration: 1.6, ease: "power3.out" });
        const my = gsap.quickTo(img, "y", { duration: 1.6, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          mx((e.clientX / window.innerWidth - 0.5) * -28);
          my((e.clientY / window.innerHeight - 0.5) * -18);
        };
        window.addEventListener("pointermove", onMove, { passive: true });

        return () => {
          cancel();
          scrollTl?.scrollTrigger?.kill();
          scrollTl?.kill();
          window.removeEventListener("pointermove", onMove);
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ivory text-paper">
      <div data-hero-frame className="absolute inset-0 overflow-hidden bg-plum">
        <div data-hero-img className="absolute inset-0">
          <div data-hero-drift className="absolute -inset-6">
            <Image src={photos.aerial.src} alt={photos.aerial.alt} fill priority fetchPriority="high" sizes="100vw" className="object-cover" {...blurProps(photos.aerial)} />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/35 to-plum/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-plum/50 to-transparent" />
      </div>

      <div data-hero-copy className="relative mx-auto flex h-full max-w-[88rem] flex-col justify-end px-5 pb-12 md:px-10 md:pb-16">
        <p data-hero-in data-hero-fade className="t-label text-paper/80">
          Grădină privată · Piscină încălzită · Jacuzzi
        </p>
        <h1 id="hero-title" data-hero-in data-hero-lines className="t-mega mt-5 max-w-6xl">
          {lines.map((line) => (
            <span key={line.text} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <span data-hero-line className={`block ${line.className}`}>
                {line.text}
              </span>
            </span>
          ))}
        </h1>
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p data-hero-in data-hero-fade className="t-lead max-w-md text-paper/85">
            Cununii în grădină, botezuri, aniversări, burlăcițe și seri private. Fiecare eveniment cu design-ul lui, într-o casă care e doar a voastră.
          </p>
          <div data-hero-in data-hero-fade className="flex flex-wrap gap-3">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              Verifică data
            </a>
            <Link href="/evenimente" className="btn btn-line-light">
              Vezi evenimentele
            </Link>
          </div>
        </div>
      </div>

      <div data-hero-in data-hero-badge className="absolute top-32 right-10 hidden size-40 text-paper md:block">
        <RingText id="hero-ring" text="Rezervări pe WhatsApp · 0745 277 894 · " className="spin-slow absolute inset-0" />
        <Parasol className="absolute inset-[27%]" tone="light" />
      </div>
    </section>
  );
}
