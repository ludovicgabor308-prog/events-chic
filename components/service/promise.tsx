import { Parasol } from "@/components/parasol";

/** One big sentence: the promise of the page. */
export function PromiseLine({ text }: { text: string }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 text-center md:px-10 md:py-40">
      <Parasol className="spin-slow mx-auto size-16" />
      <p data-split className="mt-10 font-display text-[clamp(2.2rem,1.2rem+3.6vw,5rem)] leading-[1.02] italic tracking-[-0.02em]">
        „{text}”
      </p>
      <p data-reveal className="t-label mt-10 text-mauve">
        Chic Event · Iași
      </p>
    </section>
  );
}
