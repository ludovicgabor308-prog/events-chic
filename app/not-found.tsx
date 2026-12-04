import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { Parasol } from "@/components/parasol";

export default function NotFound() {
  return (
    <PageShell>
      <section className="mx-auto flex min-h-[80svh] max-w-3xl flex-col items-center justify-center px-5 pt-32 text-center">
        <Parasol className="spin-slow size-24" />
        <h1 data-split className="t-h1 mt-10">
          Pagina asta <span className="t-it text-mauve">s-a rătăcit prin grădină.</span>
        </h1>
        <Link data-reveal href="/" className="btn btn-plum mt-10">
          Înapoi acasă
        </Link>
      </section>
    </PageShell>
  );
}
