export const site = {
  name: "Chic Event",
  tagline: "Grădină privată, piscină încălzită și jacuzzi în Iași",
  description:
    "Chic Event este o locație privată în Iași, cu grădină amenajată, piscină încălzită și jacuzzi, pentru cununii civile, botezuri, aniversări, burlăcițe, gender reveal, petreceri private și evenimente corporate. Design personalizat pentru fiecare eveniment.",
  url: "https://chicevent.ro",
  phone: "0745 277 894",
  phoneE164: "+40745277894",
  whatsapp: "40745277894",
  address: {
    street: "Stradela Moara de Vânt 36A",
    city: "Iași",
    county: "Iași",
    postalCode: "700376",
    full: "Stradela Moara de Vânt 36A, Iași 700376",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Stradela+Moara+de+V%C3%A2nt+36A%2C+Ia%C8%99i+700376",
  mapsEmbed: "https://www.google.com/maps?q=Stradela+Moara+de+V%C3%A2nt+36A,+Ia%C8%99i+700376&output=embed",
  socials: {
    facebook: "https://www.facebook.com/chiceventiasi",
  },
} as const;

/** Link de WhatsApp cu un mesaj deja scris. */
export function waLink(message = "Bună! Aș vrea să verific disponibilitatea pentru o dată la Chic Event.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/locatia", label: "Locația" },
  { href: "/evenimente", label: "Evenimente" },
  { href: "/design-si-catering", label: "Design" },
  { href: "/contact", label: "Contact" },
] as const;
