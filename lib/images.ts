/**
 * Every photo on the site, in one place. All of them are real photos from
 * Chic Event (Iași). Width and height are the original pixel sizes, so
 * next/image keeps the aspect ratio and the page never jumps.
 *
 * `small: true` marks photos under ~800 px on the long side: use them only
 * as thumbnails or in grids, never as a full-width hero.
 */
import blurMap from "@/lib/blur.json";

export type Photo = {
  src: string;
  w: number;
  h: number;
  alt: string;
  /** 16 px blurred preview (lib/blur.json, from `npm run blur`). */
  blur?: string;
  small?: boolean;
};

const blurs = blurMap as Record<string, string>;

const p = (src: string, w: number, h: number, alt: string, small?: boolean): Photo => ({
  src: `/images/${src}`,
  w,
  h,
  alt,
  blur: blurs[`/images/${src}`],
  small,
});

/** Props that give any next/image the blurred preview of a photo. */
export function blurProps(photo: Photo) {
  return photo.blur ? ({ placeholder: "blur", blurDataURL: photo.blur } as const) : {};
}

export const photos = {
  /* Locația */
  aerial: p("venue-exterior/venue-exterior-aerial-01.jpg", 2048, 1536, "Grădina Chic Event văzută din dronă: jacuzzi, piscina, umbrelele cu dungi și casa"),
  gardenDay: p("venue-exterior/venue-exterior-garden-pool-day-01.jpg", 1440, 960, "Grădina ziua: piscina, șezlongurile, ghivecele albe, scaunul suspendat și foișorul"),
  houseDusk: p("venue-exterior/venue-exterior-house-dusk-01.jpg", 1440, 960, "Casa și terasa la apus, cu luminile aprinse și grădina în față"),
  poolFlowers: p("venue-exterior/venue-exterior-pool-flowers-01.jpg", 1536, 2048, "Buchet de floarea miresei pe o măsuță albă, lângă jacuzzi, în lumina amiezii"),
  chicLanterns: p("venue-interior/venue-interior-chic-lanterns-01.jpg", 1536, 2048, "Masa de lemn de pe terasă cu felinare de sticlă și literele din lemn CHIC"),
  diningRoom: p("venue-interior/venue-interior-dining-room-01.jpg", 1440, 1920, "Sufrageria: masă lungă îmbrăcată în alb, banchetă de catifea albastră și trandafiri albi"),
  lounge: p("venue-interior/venue-interior-lounge-tuxedo-01.jpg", 1421, 1895, "Colțul de lounge cu un smoching pe manechin, canapea albastră și lampă arcuită"),
  teddySign: p("venue-interior/venue-interior-teddy-chic-sign-01.jpg", 560, 747, "Ursuleț uriaș, baloane albe și literele CHIC pe masa de pe terasă", true),

  /* Piscină și jacuzzi */
  jacuzziWine: p("jacuzzi/jacuzzi-woman-wine-01.jpg", 1440, 1920, "Femeie în jacuzzi cu un pahar de vin rosé, la apus"),
  jacuzziSunset: p("jacuzzi/jacuzzi-group-sunset-01.jpg", 1924, 2048, "Prieteni în jurul jacuzziului la lăsarea serii, cu casa luminată în spate"),
  jacuzziLounge: p("jacuzzi/jacuzzi-lounge-detail-01.jpg", 1440, 1800, "Apa jacuzziului cu jeturile pornite și canapelele din foișor în spate"),
  jacuzziParty: p("jacuzzi/jacuzzi-woman-party-01.jpg", 1440, 1920, "Relaxare în jacuzzi în timpul unei petreceri, cu hamacul și invitații pe gazon"),
  poolKids: p("pool/pool-kids-inflatables-01.jpg", 1440, 1800, "Copii în piscină cu colaci în formă de pepene și animatori costumați"),

  /* Nunți și cununii */
  weddingArch: p("wedding/wedding-ceremony-white-arch-01.jpg", 1206, 1740, "Mirii la arcada albă în timpul cununiei, cu invitații privind"),
  weddingSign: p("wedding/wedding-mr-mrs-sign-table-01.jpg", 644, 877, "Plăcuța Mr & Mrs atârnată deasupra mesei lungi din grădină", true),
  weddingMonogram: p("wedding/wedding-table-monogram-aa-01.jpg", 768, 1024, "Aranjament de masă ivoire cu inel de ratan și meniu cu monograma A / A", true),
  weddingBouquet: p("wedding/wedding-bridal-bouquet-01.jpg", 341, 512, "Buchetul miresei cu trandafiri albi și roz și eucalipt", true),
  weddingToast: p("wedding/wedding-couple-toast-bw-01.jpg", 512, 341, "Mirii ciocnind paharele, fotografie alb-negru", true),
  archBalloons: p("photo-backdrop/photo-backdrop-white-arch-balloons-01.jpg", 1440, 1800, "Invitată cu baloane pastelate în arcada albă din grădină"),

  /* Burlăcițe */
  bachPool: p("bachelorette-party/bachelorette-pool-group-daisies-01.jpg", 1440, 1800, "Nouă prietene ciocnind în piscină, printre colaci uriași în formă de margarete"),
  bachBedroom: p("bachelorette-party/bachelorette-bride-balloons-bedroom-01.jpg", 1000, 1074, "Dormitor decorat cu baloane argintii BRIDE și baloane albe"),
  bachCakepop: p("bachelorette-party/bachelorette-bride-to-be-cakepop-01.jpg", 590, 786, "Cake pop cu mesajul Bride to be, ținut deasupra piscinei", true),
  bachSunglasses: p("bachelorette-party/bachelorette-toast-heart-sunglasses-01.jpg", 590, 786, "Două prietene cu ochelari în formă de inimă ciocnind rosé în fața arcadei", true),

  /* Aniversări */
  birthdayFirst: p("birthday/birthday-first-sun-cloud-balloons-01.jpg", 1536, 1904, "Arcadă de baloane pastelate cu soare, nor și cifra 1, pentru prima aniversare"),
  birthdayDino: p("birthday/birthday-dinosaur-balloon-arch-01.jpg", 1440, 1920, "Arcadă hexagonală cu baloane salvie și aurii, pentru o petrecere cu dinozauri"),
  birthdayDj: p("birthday/birthday-dinosaur-dj-booth-01.jpg", 1502, 2048, "Cabina de DJ și barul la petrecerea cu dinozauri"),
  birthdayTropical: p("birthday/birthday-table-tropical-palm-01.jpg", 1664, 2048, "Masă lungă în grădină cu frunze de palmier, șervețele salvie și scaune albe"),
  birthdayWelcome: p("birthday/birthday-welcome-easel-palm-01.jpg", 1536, 2048, "Panou Welcome la intrare, lângă un aranjament mare de frunze de palmier"),
  birthdayAutumn: p("birthday/birthday-table-happy-36-andrei-autumn-01.jpg", 1440, 1920, "Aranjament de toamnă pentru o aniversare: flori uscate, ratan și un dovleac mic"),
  birthdayCanapes: p("birthday/birthday-canapes-photo-picks-01.jpg", 2048, 1536, "Canapele cu scobitori personalizate pentru o aniversare de copil"),
  tropicalPlace: p("_alternates/birthday-table-tropical-palm-02.jpg", 1536, 2048, "Detaliu de masă tropicală: frunză de palmier, șervețel salvie și meniu cu junglă"),

  /* Botez și gender reveal */
  christeningPink: p("christening/christening-table-pink-teddies-01.jpg", 1179, 859, "Masă de botez pentru fetiță, cu flori roz și ursuleți mici"),
  christeningBlue: p("christening/christening-table-blue-hydrangea-01.jpg", 1536, 2048, "Masă de botez pentru băiețel, cu hortensii albastre și mărturii albastre"),
  christeningWall: p("christening/christening-champagne-wall-01.jpg", 768, 1024, "Perete de pahare cu ghirlandă de eucalipt și săgeata Welcome", true),
  revealCouple: p("gender-reveal/gender-reveal-couple-sign-01.jpg", 1206, 1507, "Viitorii părinți lângă panoul What will baby be, Boy or Girl"),
  revealTable: p("gender-reveal/gender-reveal-table-pink-blue-01.jpg", 1439, 1919, "Masă de gender reveal cu flori roz și albastre și lumânări roz"),
  revealTable2: p("_alternates/gender-reveal-table-pink-blue-02.jpg", 1536, 2048, "Aceeași masă de gender reveal, cu cartonașul Boy or Girl și scaune de catifea"),

  /* Petreceri private */
  nightNeon: p("private-party/private-party-night-neon-01.jpg", 1536, 2048, "Petrecere de seară văzută de sus: jacuzzi, lumini neon roz și portocalii, invitați pe terasă"),
  roseToast: p("private-party/private-party-rose-wine-toast-01.jpg", 1440, 1797, "Multe mâini ciocnind pahare de vin rosé în grădină"),
  featherCake: p("private-party/private-party-cake-feather-rain-01.jpg", 1440, 1800, "Momentul tortului seara, cu pene albe căzând peste invitați"),
  picnic: p("private-party/private-party-picnic-baskets-01.jpg", 1440, 1920, "Două prietene cu coșuri de picnic pe gazon, în fața gardului viu"),
  readingTalk: p("reading/reading-garden-talk-champagne-wall-01.jpg", 1536, 2048, "Întâlnire în grădină: invitați pe gazon ascultând un vorbitor sub arcadă"),
  readingClub: p("reading/reading-book-club-table-01.jpg", 1440, 1797, "Invitată citind la o masă aranjată, în cadrul unui club de carte"),

  /* Design și catering */
  tableGerbera: p("table-decor/table-decor-red-gerbera-candles-01.jpg", 1440, 1920, "Aranjament de masă cu gerbera roșii, lumânări crem și ierburi uscate"),
  tableBlackGold: p("table-decor/table-decor-black-white-gold-01.jpg", 1536, 2048, "Aranjament modern alb, negru și auriu, cu lumânare neagră răsucită"),
  tablePeony: p("table-decor/table-decor-blush-sage-peony-01.jpg", 1536, 2048, "Aranjament cu bujor roz, șervețel salvie și farfurie gri"),
  tablePeonyLong: p("_alternates/table-decor-blush-sage-peony-02.jpg", 1152, 2048, "Masa lungă roz-salvie, cu flori pastelate și lumânări"),
  tableCandelabra: p("table-decor/table-decor-champagne-candelabra-01.jpg", 1440, 960, "Masă lungă în grădină cu sfeșnice aurii și frapieră"),
  tableLilac: p("table-decor/table-decor-lilac-candles-01.jpg", 768, 857, "Masă lungă cu flori liliachii și lumânări albe înalte", true),
  tableIvory: p("table-decor/table-decor-night-ivory-gold-01.jpg", 768, 1024, "Masă de seară cu farfurii de sticlă, șervețele ivoire și panglici aurii", true),
  tableIvory2: p("_alternates/table-decor-night-ivory-gold-02.jpg", 768, 1024, "Detaliu de masă ivoire-auriu cu o garoafă roz", true),
  grazing: p("catering/catering-grazing-table-tacos-01.jpg", 1536, 2048, "Masă de lemn cu tacos mini, gustări prăjite, salată și dipuri"),
  dessert: p("catering/catering-dessert-table-pink-01.jpg", 1536, 2048, "Candy bar roz cu macarons, cupcakes, căpșuni în ciocolată și torturi"),
  charcuterie: p("catering/catering-charcuterie-eucalyptus-01.jpg", 768, 1024, "Platou de mezeluri și fructe pe o masă albă cu eucalipt", true),
  snackBasket: p("catering/catering-snack-basket-01.jpg", 1440, 1920, "Coș de răchită cu chipsuri, covrigei și băuturi răcoritoare pe gazon"),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
