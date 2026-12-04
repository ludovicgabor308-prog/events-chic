import { Parasol } from "@/components/parasol";

const steps = [
  {
    title: "Ne scrii pe WhatsApp",
    text: "Ne spui data, ce sărbătorești și câți invitați vin. Îți răspundem repede cu disponibilitatea.",
  },
  {
    title: "Stabilim povestea",
    text: "Alegem împreună tema, culorile, masa și momentele importante. Vii să vezi grădina, dacă vrei.",
  },
  {
    title: "Voi doar veniți",
    text: "În ziua evenimentului, totul e pregătit: decorul, masa, apa caldă, luminile. Voi vă bucurați.",
  },
];

/** Three steps on a line that draws itself, each with a parasol that opens. */
export function Process() {
  return (
    <section aria-labelledby="process-title" className="mx-auto max-w-[88rem] px-5 py-20 md:px-10 md:py-40">
      <div className="max-w-3xl">
        <p data-reveal className="t-label text-mauve">
          Cum lucrăm
        </p>
        <h2 id="process-title" data-split className="t-h1 mt-5">
          Trei pași <span className="t-it text-mauve">până la ziua ta.</span>
        </h2>
      </div>
      <div className="relative mt-20">
        <span data-line aria-hidden="true" className="absolute top-7 right-0 left-0 hidden h-px bg-plum/20 md:block" />
        <ol className="grid gap-14 md:grid-cols-3 md:gap-10">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal className="relative">
              <div className="flex items-center gap-4">
                <span className="relative flex size-14 items-center justify-center rounded-full bg-ivory">
                  <Parasol className="size-14" />
                </span>
                <span className="font-display text-5xl text-mauve tabular-nums">0{i + 1}</span>
              </div>
              <h3 className="t-h3 mt-8">{s.title}</h3>
              <p className="t-body mt-4 max-w-xs text-ink/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
