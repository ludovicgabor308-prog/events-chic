"use client";

import { useEffect, useState } from "react";
import { site, waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Phones only: a small bar at the bottom with the two ways people actually
 * book (WhatsApp and a call). It slides in after the first screen and steps
 * aside when the footer, which has the same links, comes into view.
 */
export function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let past = false;
    let footer = false;
    let frame = 0;
    const update = () => setShow(past && !footer);
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        past = window.scrollY > window.innerHeight * 0.6;
        update();
      });
    };
    const el = document.querySelector("footer");
    const io = el
      ? new IntersectionObserver(([entry]) => {
          footer = entry.isIntersecting;
          update();
        })
      : null;
    if (el) io?.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(frame);
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex gap-2 rounded-full bg-plum/95 p-1.5 text-paper shadow-[0_20px_40px_-16px_rgb(46_20_38/0.6)] backdrop-blur transition-[translate,opacity] duration-500 ease-[var(--ease-out)] md:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[150%] opacity-0",
      )}
      aria-hidden={!show}
    >
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={show ? 0 : -1}
        className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-paper text-sm font-medium tracking-wide text-plum"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
        </svg>
        Verifică data
      </a>
      <a
        href={`tel:${site.phoneE164}`}
        tabIndex={show ? 0 : -1}
        aria-label={`Sună la ${site.phone}`}
        className="flex size-12 shrink-0 items-center justify-center rounded-full border border-paper/25"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
        </svg>
      </a>
    </div>
  );
}
