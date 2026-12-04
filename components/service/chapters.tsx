import { Photo } from "@/components/photo";
import { photos } from "@/lib/images";
import type { Service } from "@/lib/services";
import { cn } from "@/lib/utils";

const roman = ["I", "II", "III", "IV", "V"];

/**
 * The story of the event, in three chapters. Photos and text alternate
 * sides; each photo uncovers itself and drifts inside its frame, each
 * chapter title rises line by line.
 */
export function Chapters({ service }: { service: Service }) {
  return (
    <section id="povestea" aria-label="Povestea" className="mx-auto max-w-[88rem] scroll-mt-24 px-5 py-20 md:px-10 md:py-40">
      <div className="mb-20 flex items-end justify-between gap-8 md:mb-28">
        <h2 data-split className="t-h2 max-w-3xl">
          Povestea unei zile <span className="t-it text-mauve">la Chic.</span>
        </h2>
        <span data-line aria-hidden="true" className="mb-4 hidden h-px flex-1 bg-plum/20 md:block" />
      </div>
      <div className="space-y-28 md:space-y-40">
        {service.story.map((ch, i) => {
          const flip = i % 2 === 1;
          const small = photos[ch.photo].small;
          return (
            <article key={ch.title} className="grid items-center gap-10 md:grid-cols-2 md:gap-20">
              <div className={cn("relative", flip && "md:order-2")}>
                <Photo
                  id={ch.photo}
                  reveal={flip ? "left" : "right"}
                  parallax={small ? undefined : 16}
                  className={cn("aspect-[4/5] rounded-[2rem]", small && "mx-auto max-w-md")}
                  sizes="(min-width: 768px) 45vw, 100vw"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -top-10 font-display text-[7rem] leading-none text-mauve/20 italic md:-top-16 md:text-[10rem]",
                    flip ? "-left-2 md:-left-10" : "-right-2 md:-right-10",
                  )}
                >
                  {roman[i]}
                </span>
              </div>
              <div className={cn(flip && "md:order-1")}>
                <p data-reveal className="t-label text-mauve">
                  Capitolul {roman[i]} · {ch.label}
                </p>
                <h3 data-split className="t-h2 mt-5">
                  {ch.title}
                </h3>
                <p data-reveal className="t-lead mt-7 max-w-lg text-ink/75">
                  {ch.text}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
