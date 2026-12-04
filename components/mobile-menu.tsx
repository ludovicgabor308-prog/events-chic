"use client";

import gsap from "gsap";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Parasol } from "@/components/parasol";
import { lockScroll } from "@/components/smooth-scroll";
import { services } from "@/lib/services";
import { nav, site, waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Full-screen menu (all screen sizes below lg, and the event list on every
 * size). Opens as a plum disc growing from the button, links rise in lines.
 */
export function MobileMenu({ light }: { light: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const show = () => {
    const d = dialog.current;
    if (!d) return;
    d.showModal();
    setOpen(true);
    lockScroll(true);
    document.documentElement.classList.add("menu-open");
    gsap
      .timeline()
      .fromTo(panel.current, { clipPath: "circle(0% at calc(100% - 3.2rem) 2.8rem)" }, { clipPath: "circle(150% at calc(100% - 3.2rem) 2.8rem)", duration: 0.9, ease: "expo.inOut" })
      .fromTo("[data-menu-item]", { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.045 }, 0.35)
      .fromTo("[data-menu-fade]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.05 }, 0.55);
  };

  const hide = () => {
    const d = dialog.current;
    if (!d?.open) return;
    gsap.to(panel.current, {
      clipPath: "circle(0% at calc(100% - 3.2rem) 2.8rem)",
      duration: 0.7,
      ease: "expo.inOut",
      onComplete: () => {
        d.close();
      },
    });
  };

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => {
      setOpen(false);
      lockScroll(false);
      document.documentElement.classList.remove("menu-open");
    };
    const onCancel = (e: Event) => {
      e.preventDefault();
      hide();
    };
    const closeNow = () => {
      if (d.open) d.close();
    };
    d.addEventListener("close", onClose);
    d.addEventListener("cancel", onCancel);
    window.addEventListener("chic:close-menu", closeNow);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("cancel", onCancel);
      window.removeEventListener("chic:close-menu", closeNow);
    };
  }, []);

  /* Route changed (the page curtain is already covering): close instantly. */
  useEffect(() => {
    const d = dialog.current;
    if (d?.open) d.close();
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-label="Deschide meniul"
        aria-expanded={open}
        className={cn(
          "focus-ring flex size-12 items-center justify-center rounded-full border transition-colors duration-500",
          light ? "border-paper/40 text-paper hover:bg-paper/10" : "border-plum/20 text-plum hover:bg-plum/5",
        )}
      >
        <span className="flex w-5 flex-col gap-[5px]">
          <span className="h-px w-full bg-current" />
          <span className="h-px w-3/5 self-end bg-current" />
        </span>
      </button>

      <dialog ref={dialog} className="sheet menu-dialog" aria-label="Meniu">
        <div ref={panel} className="fixed inset-0 overflow-y-auto bg-plum text-paper" style={{ clipPath: "circle(0% at calc(100% - 3.2rem) 2.8rem)" }}>
          <div className="mx-auto flex min-h-full max-w-[88rem] flex-col px-6 pt-6 pb-10 md:px-10">
            <div className="flex items-center justify-between">
              <p className="t-label text-paper/60">Meniu</p>
              <button
                type="button"
                onClick={hide}
                aria-label="Închide meniul"
                className="focus-ring flex size-12 items-center justify-center rounded-full border border-paper/30 hover:bg-paper/10"
              >
                <span className="relative block size-4">
                  <span className="absolute top-1/2 left-0 h-px w-full rotate-45 bg-current" />
                  <span className="absolute top-1/2 left-0 h-px w-full -rotate-45 bg-current" />
                </span>
              </button>
            </div>

            <div className="relative z-10 mt-10 grid flex-1 gap-12 lg:grid-cols-[1.1fr_1fr]">
              <nav aria-label="Pagini principale">
                <ul className="space-y-1">
                  {[{ href: "/", label: "Acasă" }, ...nav].map((item) => (
                    <li key={item.href} className="overflow-hidden">
                      <Link
                        data-menu-item
                        href={item.href}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className="t-h1 t-it block pb-2 transition-colors hover:text-rose aria-[current=page]:text-rose"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div>
                <p data-menu-fade className="t-label text-paper/50">
                  Evenimente
                </p>
                <ul className="mt-5 space-y-3">
                  {services.map((s) => (
                    <li key={s.slug} className="overflow-hidden">
                      <Link data-menu-item href={`/${s.slug}`} className="link-draw font-display text-2xl md:text-3xl">
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div data-menu-fade className="mt-12 space-y-2 text-paper/75">
                  <a href={`tel:${site.phoneE164}`} className="link-draw block text-lg">
                    {site.phone}
                  </a>
                  <p>{site.address.full}</p>
                </div>
                <a data-menu-fade href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-8">
                  Scrie-ne pe WhatsApp
                </a>
              </div>
            </div>
            <Parasol className="spin-slow pointer-events-none absolute -right-24 -bottom-24 size-72 opacity-20" />
          </div>
        </div>
      </dialog>
    </>
  );
}
