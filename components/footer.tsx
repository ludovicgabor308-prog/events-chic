import Link from "next/link";
import { Logo } from "@/components/logo";
import { services } from "@/lib/services";
import { nav, site, waLink } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-plum-2 text-paper">
      <div className="mx-auto max-w-[88rem] px-5 pt-20 pb-10 md:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="t-body mt-6 max-w-sm text-paper/70">
              Grădină privată cu piscină încălzită și jacuzzi, în Iași. Design personalizat pentru fiecare eveniment.
            </p>
          </div>
          <div>
            <p className="t-label text-paper/45">Evenimente</p>
            <ul className="mt-5 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`} className="link-draw text-paper/80 hover:text-paper">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t-label text-paper/45">Pagini</p>
            <ul className="mt-5 space-y-2.5">
              {[{ href: "/", label: "Acasă" }, ...nav].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-draw text-paper/80 hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t-label text-paper/45">Contact</p>
            <ul className="mt-5 space-y-2.5 text-paper/80">
              <li>
                <a href={`tel:${site.phoneE164}`} className="link-draw hover:text-paper">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="link-draw hover:text-paper">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" className="link-draw hover:text-paper">
                  Facebook
                </a>
              </li>
              <li>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-draw hover:text-paper">
                  {site.address.street}, {site.address.city}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <p aria-hidden="true" className="t-script pointer-events-none -mb-[0.2em] pb-16 text-center text-[21vw] leading-[0.9] whitespace-nowrap text-paper/[0.07] select-none">
        Chic Event
      </p>
      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto flex max-w-[88rem] flex-wrap justify-between gap-3 px-5 py-6 text-sm text-paper/55 md:px-10">
          <p>© {year} Chic Event · Iași</p>
          <p>Tu aduci oamenii dragi. Noi ne ocupăm de rest.</p>
        </div>
      </div>
    </footer>
  );
}
