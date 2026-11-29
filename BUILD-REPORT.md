# BUILD REPORT — news-image-20261128 v7 ("all-in": v5 wins + v6 wins)

BUILD ONLY — not bundled, not published, not submitted.

## Deliverable
- entry.png: 1024×1024, **369,560 B** (≤ 1 MiB ✓)
- sha256: **80fcf19fc836238ee258d2c52a886756e01cccb2caf1b189ac07099bc2d562eb**
- Double-run: two independent headless-shell renders byte-identical;
  two `main.ts` runs (MAKEFUN_OUTPUT_DIR=/tmp/out1, /tmp/out2) also
  byte-identical to entry.png, output mode 644. ✓

## Content
- **39 stories / 12 regions** — hero (1, Taiwan FINAL: KMT 11 incl. Taipei,
  DPP doubles to 10, ind. 1, referendum 7,434,677–4,557,768, Yunlin by
  173 votes, PLA 33 jets + 8 warships) + cards 2–13 (Kunar CONFIRMED,
  Russia 1,246 drones CLAIM, Victoria, Crete, Myanmar REPORTED,
  Netanyahu–Eisenkot, LA M5.0, Macy's 100th, Falklands OFFICIAL,
  Palmeiras OFFICIAL, Mlambo-Ngcuka funeral OFFICIAL, Tiangong OFFICIAL)
  + ALSO 14–39 (26 items) + DATE CHECK (10 exclusions: Uganda Ebola
  trial, Black Friday, US bank failure, Nizhyn strike, Kenya cult
  verdict, German budget, MSF Gaza — Fri 27; Pacific Archer — Thu 26;
  COP31 collapse, Spain votes — Sun 29).
- Region strip counts sum to 39: UR 3 · Europe 6 · Mid East 4 · Africa 5 ·
  S Asia 3 · E Asia 3 · SE Asia 2 · Oceania 2 · N America 6 · Latin Am 3 ·
  S Atlantic 1 · Space/World 1.

## Space priorities (hard rules — all kept)
- Card scenes: **40 px scene / 131 px card = 30.5%** on every one of the
  12 cards (≥28% required), saturated multi-element scenes.
- ALSO: **13 px / line-height 1.36**, bold lead words — unchanged size.
- Hero: left tall art panel (mountains, 3 jets, stepped Taipei-101-style
  tower, warships, ballot box with checkmark, caption strip at bottom).
- Detailed map: hand-authored multi-point polygons (Africa + Madagascar,
  South America bulge/taper, India triangle, SE-Asia peninsula,
  Indonesia/New Guinea, Australia + Cape York, North America with
  Great-Lakes notch, Greenland, Japan, NZ), 13 pins.
- Space was funded, in the brief's order, by: folding the region strip
  into the top bar, shortening the map panel/legend, trimming four card
  bodies to 2 lines, and tightening headline/paddings — never by
  shrinking scenes or the ALSO. First cut overflowed at 1,141 px true
  height; final layout's content ends at y≈1023 of 1024 (tight, verified
  in-frame: DATE CHECK + footer fully visible).

## Pixel metrics (measured with PIL)
- Colourful @300px (max>40, (max−min)/max>0.35): **23.26%** (target ≥18 ✓)
- Dark @full (max<90): **16.92%** (target ≥13 ✓)

## 300px verdicts
- ALSO: reads as lines with legible bold starts and coloured numbers. ✓
- Map: continents recognisable at a glance (Americas, Africa, Eurasia,
  Australia), pins visible as coloured dots. ✓
- Card scenes: read as pictures (night-drone sky, stadium, parade
  balloon, station over Earth), not thin strips. ✓

## Region palette (one colour per region, used for ALSO numbers,
## map pin fills with white numerals, legend numbers, top strip)
- Ukraine & Russia #C1272D · Europe #1D5FA8 · Middle East #8E24AA ·
  Africa #D97000 · South Asia #1E8449 · East Asia #D81B60 ·
  SE Asia #00897B · Oceania #9A7B0A · North America #283593 ·
  Latin America #6D4C41 · S. Atlantic #546E7A · Space/World #333333
  (legend numbers use lightened tints of the same hues for contrast on navy)

## Caveats
- Vertical fit is tight (~1 px spare): any future text addition needs a
  compensating trim elsewhere.
- The map SVG is letterboxed inside its panel (drawn ≈260 px wide,
  centred, navy-on-navy so invisible); pins sit at sensible positions.
- Pin 13 (orbit/Tiangong) sits over the North Pacific as a symbolic
  position. Kazakhstan (25) uses the South Asia colour — the palette has
  no Central Asia, same choice as v6.
- Hero tower is a dark stepped silhouette; at thumbnail size it reads
  slimmer than ideal, though the ballot box and checkmark anchor it.
- Kit check / bundle / publish / submit: NOT done (build-only brief).
