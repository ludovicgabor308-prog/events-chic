"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

/**
 * A small plum dot with a trailing ring. Over links the ring grows; over
 * anything marked data-cursor="Text" it becomes a filled mauve disc with
 * that word inside. Desktop with a mouse only (CSS hides it elsewhere).
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const d = dot.current;
    const r = ring.current;
    if (!d || !r) return;

    gsap.set([d, r], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3.out" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3.out" });
    const rx = gsap.quickTo(r, "x", { duration: 0.55, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.55, ease: "power3.out" });
    let mode = "";

    const setMode = (next: string, label?: string) => {
      if (next === mode) return;
      mode = next;
      if (next === "label") {
        if (text.current) text.current.textContent = label ?? "";
        gsap.to(r, { width: 104, height: 104, backgroundColor: "rgba(168,89,127,0.92)", borderColor: "rgba(168,89,127,0)", duration: 0.5, ease: "expo.out" });
        gsap.to(text.current, { autoAlpha: 1, scale: 1, duration: 0.4, delay: 0.05 });
        gsap.to(d, { scale: 0, duration: 0.3 });
      } else if (next === "link") {
        gsap.to(r, { width: 64, height: 64, backgroundColor: "rgba(168,89,127,0.12)", borderColor: "rgba(168,89,127,0.6)", duration: 0.5, ease: "expo.out" });
        gsap.to(text.current, { autoAlpha: 0, scale: 0.6, duration: 0.2 });
        gsap.to(d, { scale: 0.6, duration: 0.3 });
      } else {
        gsap.to(r, { width: 38, height: 38, backgroundColor: "rgba(168,89,127,0)", borderColor: "rgba(46,20,38,0.35)", duration: 0.5, ease: "expo.out" });
        gsap.to(text.current, { autoAlpha: 0, scale: 0.6, duration: 0.2 });
        gsap.to(d, { scale: 1, duration: 0.3 });
      }
    };

    let shown = false;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!shown) {
        shown = true;
        gsap.set([d, r], { x: e.clientX, y: e.clientY });
        gsap.to([d, r], { autoAlpha: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const target = e.target as Element | null;
      const labelled = target?.closest?.<HTMLElement>("[data-cursor]");
      if (labelled) setMode("label", labelled.dataset.cursor);
      else if (target?.closest?.("a, button, summary, [role='button'], input, select, textarea, label")) setMode("link");
      else setMode("");
    };
    const onLeave = () => {
      shown = false;
      gsap.to([d, r], { autoAlpha: 0, duration: 0.3 });
    };
    setMode("idle");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="cursor">
      <div ref={ring} className="fixed top-0 left-0 flex size-[38px] items-center justify-center rounded-full border border-plum/35">
        <span ref={text} className="t-label invisible text-[0.62rem] tracking-[0.18em] text-paper">
          Vezi
        </span>
      </div>
      <div ref={dot} className="fixed top-0 left-0 size-2 rounded-full bg-plum" />
    </div>
  );
}
