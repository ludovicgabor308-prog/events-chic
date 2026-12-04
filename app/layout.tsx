import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { Cursor } from "@/components/cursor";
import { Header } from "@/components/header";
import { Intro } from "@/components/intro";
import { MobileCta } from "@/components/mobile-cta";
import { PageCurtain } from "@/components/page-curtain";
import { SmoothScroll } from "@/components/smooth-scroll";
import { site } from "@/lib/site";

/*
 * Three voices, all with latin-ext for ă â î ș ț:
 *   Cormorant Garamond  high-contrast serif for titles, with a true italic
 *   Jost                clean geometric sans for text and labels
 *   Pinyon Script       the "Chic" signature, used sparingly
 */
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  /* Variable axis: one file per style instead of one per weight. */
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const pinyon = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
  /* Only the small logo uses it: not worth a preload on the critical path. */
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.tagline}`,
    template: `%s · ${site.name} Iași`,
  },
  description: site.description,
  keywords: [
    "locație evenimente Iași",
    "piscină privată Iași",
    "jacuzzi Iași",
    "cununie civilă grădină Iași",
    "botez Iași",
    "petrecere burlăcițe Iași",
    "gender reveal Iași",
    "aniversare copii Iași",
    "petrecere privată Iași",
  ],
  openGraph: {
    type: "website",
    locale: "ro_RO",
    siteName: site.name,
    images: [{ url: "/images/venue-exterior/venue-exterior-aerial-01.jpg", width: 2048, height: 1536 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#2e1426",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EventVenue",
  name: site.name,
  url: site.url,
  telephone: site.phoneE164,
  description: site.description,
  image: `${site.url}/images/venue-exterior/venue-exterior-aerial-01.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.county,
    postalCode: site.address.postalCode,
    addressCountry: "RO",
  },
  amenityFeature: ["Piscină încălzită", "Jacuzzi", "Grădină privată"].map((name) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  })),
  sameAs: Object.values(site.socials),
};

/*
 * Runs before the first paint. Motion allowed: html.m hides animated
 * elements so they never flash. First desktop visit of the session: html.intro
 * shows the loader and html.hold makes first-screen animations wait for it.
 * Safety net: if the engine never starts, show everything after 4 s.
 */
const motionGate = `(function(){var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('m');try{if(!sessionStorage.getItem('chic-intro')&&matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches)d.classList.add('intro','hold')}catch(e){}setTimeout(function(){if(!window.__motion){d.classList.add('m-off');d.classList.remove('intro','hold')}},4000)})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro" className={`${cormorant.variable} ${jost.variable} ${pinyon.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Intro />
        <SmoothScroll />
        <PageCurtain />
        <Header />
        {children}
        <MobileCta />
        <Cursor />
        <div aria-hidden="true" className="grain" />
      </body>
    </html>
  );
}
