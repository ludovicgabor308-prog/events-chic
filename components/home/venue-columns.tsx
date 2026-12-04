import Link from "next/link";
import { Photo } from "@/components/photo";
import type { PhotoKey } from "@/lib/images";

const columns: { photos: PhotoKey[]; speed: number }[] = [
  { photos: ["gardenDay", "chicLanterns", "jacuzziLounge"], speed: -18 },
  { photos: ["poolFlowers", "diningRoom", "houseDusk"], speed: 14 },
  { photos: ["archBalloons", "jacuzziWine", "readingTalk"], speed: -24 },
];

const features = [
  "Piscină încălzită",
  "Jacuzzi în aer liber",
  "Grădină privată",
  "Hamace & canapele",
  "Terasă acoperită",
  "Sufragerie în casă",
  "Lumini de seară",
  "Design la fiecare eveniment",
];

/**
 * The venue: three columns of photos sliding at different speeds while the
 * text stays still in front, then the list of what the garden has.
 */
export function VenueColumns() {
  return (
    <section aria-labelledby="venue-title" className="relative overflow-hidden bg-plum text-paper">
      <div className="relative h-[115svh] min-h-[720px] md:h-[150svh] md:min-h-[900px]">
        <div className="absolute inset-0 grid grid-cols-2 gap-3 px-3 md:grid-cols-3 md:gap-5 md:px-5">
          {columns.map((col, c) => (
            <div key={c} className={c === 2 ? "hidden md:block" : undefined}>
              <div data-parallax={col.speed} className="flex flex-col gap-3 md:gap-5">
                {col.photos.map((id) => (
                  <Photo key={id} id={id} className="aspect-[3/4] rounded-[1.25rem]" sizes="(min-width: 768px) 33vw, 50vw" />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-plum via-plum/70 to-plum" />
        <div className="relative mx-auto flex h-full max-w-[88rem] flex-col items-center justify-center px-5 text-center md:px-10">
          <p data-reveal className="t-label text-rose">
            Locația
          </p>
          <h2 id="venue-title" data-split className="t-mega mt-6">
            O casă albă, <span className="t-it text-rose">o grădină secretă.</span>
          </h2>
          <p data-reveal className="t-lead mt-8 max-w-xl text-paper/85">
            Pe o străduță liniștită din Iași, în spatele unui gard viu înalt. Din stradă nu se vede nimic. Din grădină nu se vede nimic din oraș.
          </p>
          <Link data-reveal href="/locatia" className="btn btn-light mt-10">
            Plimbă-te prin locație
          </Link>
        </div>
      </div>
      <div className="mx-auto max-w-[88rem] px-5 pb-24 md:px-10 md:pb-32">
        <ul className="grid grid-cols-2 border-t border-paper/15 md:grid-cols-4">
          {features.map((f, i) => (
            <li key={f} data-reveal className="flex items-baseline gap-3 border-b border-paper/15 py-6 pr-4 md:py-8">
              <span className="font-display text-sm text-rose tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-xl md:text-2xl">{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
