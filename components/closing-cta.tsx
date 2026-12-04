import { Photo } from "@/components/photo";
import { Parasol, RingText } from "@/components/parasol";
import type { PhotoKey } from "@/lib/images";
import { site, waLink } from "@/lib/site";

/**
 * The last scene of every page: plum night, a parasol spinning slowly,
 * one clear question and two ways to answer it.
 */
export function ClosingCta({
  photo = "jacuzziSunset",
  message,
  title = "Data ta",
  accent = "mai e liberă?",
}: {
  photo?: PhotoKey;
  message?: string;
  title?: string;
  accent?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-plum text-paper">
      <div className="absolute inset-0 -z-10 opacity-35">
        <Photo id={photo} className="size-full" parallax={18} sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-plum via-plum/70 to-plum" />
      </div>
      <div className="mx-auto grid max-w-[88rem] items-center gap-14 px-5 py-20 md:px-10 md:py-40 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p data-reveal className="t-label text-rose">
            Rezervări pe WhatsApp
          </p>
          <h2 data-split className="t-mega mt-6">
            {title} <span className="t-it text-rose">{accent}</span>
          </h2>
          <p data-reveal className="t-lead mt-8 max-w-xl text-paper/80">
            Scrie-ne data, tipul evenimentului și câți invitați aveți. Îți răspundem repede, cu disponibilitatea și o propunere doar pentru voi.
          </p>
          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              Verifică pe WhatsApp
            </a>
            <a href={`tel:${site.phoneE164}`} className="btn btn-line-light">
              Sună: {site.phone}
            </a>
          </div>
        </div>
        <div data-reveal className="relative mx-auto aspect-square w-64 md:w-80">
          <RingText id="cta-ring" text="Chic Event · Iași · Grădină privată · Piscină · Jacuzzi · " className="spin-slow absolute inset-0 text-paper/80" />
          <Parasol className="spin-slow absolute inset-[22%]" />
        </div>
      </div>
    </section>
  );
}
