"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { nav, waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Pages whose first screen is a dark photo: the header starts light there. */
const darkTop = (pathname: string) => pathname === "/";

/**
 * Top bar. Transparent over the first screen, then an ivory pill once you
 * scroll. Hides when scrolling down, returns on any scroll up.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > window.innerHeight * 0.8 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setHidden(false);
    setScrolled(false);
  }

  const light = darkTop(pathname) && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 px-3 pt-3 transition-transform duration-700 ease-[var(--ease-out)] md:px-6",
        hidden && "-translate-y-[130%]",
      )}
    >
      <a href="#continut" className="btn btn-light sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50">
        Sari la conținut
      </a>
      <div
        className={cn(
          "mx-auto flex h-[var(--header-h)] max-w-[88rem] items-center justify-between gap-3 rounded-full pr-2 pl-5 transition-[background-color,box-shadow] duration-500",
          scrolled ? "bg-paper/85 shadow-[0_18px_50px_-24px_rgb(46_20_38/0.45)] backdrop-blur-md" : "bg-transparent",
        )}
      >
        <Link href="/" aria-label="Chic Event, acasă" className="focus-ring shrink-0 rounded-lg">
          <Logo light={light} />
        </Link>

        <nav aria-label="Pagini" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const current = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "focus-ring group relative flex h-11 items-center rounded-full px-4 text-[0.95rem] tracking-wide transition-colors",
                      light ? "text-paper/85 hover:text-paper" : "text-plum/75 hover:text-plum",
                      current && (light ? "text-paper" : "text-plum"),
                    )}
                  >
                    <span className="relative">
                      {item.label}
                      <span
                        className={cn(
                          "absolute -bottom-1 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ease-[var(--ease-out)]",
                          current ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("btn hidden h-12 min-h-0 px-6 sm:inline-flex", light ? "btn-light" : "btn-plum")}
          >
            Verifică data
          </a>
          <MobileMenu light={light} />
        </div>
      </div>
    </header>
  );
}
