"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/**
 * An endless ribbon of words. It drifts on its own and speeds up (or turns
 * around) with the scroll velocity, then eases back to its calm pace.
 */
export function Marquee({
  words,
  className,
  reverse,
  speed = 60,
}: {
  words: string[];
  className?: string;
  reverse?: boolean;
  /** Seconds for one full loop at rest. */
  speed?: number;
}) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const loop = gsap.fromTo(el, { xPercent: reverse ? -50 : 0 }, { xPercent: reverse ? 0 : -50, duration: speed, ease: "none", repeat: -1 });
    /* Start deep into the loop, so scrolling up can play it backwards forever. */
    loop.totalTime(speed * 1000);
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const v = gsap.utils.clamp(0, 5, Math.abs(self.getVelocity()) / 400);
        const d = self.direction;
        gsap.to(loop, { timeScale: d * (1 + v), duration: 0.25, overwrite: true });
        gsap.to(loop, { timeScale: d, duration: 1.4, delay: 0.25 });
      },
    });
    return () => {
      loop.kill();
      st.kill();
    };
  }, [reverse, speed]);

  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="flex items-center">
          <span className="px-6 md:px-10">{w}</span>
          <span className="parasol inline-block size-[0.42em] shrink-0" />
        </span>
      ))}
    </div>
  );

  return (
    <div className={cn("overflow-hidden whitespace-nowrap", className)}>
      <div ref={track} className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
