"use client";

import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { photos } from "@/lib/images";
import { services } from "@/lib/services";
import { pad } from "@/lib/utils";

/**
 * The events as an editorial index. On desktop a photo follows the mouse
 * over the list and changes with the row under it; on touch screens each
 * row carries its own small photo.
 */
export function EventsIndex() {
  const list = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = list.current;
    const p = preview.current;
    if (!el || !p || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    gsap.set(p, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0 });
    const x = gsap.quickTo(p, "x", { duration: 0.7, ease: "power3.out" });
    const y = gsap.quickTo(p, "y", { duration: 0.7, ease: "power3.out" });
    const r = gsap.quickTo(p, "rotation", { duration: 0.9, ease: "power3.out" });
    let lastX = 0;
    const onMove = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      x(e.clientX - box.left);
      y(e.clientY - box.top);
      r(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
    };
    const onEnter = () => gsap.to(p, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "expo.out" });
    const onLeave = () => {
      gsap.to(p, { autoAlpha: 0, scale: 0.6, duration: 0.5, ease: "expo.out" });
      setActive(null);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section aria-labelledby="events-title" className="relative mx-auto max-w-[88rem] px-5 py-20 md:px-10 md:py-40">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p data-reveal className="t-label text-mauve">
            Evenimentele
          </p>
          <h2 id="events-title" data-split className="t-h1 mt-5">
            Ce sărbătorim <span className="t-it text-mauve">împreună?</span>
          </h2>
        </div>
        <p data-reveal className="t-body max-w-sm text-ink/70">
          Aceeași grădină, șapte feluri de a o trăi. Alege povestea ta și vezi cum arată la noi.
        </p>
      </div>

      <div ref={list} className="relative mt-16 border-t border-line" data-cursor="Vezi">
        {services.map((s, i) => (
          <Link
            key={s.slug}
            href={`/${s.slug}`}
            data-reveal
            onPointerEnter={() => setActive(i)}
            className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-line py-7 md:gap-10 md:py-9"
          >
            <span className="font-display text-lg text-mauve tabular-nums md:text-xl">{pad(i + 1)}</span>
            <span className="min-w-0">
              <span className="block font-display text-[clamp(1.9rem,1rem+3.4vw,4.4rem)] leading-none tracking-[-0.02em] transition-[transform,color] duration-700 ease-[var(--ease-out)] group-hover:translate-x-4 group-hover:text-mauve md:group-hover:translate-x-8">
                {s.name}
              </span>
              <span className="t-label mt-3 block truncate text-ink/50">{s.tags.slice(0, 3).join(" · ")}</span>
            </span>
            <span className="relative size-20 overflow-hidden rounded-full md:hidden">
              <Image src={photos[s.cover].src} alt="" fill sizes="80px" className="object-cover" />
            </span>
            <span className="hidden size-14 items-center justify-center rounded-full border border-line transition-colors duration-500 group-hover:border-plum group-hover:bg-plum group-hover:text-paper md:flex">
              <svg viewBox="0 0 24 24" className="size-5 -rotate-45 transition-transform duration-500 group-hover:rotate-0" fill="none" stroke="currentColor" strokeWidth="1.3">
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </span>
          </Link>
        ))}

        {/* Floating preview, desktop only. */}
        <div ref={preview} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-10 hidden h-[22rem] w-[17rem] overflow-hidden rounded-[1.5rem] shadow-2xl md:block">
          {services.map((s, i) => (
            <div
              key={s.slug}
              className="absolute inset-0 transition-[opacity,transform] duration-700 ease-[var(--ease-out)]"
              style={{ opacity: active === i ? 1 : 0, transform: active === i ? "scale(1)" : "scale(1.15)" }}
            >
              <Image src={photos[s.cover].src} alt="" fill sizes="272px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
