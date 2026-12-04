"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";
import { isDesktop, whenReady } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
/* Phones: the address bar showing or hiding is not a real resize, so do not re-measure every trigger (scroll jank). */
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * One motion engine for every page. Server components only mark elements
 * with attributes; this finds them and brings them to life:
 *
 *   [data-split]      lines rise out of a mask, like a title card in a film
 *   [data-reveal]     fades up, in batches (value = extra delay in s)
 *   [data-clip]       a photo uncovers from the bottom ("left" / "right" also work);
 *                     its [data-clip-img] child settles from a slow zoom
 *   [data-parallax]   drifts by the given % while crossing the screen
 *   [data-line]       a hairline that draws itself from the left
 *   [data-count]      counts up to its value
 *
 * On desktop, elements start hidden through html.m (the <head> script), so
 * nothing flashes, and anything in the first screen waits until the loader
 * or the page curtain is gone. On phones the first screen is left exactly as
 * the HTML painted it (fast LCP); only what is further down animates in. For "reduce motion": everything shows, nothing moves.
 */
export function MotionScope({ children, className }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      (window as unknown as { __motion?: boolean }).__motion = true;
      const media = gsap.matchMedia();
      const cancels: Array<() => void> = [];

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(scope.querySelectorAll("[data-reveal], [data-split], [data-clip]"), { autoAlpha: 1 });
      });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const fold = window.innerHeight;
        const isAbove = (el: Element) => el.getBoundingClientRect().top < fold * 0.92;
        /* Phones: the first screen is already painted from the HTML, so leave it alone. */
        const desktop = isDesktop();
        const animated = (el: Element) => desktop || !isAbove(el);

        /* Plays now if the element is in the first screen (after the curtain), else on scroll. */
        const play = (el: Element, tween: gsap.core.Tween | gsap.core.Timeline, start = "top 88%") => {
          if (isAbove(el)) cancels.push(whenReady(() => tween.play()));
          else ScrollTrigger.create({ trigger: el, start, once: true, onEnter: () => tween.play() });
        };

        /* Titles: each line rises out of its own mask. */
        /* Phones: titles fade up like the rest. Splitting into lines measures every title (forced layout), too heavy on a mid phone. */
        const splits = gsap.utils.toArray<HTMLElement>("[data-split]", scope).filter(animated);
        (desktop ? splits : []).forEach((el) => {
          const delay = Number(el.dataset.split || 0);
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              gsap.set(el, { autoAlpha: 1 });
              /* Room for descenders and italic swashes, which a tight mask would cut. */
              self.masks.forEach((m) => {
                (m as HTMLElement).style.paddingBottom = "0.14em";
                (m as HTMLElement).style.marginBottom = "-0.14em";
              });
              const tween = gsap.from(self.lines, {
                yPercent: 118,
                rotate: 2.5,
                transformOrigin: "0% 100%",
                duration: 1.35,
                ease: "expo.out",
                stagger: 0.1,
                delay,
                paused: true,
              });
              play(el, tween);
              return tween;
            },
          });
        });

        /* Simple fade-ups, in batches so a row arrives together. */
        const reveals = [...gsap.utils.toArray<HTMLElement>("[data-reveal]", scope).filter(animated), ...(desktop ? [] : splits)];
        const aboveReveals = reveals.filter(isAbove);
        const belowReveals = reveals.filter((el) => !isAbove(el));
        if (aboveReveals.length) {
          gsap.set(aboveReveals, { autoAlpha: 0, y: 34 });
          cancels.push(
            whenReady(() =>
              gsap.to(aboveReveals, {
                autoAlpha: 1,
                y: 0,
                duration: 1.1,
                ease: "power3.out",
                stagger: 0.08,
                delay: (i: number, t: HTMLElement) => 0.35 + Number(t.dataset.reveal || 0) + i * 0.02,
                clearProps: "transform",
              }),
            ),
          );
        }
        if (belowReveals.length) gsap.set(belowReveals, { autoAlpha: 0, y: 34 });
        if (belowReveals.length) ScrollTrigger.batch(belowReveals, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 1.1,
              ease: "power3.out",
              stagger: 0.09,
              delay: Number((batch[0] as HTMLElement).dataset.reveal || 0),
              clearProps: "transform",
            }),
        });

        /* Photos uncover like a curtain, the picture settles from a slow zoom. */
        const from: Record<string, string> = {
          up: "inset(100% 0% 0% 0%)",
          left: "inset(0% 100% 0% 0%)",
          right: "inset(0% 0% 0% 100%)",
          center: "inset(50% 50% 50% 50%)",
        };
        gsap.utils.toArray<HTMLElement>("[data-clip]", scope).filter(animated).forEach((el) => {
          const img = el.querySelector("[data-clip-img]");
          const tl = gsap.timeline({ paused: true, delay: Number(el.dataset.clipDelay || 0) });
          tl.fromTo(
            el,
            { autoAlpha: 1, clipPath: from[el.dataset.clip || "up"] ?? from.up },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", clearProps: "clipPath" },
          );
          if (img) tl.fromTo(img, { scale: 1.35 }, { scale: 1, duration: 2, ease: "expo.out" }, 0.1);
          play(el, tl, "top 85%");
        });

        /* Parallax. */
        gsap.utils.toArray<HTMLElement>("[data-parallax]", scope).forEach((el) => {
          const amount = Number(el.dataset.parallax || 12);
          gsap.fromTo(
            el,
            { yPercent: -amount / 2 },
            {
              yPercent: amount / 2,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        /* Hairlines. */
        gsap.utils.toArray<HTMLElement>("[data-line]", scope).forEach((el) => {
          const tween = gsap.fromTo(el, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 1.6, ease: "expo.inOut", paused: true });
          play(el, tween, "top 92%");
        });

        /* Counters. */
        gsap.utils.toArray<HTMLElement>("[data-count]", scope).filter(animated).forEach((el) => {
          const target = Number(el.dataset.count);
          const state = { value: 0 };
          el.textContent = "0";
          const tween = gsap.to(state, {
            value: target,
            duration: 2,
            ease: "power3.out",
            paused: true,
            onUpdate: () => {
              el.textContent = String(Math.round(state.value));
            },
          });
          play(el, tween, "top 90%");
        });
      });

      /* Fonts and images can change heights after they load: measure again, once, when both are done. */
      let alive = true;
      const loaded = document.readyState === "complete" ? Promise.resolve() : new Promise((r) => window.addEventListener("load", r, { once: true }));
      Promise.all([loaded, document.fonts?.ready]).then(() => alive && ScrollTrigger.refresh());
      return () => {
        alive = false;
        cancels.forEach((c) => c());
        media.revert();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
