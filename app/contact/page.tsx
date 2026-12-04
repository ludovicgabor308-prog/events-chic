import type { Metadata } from "next";
import { BookingForm } from "@/components/booking-form";
import { PageShell } from "@/components/page-shell";
import { Photo } from "@/components/photo";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & rezervări",
  description: `Rezervări pe WhatsApp la ${site.phone}. Chic Event, ${site.address.full}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell>
      <section className="mx-auto grid max-w-[88rem] gap-16 px-5 pt-40 pb-24 md:px-10 md:pt-48 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p data-reveal className="t-label text-mauve">
            Contact & rezervări
          </p>
          <h1 data-split className="t-h1 mt-6">
            Hai să vorbim <span className="t-it text-mauve">despre ziua ta.</span>
          </h1>
          <p data-reveal className="t-lead mt-8 max-w-xl text-ink/75">
            Completează câteva rânduri și îți deschidem WhatsApp cu mesajul gata scris. Sau sună-ne direct, îți răspundem cu drag.
          </p>
          <div data-reveal className="mt-14">
            <BookingForm />
          </div>
        </div>

        <aside className="space-y-10 lg:pt-28">
          <Photo id="chicLanterns" reveal="up" parallax={12} className="aspect-[4/5] rounded-t-[999px] rounded-b-[2rem]" sizes="(min-width: 1024px) 40vw, 100vw" />
          <dl className="grid gap-8 sm:grid-cols-2">
            <div data-reveal>
              <dt className="t-label text-ink/55">Telefon & WhatsApp</dt>
              <dd className="mt-3 font-display text-3xl">
                <a href={`tel:${site.phoneE164}`} className="link-draw">
                  {site.phone}
                </a>
              </dd>
              <dd className="mt-2">
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="link-draw text-mauve">
                  Scrie pe WhatsApp
                </a>
              </dd>
            </div>
            <div data-reveal>
              <dt className="t-label text-ink/55">Adresa</dt>
              <dd className="mt-3 font-display text-2xl leading-snug">
                {site.address.street}
                <br />
                {site.address.city} {site.address.postalCode}
              </dd>
              <dd className="mt-2">
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-draw text-mauve">
                  Deschide în Google Maps
                </a>
              </dd>
            </div>
            <div data-reveal>
              <dt className="t-label text-ink/55">Facebook</dt>
              <dd className="mt-3">
                <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" className="link-draw font-display text-2xl">
                  Chic Event Iași
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </section>
      <section aria-label="Hartă" className="mx-auto max-w-[88rem] px-5 pb-28 md:px-10">
        <div data-clip="up" className="overflow-hidden rounded-[2rem] border border-line">
          <iframe
            title={`Harta: ${site.address.full}`}
            src={site.mapsEmbed}
            className="h-[420px] w-full grayscale-[0.6] sepia-[0.15]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </PageShell>
  );
}
