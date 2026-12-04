import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/closing-cta";
import { Faq } from "@/components/faq";
import { Gallery } from "@/components/gallery";
import { Marquee } from "@/components/marquee";
import { PageShell } from "@/components/page-shell";
import { Chapters } from "@/components/service/chapters";
import { Includes } from "@/components/service/includes";
import { PromiseLine } from "@/components/service/promise";
import { Related } from "@/components/service/related";
import { ServiceHero } from "@/components/service/service-hero";
import { photos } from "@/lib/images";
import { allPages, findPage } from "@/lib/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return allPages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = findPage(slug);
  if (!page) return {};
  const hero = photos[page.hero];
  return {
    title: page.name,
    description: page.intro,
    alternates: { canonical: `/${page.slug}` },
    openGraph: { title: `${page.name} · Chic Event Iași`, description: page.intro, images: [{ url: hero.src, width: hero.w, height: hero.h }] },
  };
}

/**
 * One template, eight stories: every event page and the venue page.
 * Hero → the story in three chapters → what we prepare → the promise →
 * real photos → questions → other stories → booking.
 */
export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = findPage(slug);
  if (!page) notFound();
  const isVenue = page.slug === "locatia";

  return (
    <PageShell>
      <ServiceHero service={page} crumb={isVenue ? "Acasă" : "Evenimente"} />
      <Marquee className="border-b border-line py-5 font-display text-3xl italic md:text-5xl" words={page.tags} speed={45} />
      <Chapters service={page} />
      <Includes service={page} />
      <PromiseLine text={page.promise} />
      <Gallery ids={page.gallery} title={isVenue ? "Plimbare" : "Galerie"} accent={isVenue ? "prin grădină" : "din evenimente reale"} />
      <Faq items={page.faq} className="border-t border-line" />
      {isVenue ? null : <Related current={page.slug} />}
      <ClosingCta photo={page.cover} message={page.whatsapp} />
    </PageShell>
  );
}
