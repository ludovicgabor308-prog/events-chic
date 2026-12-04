# Event venue images — organised library

Images pulled from the Facebook CDN links you sent, cleaned up for a live event-salon website (pool, jacuzzi, private parties, celebrations, table designs).

All files are JPEG, quality ~90, original pixel dimensions kept. `.avif` links already came back from Facebook as JPEGs (`stp=dst-jpg_tt6`) and were re-saved as `.jpg`.

## Counts

| | |
|---|---|
| Links pasted | 71 |
| Exact duplicate URLs removed | 15 |
| Unique URLs downloaded | 56 (all succeeded, 0 failed) |
| Exact file duplicates (MD5) | 0 |
| Near-duplicate scenes moved to `_alternates/` | 4 (same tablescape, different angle) |
| Main gallery images | 52 |
| Homepage copies in `_homepage/` | 10 (same file also stays in its category folder) |

Perceptual hashing did not find any near-identical frames. The four alternates were chosen by eye: they are the second angle of a tablescape already represented by a sharper or wider shot in the main set. Complementary shots of the *same event* but a *different subject* (for example the dinosaur balloon arch and the DJ booth) were both kept in the main set.

## Folder structure (suggested website pages)

Use one page (or gallery section) per folder below. Counts are **main-set** images only; alternates are listed separately and can be pulled in if a page needs a second angle.

### birthday/ — 7 images  (+1 alternate)

- **Hero / thumbnail:** `birthday-first-sun-cloud-balloons-01.jpg`
- Bright 1st-birthday arch as kids hero; use birthday-dinosaur-balloon-arch-01 for a second kids theme, and birthday-table-happy-36-andrei-autumn-01 for adult birthdays.

### table-decor/ — 6 images  (+2 alternate)

- **Hero / thumbnail:** `table-decor-red-gerbera-candles-01.jpg`
- Sharpest formal close-up. See design-variant list below for the other themes.

### wedding/ — 5 images

- **Hero / thumbnail:** `wedding-ceremony-white-arch-01.jpg`
- Only full-resolution ceremony shot. Skip the bouquet and B&W toast as heroes (they are 341–512 px).

### bachelorette-party/ — 4 images

- **Hero / thumbnail:** `bachelorette-pool-group-daisies-01.jpg`
- Only high-res group shot in this set; the cake-pop and sunglasses shots are too small for a hero.

### catering/ — 4 images

- **Hero / thumbnail:** `catering-grazing-table-tacos-01.jpg`
- Full spread as hero; dessert-table-pink or charcuterie as alternate thumbs.

### jacuzzi/ — 4 images

- **Hero / thumbnail:** `jacuzzi-woman-wine-01.jpg`
- Lifestyle hero; use jacuzzi-group-sunset-01 as a secondary/social thumb.

### private-party/ — 4 images

- **Hero / thumbnail:** `private-party-night-neon-01.jpg`
- Best “whole party” atmosphere; rose-wine-toast works as a close-up thumb.

### venue-exterior/ — 4 images

- **Hero / thumbnail:** `venue-exterior-aerial-01.jpg`
- Aerial as hero; garden-pool-day-01 as the ground-level thumb.

### venue-interior/ — 4 images

- **Hero / thumbnail:** `venue-interior-dining-room-01.jpg`
- Best interior; lounge-tuxedo is too dark for a thumb without a retouch.

### christening/ — 3 images

- **Hero / thumbnail:** `christening-table-pink-teddies-01.jpg`
- Girl-botez table as hero; blue-hydrangea as the boy-theme thumb.

### gender-reveal/ — 2 images  (+1 alternate)

- **Hero / thumbnail:** `gender-reveal-couple-sign-01.jpg`
- Use the couple+sign as hero; the pink-and-blue table as the design thumb.

### pool/ — 2 images

- **Hero / thumbnail:** `pool-kids-inflatables-01.jpg`
- Best clean pool action shot. Do not use the promo-graphic as a thumb.

### reading/ — 2 images

- **Hero / thumbnail:** `reading-garden-talk-champagne-wall-01.jpg`
- Shows the garden setup; the book-club close-up is the intimate thumb.

### photo-backdrop/ — 1 image

- **Hero / thumbnail:** `photo-backdrop-white-arch-balloons-01.jpg`
- Only image in this category; also illustrates the arch as a photo corner.

## Homepage picks

Copies of these 10 images also live in `_homepage/`, so they can render on the homepage **and** on their category page without hunting through folders.

- `bachelorette-party/bachelorette-pool-group-daisies-01.jpg` — Nine women in robes and swimwear toasting in the pool, with oversized daisy inflatables.
- `birthday/birthday-first-sun-cloud-balloons-01.jpg` — Pastel pink, yellow and blue balloon arch with sun and cloud foils and a large “1”, toddler seated in front on the lawn.
- `gender-reveal/gender-reveal-couple-sign-01.jpg` — Expecting couple in white beside a “What will baby be? Boy or Girl” easel, cake and the white rainbow arch.
- `jacuzzi/jacuzzi-group-sunset-01.jpg` — Guests seated all around the jacuzzi at dusk, with the two-storey house lit behind.
- `jacuzzi/jacuzzi-woman-wine-01.jpg` — Woman in a white swimsuit in the jacuzzi, eyes closed, holding a glass of rosé at golden hour.
- `private-party/private-party-night-neon-01.jpg` — Overhead view of an evening party: jacuzzi on the deck, pink and orange neon lighting, guests on the raised lounge terrace and beanbags on the lawn.
- `table-decor/table-decor-red-gerbera-candles-01.jpg` — Formal place-setting close-up: stacked plates, cream tapers, red gerberas in glass votives, dried grasses.
- `venue-exterior/venue-exterior-aerial-01.jpg` — Drone view of the whole backyard: jacuzzi and swim spa on the deck, two striped parasols, lawn and the house.
- `venue-exterior/venue-exterior-garden-pool-day-01.jpg` — Sharp daytime view of the garden: empty swim spa, sun loungers, white planters, hanging chair, covered lounge and the house behind.
- `wedding/wedding-ceremony-white-arch-01.jpg` — Bride and groom at the white concentric arch, guests looking on, white floral column to the side.

Suggested homepage order: aerial venue → garden/pool day → jacuzzi lifestyle → jacuzzi group at sunset → night neon party → bachelorette pool group → gender-reveal couple → wedding ceremony → first-birthday balloons → red-gerbera table close-up.

## Table and party design variants

These are the distinct tablescape / theme looks in the set. Event-specific tables live in their event folder; generic looks live in `table-decor/`.

| Design | Where | Notes |
|---|---|---|
| Pink + blue florals, blush cloth, pink tapers | `gender-reveal/gender-reveal-table-pink-blue-01.jpg` | Indoor dining room. Alternate angle in `_alternates/` shows the “Boy or Girl” card more clearly. |
| Ivory, fluted charger, gold ribbon, “welcome” cards, evening | `table-decor/table-decor-night-ivory-gold-01.jpg` | Alternate close-up with a blush carnation in `_alternates/`. |
| Blush peony, sage napkin, grey plate | `table-decor/table-decor-blush-sage-peony-01.jpg` | Alternate long-table view in `_alternates/`. |
| Champagne / gold candelabra, garden | `table-decor/table-decor-champagne-candelabra-01.jpg` | Formal outdoor. |
| Red gerbera, cream candles, stacked plates | `table-decor/table-decor-red-gerbera-candles-01.jpg` | Best formal close-up; homepage candidate. |
| Lilac blooms, tall white candles | `table-decor/table-decor-lilac-candles-01.jpg` | Simpler garden look; smaller file. |
| Black, white and gold, twisted black taper | `table-decor/table-decor-black-white-gold-01.jpg` | Modern monochrome. |
| Ivory rattan + A/A monogram | `wedding/wedding-table-monogram-aa-01.jpg` | Wedding place setting. |
| Mr & Mrs sign over a long white table | `wedding/wedding-mr-mrs-sign-table-01.jpg` | Wedding garden table. |
| Autumn / “Happy 36 Andrei”, pumpkin, dried florals | `birthday/birthday-table-happy-36-andrei-autumn-01.jpg` | Adult birthday. |
| Tropical palm runner, sage napkins, jungle menu (Cezar Ștefan) | `birthday/birthday-table-tropical-palm-01.jpg` | Kids birthday; place-setting alternate in `_alternates/`. Pairs with the dinosaur balloon arch. |
| 1st birthday sun-and-cloud pastel balloons | `birthday/birthday-first-sun-cloud-balloons-01.jpg` | Backdrop, not a table. |
| Dinosaur-jungle hex arch, sage/gold/white balloons | `birthday/birthday-dinosaur-balloon-arch-01.jpg` | Same party as the tropical table and DJ booth. |
| Blush florals + mini teddies (girl botez) | `christening/christening-table-pink-teddies-01.jpg` | Christening / botez. |
| Blue hydrangea + blue favor boxes (boy botez) | `christening/christening-table-blue-hydrangea-01.jpg` | Christening / botez. |
| Pink dessert table (macarons, berries, Beau Bakery) | `catering/catering-dessert-table-pink-01.jpg` | Can also appear on a birthday or bachelorette page. |
| Eucalyptus + charcuterie | `catering/catering-charcuterie-eucalyptus-01.jpg` | Shared with table styling. |
| Indoor dining room, white roses, blue velvet | `venue-interior/venue-interior-dining-room-01.jpg` | Room shot more than a theme. |

## Quality notes before you publish

- **Too small for a large website hero** (keep as thumbnails or stories only): `wedding-bridal-bouquet-01` (341×512), `wedding-couple-toast-bw-01` (512×341), `bachelorette-bride-to-be-cakepop-01` and `bachelorette-toast-heart-sunglasses-01` (590×786), `venue-interior-teddy-chic-sign-01` (560×747). Several table details are 768 px on the long side (`table-decor-night-ivory-gold-*`, `table-decor-lilac-candles-01`, `wedding-table-monogram-aa-01`, `christening-champagne-wall-01`, `catering-charcuterie-eucalyptus-01`) — fine in a grid, tight if cropped.
- **Promo overlay:** `pool-beanbag-promo-graphic-01` has “CHIC EVENTS” and “DOAR 900 LEI” baked in. Do not put it on the live site with that price unless it is still current; better to retouch the text or skip it.
- **Underexposed:** `venue-interior-lounge-tuxedo-01` is very dark. A brightness/contrast pass would help if you want that lounge mood on the site.
- **Personal names and faces:** several images include identifiable guests, a child’s face on canapé picks, and party names (“Cezar Ștefan”, “Andrei”, “Happy 36”). Confirm you have permission before publishing.
- Facebook CDN links expire; these local JPEGs are the ones to keep.

## Sending / use

Files are on the box at `/workspace/event-venue-images/` and zipped at `/workspace/event-venue-images.zip`. They have not been copied to your PC yet — share a folder path when you want them saved there.
