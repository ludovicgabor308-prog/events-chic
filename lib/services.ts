import type { PhotoKey } from "@/lib/images";

/**
 * Every event page is built from one entry here (app/[slug]/page.tsx).
 * The copy follows Chic Event's own voice on Facebook: warm, direct,
 * a little glamorous, never stiff. "Tu aduci oamenii dragi, noi ne ocupăm de rest."
 *
 * Nothing here states prices, capacities or opening hours: those are
 * confirmed on WhatsApp, case by case.
 */

export type Mood = "blush" | "aqua" | "sage" | "lilac" | "champagne" | "plum";

export type Chapter = {
  label: string;
  title: string;
  text: string;
  photo: PhotoKey;
};

export type Service = {
  slug: string;
  /** Short name, for menus and cards. */
  name: string;
  /** First line of the big title. */
  title: string;
  /** Second line of the big title, set in italic. */
  accent: string;
  kicker: string;
  intro: string;
  hero: PhotoKey;
  /** Small photo that overlaps the hero frame. */
  heroSmall: PhotoKey;
  cover: PhotoKey;
  mood: Mood;
  tags: string[];
  story: Chapter[];
  includes: { title: string; text: string }[];
  gallery: PhotoKey[];
  promise: string;
  faq: { q: string; a: string }[];
  whatsapp: string;
};

export const services: Service[] = [
  {
    slug: "piscina-si-jacuzzi",
    name: "Piscină & jacuzzi",
    title: "O zi de vară",
    accent: "exact cum trebuie",
    kicker: "Piscină încălzită · Jacuzzi · Grădină privată",
    intro:
      "Strânge-ți gașca și ia toată grădina doar pentru voi. Piscină încălzită, jacuzzi sub cerul liber, hamace, canapele și muzica voastră. Zero griji, doar răsfăț de dimineața până seara.",
    hero: "jacuzziWine",
    heroSmall: "poolKids",
    cover: "jacuzziSunset",
    mood: "aqua",
    tags: ["Piscină încălzită", "Jacuzzi", "Hamace", "Canapele", "Lumini de seară"],
    story: [
      {
        label: "Dimineața",
        title: "Grădina e a voastră",
        text: "Poarta se închide în urma voastră și restul lumii rămâne afară. Gazonul e proaspăt, umbrelele cu dungi sunt deschise, iar apa din piscină vă așteaptă caldă. Nu împarți nimic cu străini: piscina e numai a grupului tău.",
        photo: "gardenDay",
      },
      {
        label: "După-amiaza",
        title: "Apă, soare și râsete",
        text: "Colaci uriași, un playlist bun și băuturi reci la marginea apei. Cei mici se bălăcesc, cei mari se întind pe șezlong. Între două scufundări, hamacul și canapelele din foișor sunt locul perfect pentru o poveste lungă.",
        photo: "poolKids",
      },
      {
        label: "Apusul",
        title: "Jacuzzi la ora de aur",
        text: "Când soarele coboară după casă, jacuzziul devine centrul serii. Un pahar de rosé, jeturile pornite și cerul care se colorează în roz. E momentul pe care toată lumea îl pozează.",
        photo: "jacuzziSunset",
      },
    ],
    includes: [
      { title: "Piscină încălzită", text: "Apă caldă chiar și în serile răcoroase, doar pentru grupul tău." },
      { title: "Jacuzzi în aer liber", text: "Pe deck, lângă piscină, cu vedere spre grădină și casă." },
      { title: "Zonă de relaxare", text: "Hamace, șezlonguri, puf-uri pe gazon și canapele în foișorul acoperit." },
      { title: "Grădină amenajată", text: "Gazon îngrijit, gard viu înalt, umbrele mari și intimitate totală." },
      { title: "Lumini de seară", text: "Lumini ambientale roz și portocalii, pentru când ziua devine petrecere." },
      { title: "Muzica voastră", text: "Vă conectați playlistul și petrecerea are coloana sonoră pe care o vreți." },
    ],
    gallery: ["jacuzziWine", "poolKids", "jacuzziLounge", "jacuzziParty", "jacuzziSunset", "poolFlowers", "aerial", "nightNeon"],
    promise: "Strânge-ți gașca. Noi pregătim apa caldă, umbrelele și lumina de apus.",
    faq: [
      {
        q: "Piscina e privată sau o împărțim cu alte grupuri?",
        a: "E privată. Când rezervi, piscina, jacuzziul și grădina sunt numai ale grupului tău.",
      },
      {
        q: "Piscina e încălzită?",
        a: "Da, piscina este încălzită, așa că apa e plăcută și dimineața devreme, și seara târziu.",
      },
      {
        q: "Cât costă o zi la piscină?",
        a: "Tariful depinde de dată și de numărul de persoane. Scrie-ne pe WhatsApp și îți trimitem oferta pentru ziua ta.",
      },
      {
        q: "Putem aduce mâncarea și băuturile noastre?",
        a: "Spune-ne ce plănuiești când rezervi și găsim împreună varianta potrivită, de la un coș de gustări la o masă completă.",
      },
    ],
    whatsapp: "Bună! Aș vrea să rezerv piscina și jacuzziul la Chic Event. Ce date mai sunt libere?",
  },
  {
    slug: "cununie-civila",
    name: "Cununie civilă",
    title: "Cununia ta,",
    accent: "în grădină",
    kicker: "Cununii civile · Nunți intime · Petreceri după starea civilă",
    intro:
      "Un „da” spus sub arcada albă, cu oamenii dragi aproape și grădina înflorită în jur. Pentru cupluri care vor o zi elegantă, intimă și foarte a lor.",
    hero: "weddingArch",
    heroSmall: "weddingMonogram",
    cover: "weddingArch",
    mood: "champagne",
    tags: ["Arcadă albă", "Masă festivă", "Monograme", "Flori naturale", "Seară în grădină"],
    story: [
      {
        label: "Ceremonia",
        title: "Arcada albă, cuvintele voastre",
        text: "Arcada cu cercuri albe și coloana de flori devin altarul vostru. Invitații stau aproape, nu pe ultimul rând al unei săli mari. Fiecare privire, fiecare lacrimă și fiecare zâmbet se văd.",
        photo: "weddingArch",
      },
      {
        label: "Masa",
        title: "Detalii cu inițialele voastre",
        text: "Masa lungă din grădină primește fețe de masă albe, inele de ratan, meniuri cu monograma voastră și flori alese pe tema zilei. Plăcuța Mr & Mrs atârnă între crengi, deasupra locului vostru.",
        photo: "weddingSign",
      },
      {
        label: "Seara",
        title: "Toastul care ține până târziu",
        text: "După poze și tort, grădina se luminează. Jacuzziul, terasa și lounge-ul rămân deschise pentru cei care nu vor să plece. O nuntă mică, dar cu toată atmosfera unei nunți mari.",
        photo: "tableCandelabra",
      },
    ],
    includes: [
      { title: "Arcadă pentru ceremonie", text: "Arcada albă în grădină, cu decor floral pe tema voastră." },
      { title: "Masă festivă personalizată", text: "Fețe de masă, farfurii, pahare, flori și meniuri cu monograma voastră." },
      { title: "Colț de poze", text: "Arcade, baloane și plăcuțe care arată superb în fiecare fotografie." },
      { title: "Seară în grădină", text: "Lumini ambientale, terasă acoperită și jacuzzi pentru petrecerea de după." },
      { title: "Sufragerie în interior", text: "O masă lungă în casă, dacă vremea are alte planuri." },
      { title: "Un singur eveniment", text: "Ziua e a voastră. Nu împărțiți locația cu altă nuntă." },
    ],
    gallery: ["weddingArch", "weddingSign", "weddingMonogram", "weddingBouquet", "weddingToast", "tableCandelabra", "archBalloons", "diningRoom"],
    promise: "Voi spuneți „da”. Noi ne ocupăm ca totul să arate exact cum l-ați visat.",
    faq: [
      {
        q: "Putem face și ceremonia, și petrecerea la voi?",
        a: "Da. Ceremonia are loc sub arcada din grădină, iar petrecerea continuă la masa festivă, pe terasă și în jurul jacuzziului.",
      },
      {
        q: "Ce se întâmplă dacă plouă?",
        a: "Avem terasă acoperită și o sufragerie în interior, cu masă lungă. Stabilim împreună un plan B înainte de eveniment.",
      },
      {
        q: "Putem alege tema și culorile?",
        a: "Sigur. Fiecare eveniment primește un design personalizat: flori, fețe de masă, meniuri și decor pe culorile voastre.",
      },
    ],
    whatsapp: "Bună! Ne căsătorim și am vrea să vedem dacă data noastră e liberă la Chic Event.",
  },
  {
    slug: "botez-si-gender-reveal",
    name: "Botez & gender reveal",
    title: "Primele",
    accent: "povești de familie",
    kicker: "Botezuri · Gender reveal · Baby shower",
    intro:
      "Momentele în care familia crește merită un decor la fel de tandru ca ele. Mese în roz sau bleu, ursuleți, hortensii și un panou care întreabă: „Băiat sau fată?”",
    hero: "christeningBlue",
    heroSmall: "christeningPink",
    cover: "revealCouple",
    mood: "blush",
    tags: ["Botez", "Gender reveal", "Baby shower", "Mărturii", "Candy bar"],
    story: [
      {
        label: "Întrebarea",
        title: "Băiat sau fată?",
        text: "Viitorii părinți în alb, panoul cu întrebarea cea mare, tortul care ascunde răspunsul și arcada albă în spate. La un gender reveal, toată lumea ține respirația, apoi izbucnește în aplauze.",
        photo: "revealCouple",
      },
      {
        label: "Masa",
        title: "Roz, bleu și tot ce e între",
        text: "Flori roz și albastre în sticle de sticlă, lumânări subțiri și cartonașe „Boy or Girl”. Pentru botez, alegem tema bebelușului: ursuleți și flori pudrate pentru fetițe, hortensii albastre pentru băieței.",
        photo: "revealTable",
      },
      {
        label: "Detaliile",
        title: "Mărturii și bun venit",
        text: "Peretele de pahare cu ghirlandă de eucalipt îi întâmpină pe invitați. Pe fiecare farfurie așteaptă o mărturie, iar în grădină e loc pentru bunici, verișori și cei mici care aleargă desculți pe gazon.",
        photo: "christeningWall",
      },
    ],
    includes: [
      { title: "Decor pe tema bebelușului", text: "Roz, bleu sau neutru, cu flori, ursuleți și lumânări." },
      { title: "Panou și colț de poze", text: "Panou personalizat, arcadă albă și baloane pentru fotografii." },
      { title: "Masă festivă", text: "În grădină, în gazebo sau în sufrageria din casă." },
      { title: "Perete de bun venit", text: "Perete de pahare cu eucalipt și săgeata „Welcome”." },
      { title: "Spațiu pentru copii", text: "Gazon moale, piscina încălzită și mult loc de joacă." },
      { title: "Liniște pentru bebeluș", text: "Casa are camere unde cel mic se poate odihni departe de muzică." },
    ],
    gallery: ["revealCouple", "revealTable", "revealTable2", "christeningBlue", "christeningPink", "christeningWall", "archBalloons", "dessert"],
    promise: "Voi aveți grijă de cel mic. Noi avem grijă ca ziua lui să arate ca un basm.",
    faq: [
      {
        q: "Organizați și petrecerea de după slujba de botez?",
        a: "Da. Invitații vin direct de la biserică în grădină, unde masa și decorul sunt deja pregătite.",
      },
      {
        q: "Cum păstrați secretul la gender reveal?",
        a: "Doar o singură persoană știe răspunsul. Ea ne spune culoarea, iar noi pregătim surpriza fără ca părinții să afle.",
      },
      {
        q: "Este locația potrivită pentru bebeluși și copii mici?",
        a: "Da. E o casă cu grădină închisă, cu spațiu de odihnă în interior și mult loc de joacă afară.",
      },
    ],
    whatsapp: "Bună! Aș vrea să organizez un botez / gender reveal la Chic Event. Ce date mai sunt libere?",
  },
  {
    slug: "aniversari",
    name: "Aniversări",
    title: "La mulți ani,",
    accent: "în stil chic",
    kicker: "Petreceri pentru copii · Aniversări pentru adulți · Prima aniversare",
    intro:
      "De la primul an, cu baloane în formă de soare și nori, până la 36 de ani, cu dovleci și flori uscate. Fiecare aniversare primește tema ei, de la invitație până la ultima scobitoare.",
    hero: "birthdayFirst",
    heroSmall: "birthdayCanapes",
    cover: "birthdayDino",
    mood: "sage",
    tags: ["Prima aniversare", "Petreceri tematice", "Arcade de baloane", "DJ", "Candy bar"],
    story: [
      {
        label: "Tema",
        title: "Dinozauri, junglă, soare sau nori",
        text: "Pornim de la ce iubește sărbătoritul. Pentru Cezar Ștefan, tema a fost jungla: arcadă hexagonală cu baloane salvie și aurii, un dinozaur cât un copil și o cabină de DJ cu numele lui.",
        photo: "birthdayDino",
      },
      {
        label: "Masa",
        title: "O masă lungă sub cerul liber",
        text: "Frunze de palmier pe toată lungimea mesei, șervețele salvie, inele de ratan și scaune albe. Pe meniu, desene cu junglă. Copiii se așază lângă prieteni, iar părinții au în sfârșit timp de o cafea.",
        photo: "birthdayTropical",
      },
      {
        label: "Surpriza",
        title: "Detalii pe care le ține minte",
        text: "Canapele cu fața sărbătoritului pe scobitori, piscina cu colaci-pepene și animatori costumați. Pentru adulți, mese de toamnă cu flori uscate și un mesaj personalizat pe fiecare farfurie.",
        photo: "birthdayCanapes",
      },
    ],
    includes: [
      { title: "Temă personalizată", text: "De la dinozauri și junglă la pastel sau toamnă, totul pe gustul sărbătoritului." },
      { title: "Arcade de baloane", text: "Baloane, folii și litere cu numele sau vârsta sărbătoritului." },
      { title: "Masă tematică", text: "Fețe de masă, runner, meniuri și decor asortat temei." },
      { title: "Piscină pentru copii", text: "Apă încălzită, colaci și distracție sub ochii părinților." },
      { title: "Muzică și DJ", text: "Loc pregătit pentru DJ sau pentru playlistul vostru." },
      { title: "Aniversări pentru adulți", text: "Cine elegante, petreceri de seară și jacuzzi până târziu." },
    ],
    gallery: ["birthdayFirst", "birthdayDino", "birthdayDj", "birthdayTropical", "tropicalPlace", "birthdayWelcome", "birthdayAutumn", "birthdayCanapes", "poolKids"],
    promise: "Tu alegi tema. Noi o transformăm într-o zi de care se vorbește până la următoarea aniversare.",
    faq: [
      {
        q: "Faceți petreceri și pentru copii, și pentru adulți?",
        a: "Da. Avem petreceri tematice pentru copii, prime aniversări și aniversări elegante pentru adulți, ziua sau seara.",
      },
      {
        q: "Copiii pot intra în piscină?",
        a: "Da, piscina este încălzită și e mereu una dintre atracțiile petrecerii. Copiii stau în apă doar cu un adult aproape.",
      },
      {
        q: "Ne ajutați cu tema și decorul?",
        a: "Da. Ne spui ce iubește sărbătoritul și propunem tema: baloane, masă, panou de bun venit și detalii personalizate.",
      },
    ],
    whatsapp: "Bună! Aș vrea să organizez o aniversare la Chic Event. Ce date mai sunt libere?",
  },
  {
    slug: "burlacite",
    name: "Burlăcițe & bridal shower",
    title: "Feminine & chic",
    accent: "at its best",
    kicker: "Petrecerea burlăcițelor · Bridal shower · Girls' day",
    intro:
      "Halate, ochelari în formă de inimă, margarete uriașe în piscină și un dormitor plin de baloane „BRIDE”. Ultima petrecere înainte de nuntă, cu prietenele care contează.",
    hero: "bachPool",
    heroSmall: "bachSunglasses",
    cover: "bachPool",
    mood: "lilac",
    tags: ["Bachelorette", "Bridal shower", "Pool party", "Brunch", "Rosé"],
    story: [
      {
        label: "Sosirea",
        title: "Camera miresei",
        text: "Mireasa intră și găsește un perete de baloane argintii „BRIDE”, baloane albe pe tavan și pe pat și un buchet mic pe noptieră. Prima poză a zilei se face aici.",
        photo: "bachBedroom",
      },
      {
        label: "Pool party",
        title: "Margarete, rosé și piscină caldă",
        text: "Toate fetele în halate, apoi în costume de baie. Colacii-margaretă plutesc, paharele se ciocnesc în apă, iar cake pop-urile „Bride to be” dispar mai repede decât apar.",
        photo: "bachPool",
      },
      {
        label: "Seara",
        title: "Jacuzzi și lumini roz",
        text: "Când se lasă seara, luminile roz se aprind pe terasă. Jacuzziul, muzica și prietenele cele mai bune. Fără ochi străini, fără grabă, fără program.",
        photo: "nightNeon",
      },
    ],
    includes: [
      { title: "Decor pentru mireasă", text: "Baloane „BRIDE”, eșarfe, panouri și detalii roz-argintii." },
      { title: "Pool party privat", text: "Piscina încălzită și jacuzziul doar pentru voi." },
      { title: "Camera miresei", text: "Un dormitor decorat pentru pregătiri și primele poze." },
      { title: "Brunch sau candy bar", text: "Gustări, dulciuri și rosé, aranjate frumos pe măsuțe." },
      { title: "Colț de poze", text: "Arcada albă și baloane pastelate, perfecte pentru fotografii." },
      { title: "Seară cu lumini", text: "Lumini roz pe terasă, muzica voastră și jacuzzi până târziu." },
    ],
    gallery: ["bachPool", "bachBedroom", "bachSunglasses", "bachCakepop", "archBalloons", "roseToast", "dessert", "jacuzziWine"],
    promise: "Voi aduceți fetele și voia bună. Noi pregătim baloanele, piscina și lumina roz.",
    faq: [
      {
        q: "Putem organiza și un bridal shower mai liniștit?",
        a: "Da. Un brunch în grădină, o masă aranjată și un colț de poze sunt la fel de frumoase ca un pool party.",
      },
      {
        q: "Putem rămâne și seara?",
        a: "Da. Grădina are lumini de seară, terasă acoperită și jacuzzi. Stabilim împreună durata când rezervi.",
      },
      {
        q: "Decorați camera miresei?",
        a: "Da, putem pregăti un dormitor cu baloane „BRIDE” și detalii pentru pregătiri și primele poze.",
      },
    ],
    whatsapp: "Bună! Vrem să organizăm o petrecere a burlăcițelor la Chic Event. Ce date mai sunt libere?",
  },
  {
    slug: "petreceri-private",
    name: "Petreceri private & corporate",
    title: "Seri private,",
    accent: "fără ochi străini",
    kicker: "Petreceri private · Team building · Cluburi de carte · Lansări",
    intro:
      "O casă cu grădină doar pentru oamenii tăi. Pentru prieteni care vor o seară cu lumini neon, pentru echipe care merită o zi altfel și pentru întâlniri care au nevoie de liniște și rafinament.",
    hero: "nightNeon",
    heroSmall: "roseToast",
    cover: "nightNeon",
    mood: "plum",
    tags: ["Petreceri de seară", "Corporate", "Team building", "Club de carte", "Picnic"],
    story: [
      {
        label: "Atmosfera",
        title: "Grădina se aprinde",
        text: "Seara, luminile roz și portocalii transformă grădina. Canapelele de pe terasă se umplu, jacuzziul strălucește turcoaz și fiecare colț arată ca dintr-un film. O petrecere privată, cu atmosferă de club.",
        photo: "nightNeon",
      },
      {
        label: "Echipa",
        title: "O zi altfel pentru colegi",
        text: "Discuții în grădină, gustări pe gazon, apoi piscină și jacuzzi. Pentru echipe mici, o zi la Chic e un team building fără săli de conferință și fără program rigid.",
        photo: "readingTalk",
      },
      {
        label: "Momentul",
        title: "Tortul, penele, toastul",
        text: "Pene albe care cad peste invitați când apare tortul. Zeci de pahare de rosé ridicate în același timp. Momentele astea nu se pot repeta, așa că le pregătim cu grijă.",
        photo: "featherCake",
      },
    ],
    includes: [
      { title: "Locație exclusivă", text: "Toată casa și grădina doar pentru grupul tău." },
      { title: "Lumini și atmosferă", text: "Lumini ambientale, lounge pe terasă și puf-uri pe gazon." },
      { title: "Evenimente corporate", text: "Team building, întâlniri de echipă, lansări și prezentări în grădină." },
      { title: "Cluburi de carte și talk-uri", text: "Arcada din grădină devine scenă, iar gazonul devine sală." },
      { title: "Piscină și jacuzzi", text: "Pentru când partea serioasă s-a terminat." },
      { title: "Catering pe gustul vostru", text: "Grazing table, gustări, candy bar sau coșuri de picnic." },
    ],
    gallery: ["nightNeon", "roseToast", "featherCake", "readingTalk", "readingClub", "picnic", "grazing", "houseDusk"],
    promise: "Tu alegi oamenii. Noi facem ca seara să arate ca dintr-un film.",
    faq: [
      {
        q: "Organizați evenimente pentru firme?",
        a: "Da. Grădina, terasa și sufrageria se potrivesc pentru team building, întâlniri de echipă, lansări și prezentări.",
      },
      {
        q: "Putem avea DJ sau muzică live?",
        a: "Da, putem pregăti loc pentru DJ. Spune-ne de ce ai nevoie când rezervi.",
      },
      {
        q: "Locația e doar pentru noi?",
        a: "Da. Organizăm un singur eveniment odată, așa că toată locația este a grupului tău.",
      },
    ],
    whatsapp: "Bună! Aș vrea să organizez o petrecere privată / un eveniment corporate la Chic Event. Ce date mai sunt libere?",
  },
  {
    slug: "design-si-catering",
    name: "Design & catering",
    title: "Fiecare masă",
    accent: "spune o poveste",
    kicker: "Design de eveniment · Aranjamente florale · Candy bar · Grazing table",
    intro:
      "Nu avem un singur decor pe care îl punem la fiecare eveniment. Avem un fel de a asculta. Ne spui cine ești, ce iubești și ce sărbătorești, apoi construim masa, florile și lumina în jurul tău.",
    hero: "tableGerbera",
    heroSmall: "tableIvory",
    cover: "tablePeony",
    mood: "champagne",
    tags: ["Aranjamente florale", "Mese tematice", "Candy bar", "Grazing table", "Lumânări"],
    story: [
      {
        label: "Paleta",
        title: "Pornim de la culoare",
        text: "Roșu de gerbera cu lumânări crem. Roz pudrat cu salvie. Alb, negru și auriu, cu o lumânare neagră răsucită. Fiecare paletă schimbă complet atmosfera aceleiași grădini.",
        photo: "tableBlackGold",
      },
      {
        label: "Masa",
        title: "Detaliile pe care le vezi de aproape",
        text: "Farfurii suprapuse, inele de ratan, panglici aurii, cartonașe scrise de mână și flori puse una câte una. Sunt lucrurile pe care invitații le fotografiază înainte să se așeze.",
        photo: "tablePeony",
      },
      {
        label: "Gustul",
        title: "O masă care arată la fel de bine cum e de bună",
        text: "Grazing table cu tacos mini și dipuri, candy bar roz cu macarons și căpșuni în ciocolată, platouri cu eucalipt sau un simplu coș de picnic pe gazon. Mâncarea face parte din decor.",
        photo: "grazing",
      },
    ],
    includes: [
      { title: "Concept și paletă", text: "Alegem împreună tema, culorile și atmosfera evenimentului." },
      { title: "Aranjamente florale", text: "Flori naturale și uscate, în vaze, pe mese și pe arcade." },
      { title: "Veselă și textile", text: "Fețe de masă, farfurii, pahare, șervețele și inele asortate." },
      { title: "Lumânări și lumini", text: "Sfeșnice, felinare, lumânări înalte și lumini de seară." },
      { title: "Candy bar și grazing", text: "Mese cu dulciuri și gustări aranjate ca o instalație." },
      { title: "Papetărie", text: "Meniuri, cartonașe cu nume, panouri de bun venit și monograme." },
    ],
    gallery: ["tableGerbera", "tableBlackGold", "tablePeony", "tablePeonyLong", "tableCandelabra", "tableIvory", "tableIvory2", "tableLilac", "dessert", "grazing", "charcuterie", "snackBasket"],
    promise: "Fiecare eveniment primește design-ul lui. Niciodată o copie.",
    faq: [
      {
        q: "Pot alege eu culorile și florile?",
        a: "Da. Pornim de la ideile tale, iar noi propunem combinații care arată bine împreună și în poze.",
      },
      {
        q: "Designul e inclus la orice eveniment?",
        a: "Fiecare eveniment primește un decor gândit pentru el. Îți spunem pe WhatsApp ce variante sunt potrivite pentru ce plănuiești.",
      },
      {
        q: "Vă ocupați și de catering?",
        a: "Te ajutăm să alegi ce se potrivește evenimentului, de la grazing table și candy bar la gustări casual.",
      },
    ],
    whatsapp: "Bună! Aș vrea să discutăm despre designul și decorul pentru evenimentul meu la Chic Event.",
  },
];

/** The venue page uses the same template as the event pages. */
export const venue: Service = {
  slug: "locatia",
  name: "Locația",
  title: "O casă cu grădină",
  accent: "care se transformă",
  kicker: "Stradela Moara de Vânt 36A · Iași",
  intro:
    "Pe o străduță liniștită din Iași, o casă albă cu acoperiș de cărămidă ascunde o grădină privată: piscină încălzită, jacuzzi, umbrele cu dungi, hamace, foișor și o terasă cu lumini. Un loc care arată altfel la fiecare eveniment.",
  hero: "aerial",
  heroSmall: "chicLanterns",
  cover: "gardenDay",
  mood: "sage",
  tags: ["Grădină privată", "Piscină încălzită", "Jacuzzi", "Terasă", "Sufragerie"],
  story: [
    {
      label: "Grădina",
      title: "Verde, intim și închis",
      text: "Gazon îngrijit, gard viu înalt de jur împrejur și două umbrele mari cu dungi. Din stradă nu se vede nimic, iar din grădină nu se vede nimic din oraș. E primul lucru pe care îl remarcă invitații.",
      photo: "gardenDay",
    },
    {
      label: "Apa",
      title: "Piscina și jacuzziul pe deck",
      text: "Pe deck-ul de lemn stau una lângă alta piscina încălzită și jacuzziul. În jur, șezlonguri, sfere luminoase și puf-uri pe gazon. Ziua sunt locul de joacă, seara devin scena petrecerii.",
      photo: "jacuzziLounge",
    },
    {
      label: "Casa",
      title: "Terasa, sufrageria, lounge-ul",
      text: "Terasa acoperită are o masă lungă de lemn și felinare. Înăuntru, o sufragerie cu banchetă de catifea albastră și un lounge pentru pregătiri. Când plouă, petrecerea se mută în casă fără să piardă nimic.",
      photo: "diningRoom",
    },
  ],
  includes: [
    { title: "Grădină privată", text: "Închisă cu gard viu înalt, doar pentru evenimentul tău." },
    { title: "Piscină încălzită", text: "Pe deck de lemn, cu șezlonguri și umbrele." },
    { title: "Jacuzzi în aer liber", text: "Cu lumini, pentru serile care nu se mai termină." },
    { title: "Foișor și hamace", text: "Canapele, hamace și puf-uri pentru relaxare la umbră." },
    { title: "Terasă și sufragerie", text: "Mese lungi afară și în casă, pentru orice vreme." },
    { title: "Lumini de seară", text: "Lumini ambientale care schimbă complet atmosfera grădinii." },
  ],
  gallery: ["aerial", "gardenDay", "houseDusk", "poolFlowers", "chicLanterns", "diningRoom", "lounge", "jacuzziLounge", "teddySign", "nightNeon"],
  promise: "O singură locație. Nenumărate povești.",
  faq: [
    {
      q: "Unde se află Chic Event?",
      a: "Pe Stradela Moara de Vânt 36A, în Iași. Îți trimitem locația exactă pe WhatsApp când confirmi rezervarea.",
    },
    {
      q: "Putem vizita locația înainte?",
      a: "Da. Scrie-ne pe WhatsApp și stabilim o vizită, ca să vezi grădina și să discutăm despre eveniment.",
    },
    {
      q: "Avem acces și în casă?",
      a: "Da. Terasa acoperită, sufrageria și lounge-ul pot face parte din eveniment, în funcție de ce plănuiești.",
    },
  ],
  whatsapp: "Bună! Aș vrea să vizitez locația Chic Event. Când pot trece?",
};

export const allPages = [...services, venue];

export function findPage(slug: string) {
  return allPages.find((s) => s.slug === slug);
}
