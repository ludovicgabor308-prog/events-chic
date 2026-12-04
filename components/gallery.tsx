"use client";

import gsap from "gsap";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { lockScroll } from "@/components/smooth-scroll";
import { blurProps, type PhotoKey, photos } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * Masonry wall of real photos. A click opens the photo large: it grows out
 * of the thumbnail you clicked (FLIP), arrows and swipe move between photos,
 * Escape or the backdrop closes it.
 */
export function Gallery({ ids, title = "Galerie", accent = "din grădină" }: { ids: PhotoKey[]; title?: string; accent?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const thumbs = useRef<Array<HTMLButtonElement | null>>([]);
  const [index, setIndex] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  const open = (i: number) => {
    const d = dialog.current;
    if (!d) return;
    setIndex(i);
    d.showModal();
    lockScroll(true);
    const from = thumbs.current[i]?.getBoundingClientRect();
    requestAnimationFrame(() => {
      const box = stage.current?.getBoundingClientRect();
      gsap.fromTo("[data-lb-backdrop]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 });
      if (from && box && stage.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.fromTo(
          stage.current,
          {
            x: from.left + from.width / 2 - (box.left + box.width / 2),
            y: from.top + from.height / 2 - (box.top + box.height / 2),
            scale: Math.min(from.width / box.width, from.height / box.height),
          },
          { x: 0, y: 0, scale: 1, duration: 0.9, ease: "expo.out" },
        );
      }
      gsap.fromTo("[data-lb-ui]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, delay: 0.35 });
    });
  };

  const close = useCallback(() => {
    const d = dialog.current;
    if (!d?.open) return;
    gsap.to("[data-lb-backdrop], [data-lb-ui]", { autoAlpha: 0, duration: 0.35 });
    gsap.to(stage.current, {
      scale: 0.9,
      autoAlpha: 0,
      duration: 0.35,
      ease: "power2.in",
      onComplete: () => {
        d.close();
        gsap.set(stage.current, { clearProps: "all" });
      },
    });
  }, []);

  const go = useCallback(
    (dir: number) => {
      setIndex((i) => (i === null ? i : (i + dir + ids.length) % ids.length));
      gsap.fromTo(stage.current, { xPercent: dir * 6, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.6, ease: "expo.out" });
    },
    [ids.length],
  );

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => {
      setIndex(null);
      lockScroll(false);
    };
    const onCancel = (e: Event) => {
      e.preventDefault();
      close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (!d.open) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    d.addEventListener("close", onClose);
    d.addEventListener("cancel", onCancel);
    window.addEventListener("keydown", onKey);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("cancel", onCancel);
      window.removeEventListener("keydown", onKey);
    };
  }, [close, go]);

  const current = index === null ? null : photos[ids[index]];

  return (
    <section aria-labelledby="gallery-title" className="mx-auto max-w-[88rem] px-5 py-20 md:px-10 md:py-36">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="gallery-title" data-split className="t-h2">
          {title} <span className="t-it text-mauve">{accent}</span>
        </h2>
        <p data-reveal className="t-label text-ink/55">
          {ids.length} fotografii reale · apasă pentru a mări
        </p>
      </div>
      <div className="mt-14 columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
        {ids.map((id, i) => {
          const p = photos[id];
          return (
            <button
              key={id}
              ref={(el) => {
                thumbs.current[i] = el;
              }}
              type="button"
              data-reveal
              data-cursor="Mărește"
              onClick={() => open(i)}
              aria-label={`Mărește: ${p.alt}`}
              className="group focus-ring relative mb-3 block w-full overflow-hidden rounded-[1.1rem] bg-sand md:mb-5"
              style={{ aspectRatio: `${p.w} / ${p.h}` }}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 50vw"
                {...blurProps(p)}
                className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.06]"
              />
              <span className="absolute inset-0 bg-plum/0 transition-colors duration-500 group-hover:bg-plum/15" />
            </button>
          );
        })}
      </div>

      <dialog ref={dialog} className="sheet" aria-label="Fotografie mărită" onClick={(e) => e.target === e.currentTarget && close()}>
        <div data-lb-backdrop className="fixed inset-0 bg-plum/92 backdrop-blur-sm" onClick={close} />
        <div className="pointer-events-none fixed inset-0 flex items-center justify-center p-4 md:p-16">
          <div
            ref={stage}
            className="pointer-events-auto relative h-full w-full"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            {current ? <Image src={current.src} alt={current.alt} fill sizes="100vw" quality={90} className="object-contain" /> : null}
          </div>
        </div>
        <div data-lb-ui className="fixed inset-x-0 bottom-0 flex items-center justify-between gap-4 p-5 text-paper md:p-8">
          <p className="t-body max-w-xl text-sm text-paper/80">{current?.alt}</p>
          <div className="flex shrink-0 items-center gap-2">
            {[
              { dir: -1, label: "Fotografia anterioară", path: "M15 6l-6 6 6 6" },
              { dir: 1, label: "Fotografia următoare", path: "M9 6l6 6-6 6" },
            ].map((b) => (
              <button
                key={b.dir}
                type="button"
                onClick={() => go(b.dir)}
                aria-label={b.label}
                className="focus-ring flex size-12 items-center justify-center rounded-full border border-paper/30 hover:bg-paper/10"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d={b.path} />
                </svg>
              </button>
            ))}
          </div>
        </div>
        <button
          data-lb-ui
          type="button"
          onClick={close}
          aria-label="Închide"
          className={cn("focus-ring fixed top-5 right-5 flex size-12 items-center justify-center rounded-full border border-paper/30 text-paper hover:bg-paper/10")}
        >
          <span className="relative block size-4">
            <span className="absolute top-1/2 left-0 h-px w-full rotate-45 bg-current" />
            <span className="absolute top-1/2 left-0 h-px w-full -rotate-45 bg-current" />
          </span>
        </button>
      </dialog>
    </section>
  );
}
