"use client";

import gsap from "gsap";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { hold, prefersReducedMotion, release } from "@/lib/motion";
import { allPages, findPage } from "@/lib/services";

const names: Record<string, string> = {
  "/": "Acasă",
  "/evenimente": "Evenimente",
  "/contact": "Contact",
};

function labelFor(pathname: string) {
  return names[pathname] ?? findPage(pathname.replace(/^\//, ""))?.name ?? "Chic Event";
}

/** Desktop with a mouse: the only place the curtain plays. Phones navigate natively, instantly. */
const curtainEnabled = () => window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches;

/**
 * Page transitions. Every route is prefetched while the browser is idle, so
 * navigation never waits on the network. On desktop an internal link click
 * raises a short plum curtain with a spinning parasol and the next page's
 * name, the route swaps behind it, then the curtain lifts off the top while
 * the new titles rise. On phones and tablets Next's own instant navigation
 * runs untouched; the new page's titles still rise in.
 */
export function PageCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLParagraphElement>(null);
  const covering = useRef(false);
  const fallback = useRef<number | null>(null);

  const lift = () => {
    const el = root.current;
    if (!el || !covering.current) return;
    covering.current = false;
    if (fallback.current) window.clearTimeout(fallback.current);
    gsap
      .timeline()
      .to("[data-curtain-inner]", { yPercent: -40, autoAlpha: 0, duration: 0.45, ease: "power3.in" }, 0)
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.75, ease: "expo.inOut" }, 0.05)
      .add(() => release(), 0.2)
      .set(el, { visibility: "hidden" });
  };

  /* The new route has rendered: lift on the next frame. */
  useEffect(() => {
    if (!covering.current) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(lift));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  /* Warm every route as soon as the browser is idle: later clicks need no network. */
  useEffect(() => {
    const routes = ["/", "/evenimente", "/contact", ...allPages.map((p) => `/${p.slug}`)];
    const run = () => routes.forEach((r) => router.prefetch(r));
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(run);
    else window.setTimeout(run, 1500);
  }, [router]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || a.hasAttribute("download") || (a.target && a.target !== "_self")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      if (prefersReducedMotion() || covering.current || !curtainEnabled()) return;

      /* Stop Next's <Link> from navigating right away: we navigate once covered. */
      e.preventDefault();
      e.stopPropagation();
      const href = url.pathname + url.search + url.hash;
      router.prefetch(href);
      cover(labelFor(url.pathname), () => router.push(href));
    };

    const cover = (text: string, then: () => void) => {
      const el = root.current;
      if (!el) return then();
      covering.current = true;
      hold();
      if (label.current) label.current.textContent = text;
      /* The menu is a plum sheet already: swap it for the curtain without a second wipe. */
      const fromMenu = document.documentElement.classList.contains("menu-open");
      if (fromMenu) window.dispatchEvent(new Event("chic:close-menu"));
      gsap
        .timeline({
          onComplete: () => {
            then();
            /* If the route never changes (an error), never leave the screen covered. */
            fallback.current = window.setTimeout(lift, 4000);
          },
        })
        .set(el, { visibility: "visible", clipPath: fromMenu ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" })
        .set("[data-curtain-inner]", { yPercent: 40, autoAlpha: 0 })
        .to("#continut", { y: -70, duration: 0.55, ease: "power3.inOut" }, 0)
        .to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: fromMenu ? 0.01 : 0.55, ease: "expo.inOut" }, 0)
        .to("[data-curtain-inner]", { yPercent: 0, autoAlpha: 1, duration: 0.45, ease: "expo.out" }, 0.2)
        .fromTo("[data-curtain-parasol]", { scale: 0.2, rotate: -140 }, { scale: 1, rotate: 0, duration: 0.7, ease: "expo.out" }, 0.15);
    };

    /* Capture phase on document: runs before React's own click handling. */
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="invisible fixed inset-0 z-[100] flex items-center justify-center bg-plum text-paper"
      style={{ clipPath: "inset(100% 0% 0% 0%)" }}
    >
      <div data-curtain-inner className="flex flex-col items-center gap-8">
        <div data-curtain-parasol className="size-28 md:size-36">
          <div className="parasol spin-slow size-full" style={{ "--d": "6s" } as React.CSSProperties} />
        </div>
        <p ref={label} className="t-h2 t-it text-center" />
        <p className="t-label text-paper/60">Chic Event · Iași</p>
      </div>
    </div>
  );
}
