"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { type CSSProperties, useRef } from "react";
import { blurProps, type PhotoKey, photos } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Moment = { time: string; label: string; title: string; text: string; photo: PhotoKey; bg: string; fg: string };

/* One day in the garden. The background follows the light, from morning ivory to neon night. */
const moments: Moment[] = [
  {
    time: "10:00",
    label: "Dimineața",
    title: "Poarta se închide în urma voastră",
    text: "Gazon proaspăt, umbrele cu dungi deschise și apă caldă în piscină. Din clipa asta, grădina e numai a voastră.",
    photo: "gardenDay",
    bg: "#fbf6f1",
    fg: "#2e1426",
  },
  {
    time: "13:00",
    label: "Amiaza",
    title: "Piscina încălzită, colaci uriași",
    text: "Rosé rece, playlistul vostru și râsete care se aud până în stradă. Între două scufundări, hamacul vă așteaptă.",
    photo: "bachPool",
    bg: "#f4ead8",
    fg: "#2e1426",
  },
  {
    time: "16:30",
    label: "După-amiaza",
    title: "Masa e pusă sub cerul liber",
    text: "Frunze de palmier, scaune albe, meniuri cu numele vostru. Fiecare detaliu e ales pentru povestea voastră.",
    photo: "birthdayTropical",
    bg: "#f6dfd3",
    fg: "#2e1426",
  },
  {
    time: "19:30",
    label: "Apusul",
    title: "Jacuzzi la ora de aur",
    text: "Soarele coboară după casă, jeturile pornesc, cerul se face roz. E momentul pe care toată lumea îl pozează.",
    photo: "jacuzziSunset",
    bg: "#e9c2c6",
    fg: "#2e1426",
  },
  {
    time: "22:00",
    label: "Noaptea",
    title: "Lumini roz, nimeni nu se grăbește",
    text: "Terasa se aprinde, canapelele se umplu, jacuzziul strălucește turcoaz. Petrecerea abia a început.",
    photo: "nightNeon",
    bg: "#2e1426",
    fg: "#fffcf8",
  },
];

/**
 * Desktop: the page pins and the day slides sideways, panel by panel. The background
 * colour follows the light of each hour, the clock counts the time, and each
 * photo drifts inside its frame as it passes.
 *
 * Phones and tablets: no pin. The day reads top to bottom, each hour on its
 * own colour band, so the thumb scrolls natively and nothing is hijacked.
 */
export function DayStory() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      const media = gsap.matchMedia();

      /* Phones and tablets: a vertical day, each hour in its own colour; photos only drift. */
      media.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-panel-img]", scope).forEach((img) => {
          gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });

      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = scope.querySelector<HTMLElement>("[data-track]");
        if (!track) return;
        const distance = () => track.scrollWidth - window.innerWidth;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: scope,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track, { x: () => -distance(), ease: "none", duration: 1 }, 0);

        /* Light: one colour step per panel. */
        const step = 1 / moments.length;
        moments.forEach((m, i) => {
          tl.to(scope, { backgroundColor: m.bg, color: m.fg, ease: "none", duration: step }, Math.max(0, (i - 0.4) * step));
        });

        /* Progress bar and clock. */
        tl.fromTo("[data-progress]", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0);
        const clock = scope.querySelector<HTMLElement>("[data-clock]");
        moments.forEach((m, i) => {
          tl.call(() => {
            if (clock) clock.textContent = m.time;
          }, [], Math.max(0.001, (i - 0.2) * step));
        });

        /* Each photo drifts inside its frame; each text block rises as its panel arrives. */
        gsap.utils.toArray<HTMLElement>("[data-panel]").forEach((panel) => {
          const img = panel.querySelector("[data-panel-img]");
          const copy = panel.querySelectorAll("[data-panel-copy]");
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: { trigger: panel, containerAnimation: tl, start: "left right", end: "right left", scrub: true },
            },
          );
          gsap.from(copy, {
            y: 60,
            autoAlpha: 0,
            stagger: 0.08,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: panel, containerAnimation: tl, start: "left 70%", toggleActions: "play none none reverse" },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="day-title" className="relative bg-ivory text-plum pin:h-[100svh] pin:overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 mx-auto hidden max-w-[88rem] items-start justify-between px-10 pt-28 pin:flex">
        <p className="t-label opacity-70">O zi la Chic</p>
        <p data-clock className="font-display text-7xl tabular-nums">
          {moments[0].time}
        </p>
      </div>
      <div className="absolute inset-x-10 bottom-8 z-10 hidden h-px bg-current/15 pin:block">
        <div data-progress className="h-full origin-left bg-current" />
      </div>

      <div data-track className="flex flex-col pin:h-full pin:w-max pin:flex-row pin:items-center pin:gap-[8vw] pin:pr-[10vw] pin:pl-10">
        <div className="flex shrink-0 flex-col justify-center px-5 pt-20 pb-12 md:px-10 pin:w-[44vw] pin:p-0">
          <p className="t-label opacity-70 pin:hidden">O zi la Chic</p>
          <h2 id="day-title" className="t-h1 mt-5 pin:mt-0">
            O zi întreagă,
            <br />
            <span className="t-it text-mauve">de la soare la neon.</span>
          </h2>
          <p className="t-lead mt-8 max-w-md opacity-80">
            De dimineață până după miezul nopții, lumina se schimbă în grădină și totul e pentru voi.
          </p>
          <p className="t-label mt-10 hidden items-center gap-4 opacity-60 pin:flex">
            Derulează
            <span className="h-px w-16 bg-current" />
          </p>
        </div>

        {moments.map((m) => (
          <article
            key={m.time}
            data-panel
            style={{ "--bg": m.bg, "--fg": m.fg } as CSSProperties}
            className="grid shrink-0 gap-6 bg-[var(--bg)] px-5 py-12 text-[var(--fg)] md:grid-cols-2 md:items-center md:gap-10 md:px-10 md:py-16 pin:w-[68vw] pin:grid-cols-[1.15fr_1fr] pin:gap-12 pin:bg-transparent pin:p-0 pin:text-inherit"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] md:aspect-[4/5] pin:aspect-auto pin:h-[64svh] pin:rounded-[2rem]">
              <div data-panel-img className="absolute -inset-y-[8%] inset-x-0 pin:-inset-x-[10%] pin:inset-y-0">
                <Image src={photos[m.photo].src} alt={photos[m.photo].alt} fill sizes="(min-width: 1024px) 40vw, (min-width: 768px) 45vw, 92vw" className="object-cover" {...blurProps(photos[m.photo])} />
              </div>
            </div>
            <div>
              <p data-panel-copy className="flex items-baseline gap-3">
                <span className="font-display text-4xl tabular-nums pin:hidden">{m.time}</span>
                <span className="t-label opacity-70">
                  <span className="hidden pin:inline">{m.time} · </span>
                  {m.label}
                </span>
              </p>
              <h3 data-panel-copy className="t-h2 mt-3 pin:mt-4">
                {m.title}
              </h3>
              <p data-panel-copy className="t-body mt-4 max-w-sm opacity-80 pin:mt-5">
                {m.text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
