import { ClosingCta } from "@/components/closing-cta";
import { Faq } from "@/components/faq";
import { DayStory } from "@/components/home/day-story";
import { DesignStack } from "@/components/home/design-stack";
import { EventsIndex } from "@/components/home/events-index";
import { Hero } from "@/components/home/hero";
import { Manifesto } from "@/components/home/manifesto";
import { Process } from "@/components/home/process";
import { VenueColumns } from "@/components/home/venue-columns";
import { Marquee } from "@/components/marquee";
import { PageShell } from "@/components/page-shell";

const faq = [
  {
    q: "Ce fel de evenimente organizați?",
    a: "Cununii civile, botezuri, gender reveal, aniversări pentru copii și adulți, petreceri ale burlăcițelor, bridal shower, petreceri private și evenimente corporate. Și zile de vară la piscină, doar cu gașca ta.",
  },
  {
    q: "Locația e doar pentru grupul nostru?",
    a: "Da. Când rezervi, grădina, piscina încălzită și jacuzziul sunt numai ale voastre. Fără alte grupuri, fără ochi străini.",
  },
  {
    q: "Cum rezerv o dată?",
    a: "Scrie-ne pe WhatsApp la 0745 277 894 cu data, tipul evenimentului și numărul de invitați. Îți răspundem cu disponibilitatea și o ofertă.",
  },
  {
    q: "Ne ajutați cu decorul?",
    a: "Da, asta e partea noastră preferată. Fiecare eveniment primește un design personalizat: flori, masă, baloane, lumini și detalii pe tema voastră.",
  },
  {
    q: "Ce facem dacă plouă?",
    a: "Avem terasă acoperită și o sufragerie în casă, cu masă lungă. Stabilim împreună un plan B înainte de eveniment.",
  },
];

export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <Manifesto />
      <Marquee
        className="border-y border-line py-6 font-display text-4xl italic md:py-8 md:text-6xl"
        words={["Cununii", "Botezuri", "Aniversări", "Burlăcițe", "Gender reveal", "Bridal shower", "Petreceri private", "Corporate"]}
      />
      <DayStory />
      <EventsIndex />
      <DesignStack />
      <VenueColumns />
      <Process />
      <Faq items={faq} className="border-t border-line" />
      <ClosingCta />
    </PageShell>
  );
}
