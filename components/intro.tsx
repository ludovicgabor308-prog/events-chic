"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { release } from "@/lib/motion";

/**
 * First desktop visit of the session (about 2.5 s): a parasol opens and spins, "Chic" writes
 * itself, a counter runs to 100, then the parasol grows over the whole
 * screen and the curtain lifts onto the page. Shown once per session; the
 * <head> script decides (html.intro) so nothing flashes on later visits.
 */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const html = document.documentElement;
    if (!el || !html.classList.contains("intro")) return;

    const finish = () => {
      html.classList.remove("intro");
      try {
        sessionStorage.setItem("chic-intro", "1");
      } catch {}
      release();
    };

    const count = el.querySelector<HTMLElement>("[data-intro-count]");
    const state = { v: 0 };
    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo("[data-intro-parasol]", { scale: 0, rotate: -160 }, { scale: 1, rotate: 0, duration: 1, ease: "expo.out" }, 0)
      .fromTo("[data-intro-word] span", { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, ease: "expo.out", stagger: 0.05 }, 0.2)
      .fromTo("[data-intro-sub]", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" }, 0.45)
      .to(state, {
        v: 100,
        duration: 1.1,
        ease: "power2.inOut",
        onUpdate: () => {
          if (count) count.textContent = String(Math.round(state.v)).padStart(3, "0");
        },
      }, 0.1)
      .to("[data-intro-parasol]", { rotate: 90, duration: 1.2, ease: "power1.inOut" }, 0.6)
      .to("[data-intro-word] span, [data-intro-sub], [data-intro-count]", { yPercent: -110, autoAlpha: 0, duration: 0.4, ease: "power3.in", stagger: 0.02 }, 1.2)
      .to("[data-intro-parasol]", { scale: 14, duration: 0.7, ease: "expo.in" }, 1.3)
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.75, ease: "expo.inOut" }, 1.85)
      /* Let the page start rising while the curtain is still lifting. */
      .add(() => release(), 2.0);

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="intro-screen fixed inset-0 z-[110] flex-col items-center justify-center overflow-hidden bg-ivory text-plum"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div data-intro-parasol className="relative size-[38vmin] max-h-80 max-w-80" style={{ transform: "scale(0)" }}>
        <div className="parasol absolute inset-0" />
      </div>
      <div className="mt-8 flex flex-col items-center">
        <p data-intro-word className="t-script overflow-hidden px-4 pb-3 text-7xl md:text-8xl">
          {"Chic".split("").map((c, i) => (
            <span key={i} className="inline-block" style={{ opacity: 0 }}>
              {c}
            </span>
          ))}
        </p>
        <p data-intro-sub className="t-label -mt-1 tracking-[0.5em] opacity-0">
          Event · Iași
        </p>
      </div>
      <p className="absolute right-6 bottom-6 overflow-hidden font-display text-5xl tabular-nums md:right-10 md:bottom-8 md:text-7xl">
        <span data-intro-count className="inline-block">
          000
        </span>
      </p>
    </div>
  );
}
