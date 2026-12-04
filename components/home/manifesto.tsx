"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import { type PhotoKey, photos } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Words, with small round photos tucked between them. */
const text =
  "Nu închiriezi doar o locație. Primești o casă cu grădină {gardenDay} o piscină încălzită {jacuzziWine} un jacuzzi sub cerul liber și o echipă care transformă fiecare detaliu {tableGerbera} într-o amintire. Tu aduci oamenii dragi. Noi ne ocupăm de rest.";

const tokens = text.split(" ").map((t) => {
  const m = t.match(/^\{(\w+)\}$/);
  return m ? { photo: m[1] as PhotoKey } : { word: t };
});

/**
 * The promise, read like a sentence being written: as you scroll, each word
 * lights up in turn and the little photos open between them.
 */
export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: "[data-manifesto]", start: "top 78%", end: "bottom 55%", scrub: 0.6 },
        });
        tl.fromTo("[data-word]", { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: "none", duration: 0.4 }, 0);
        gsap.utils.toArray<HTMLElement>("[data-pill]").forEach((pill) => {
          const i = Number(pill.dataset.pill);
          tl.fromTo(pill, { width: 0, opacity: 0 }, { width: "1.9em", opacity: 1, duration: 0.6, ease: "power2.out" }, i * 0.1);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative mx-auto max-w-[88rem] px-5 py-20 md:px-10 md:py-44">
      <div className="grid gap-10 lg:grid-cols-[0.35fr_1fr]">
        <div className="flex items-start gap-4 lg:flex-col">
          <p data-reveal className="t-label text-mauve">
            Povestea locului
          </p>
          <span data-line className="mt-2 hidden h-px w-24 bg-mauve/40 lg:block" />
        </div>
        <p data-manifesto className="font-display text-[clamp(2rem,1.2rem+3.2vw,4.4rem)] leading-[1.08] tracking-[-0.015em]">
          {tokens.map((t, i) =>
            "photo" in t && t.photo ? (
              <span
                key={i}
                data-pill={i}
                aria-hidden="true"
                className="relative mx-[0.15em] inline-block h-[0.82em] w-[1.9em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline"
              >
                <Image src={photos[t.photo].src} alt="" fill sizes="160px" className="object-cover" />
              </span>
            ) : (
              <span key={i} data-word className={i >= 30 ? "italic text-mauve" : undefined}>
                {t.word}{" "}
              </span>
            ),
          )}
        </p>
      </div>
    </section>
  );
}
