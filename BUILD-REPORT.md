# BUILD REPORT — news-image-20261128, v4

Built fresh in a single session in `~/workspace/makefun/news28/work-v4/`.
All code and copy authored in this session with write/edit tools; story
facts are the coordinator-verified set for Saturday 28 November 2026
(STATUS.md + the v4 brief). Nothing was copied from earlier work dirs
(the kit LICENSE is copied, as permitted).

## Deliverable

- `entry.png` — **1024×1024**, **356,501 bytes** (limit 1 MiB),
  sha256 `676966824be7c0d816b3bcadc3ac642ea963f26fbfd45bcbed67f76e89d2b51c`
- Rendered from `poster.html` with the Puppeteer-cache
  chrome-headless-shell (linux-158.0.8127.36), `--window-size=1024,1024
  --force-device-scale-factor=1 --hide-scrollbars`.

## Content

- **39 stories, 12 regions, 13 drawn scenes** (all inline SVG, no photos,
  no external assets).
- Hero (1): Taiwan local elections, FINAL counts — KMT 11 executives
  incl. Taipei, DPP doubles to 10, independent 1; seat-block chart of all
  22 cities/counties; Taipei bars Chiang (KMT) 53.7% vs Shen (DPP) 45.7%;
  Yunlin by 173 votes; nuclear-free referendum 7,434,677–4,557,768;
  PLA 33 jets + 8 warships in the caption bar.
- Cards (2–13): Kunar school blast CONFIRMED · Russia 1,246 drones CLAIM ·
  Victoria Coalition ends Labor CONFIRMED · Crete ~1,000 migrants
  CONFIRMED · Myanmar wedding strike REPORTED · Netanyahu–Eisenkot
  CONFIRMED · M5.0 Los Angeles CONFIRMED · Macy's 100th parade CONFIRMED ·
  Falklands sea court OFFICIAL · Palmeiras Libertadores OFFICIAL ·
  Mlambo-Ngcuka state funeral OFFICIAL · Tiangong crew handover OFFICIAL.
- ALSO (14–39): 26 one-line stories with sources, 3 columns.
- DATE CHECK: 10 other-day items excluded with their real dates
  (Uganda Ebola trial, Black Friday, US bank failure, Nizhyn strike,
  Kenya cult verdict, German budget, MSF Gaza — all Fri 27; Pacific
  Archer Thu 26; COP31 collapse and Spain votes Sun 29).
- Map: deep-navy world map with fuller continent shapes and numbered
  pins 1–13 + legend.

## v4 design changes (vs v3), per the measured-gap analysis

1. Every card scene is a multi-element drawn scene (burst + school +
   mountains; drones + skyline + searchlights; boat + helicopter + sea;
   tent + jet + burst; dome + podiums + flags; skyline + seismograph;
   balloon + skyline + crowd; rig + sea + gulls; pitch + goal + trophy;
   flag-stripe funeral; station + Earth) in saturated colours.
2. Hero art is a wide scene across the full hero width (mountain ranges,
   three jets, sea with two warships, skyline silhouette, ballot box) —
   no thin-tower Taipei 101.
3. Heavier ink: 34px hero badge, bold black region tags on every card,
   dark scene grounds throughout.
4. Fuller world map (continent shapes, graticule, orbit ring for pin 13).

## Pixel self-check (formula as specified in the brief)

Measured on the final `entry.png` with PIL:

- **Colourful pixels at 300px downscale** (max channel > 40 and
  (max−min)/max > 0.35): **21.74%** — target ≥ 7.0% ✓
  (the #1 entry measured 7.3% and v3 5.5% by the same formula)
- **Dark pixels at full size** (max channel < 90): **17.04%** —
  target ≥ 8.0% ✓ (#1: 10.5%, v3: 5.7%)

## Determinism

`main.ts` (Node stdlib only, no network) was run twice into separate
output dirs. Both outputs are byte-identical to the committed
`entry.png`:

- run 1 sha256 `676966824be7c0d816b3bcadc3ac642ea963f26fbfd45bcbed67f76e89d2b51c`
- run 2 sha256 `676966824be7c0d816b3bcadc3ac642ea963f26fbfd45bcbed67f76e89d2b51c`
- output mode 0644 in both runs; PNG-signature and ≤1 MiB checks pass.

## Visual verification

Full-size and 300px downscale both viewed. All 39 stories, map pins
1–13, the DATE CHECK box and the footer chip legend are inside the
frame; at 300px every card scene still reads as a distinct coloured
picture. Three overflow iterations were fixed during the build (hero
restructured into text + data columns; card copy trimmed; type tightened)
— the final render has no clipped content.

## Honest notes

- Card scenes ended at 48px of a ~160px card (~30% of card height)
  rather than the full ~40% first attempted: with 39 stories, a 26-item
  ALSO list, DATE CHECK and footer in a fixed 1024px frame, 40% scenes
  overflowed the page. The saturation/contrast targets from the analysis
  are nonetheless exceeded by ~3× (colour) and ~2× (dark) — see the
  pixel self-check above.
- Pin 7 (Jerusalem) sits close to pin 5 (Crete) on the map; both remain
  individually legible at full size.
- Not done here (coordinator's steps): bundling, kit check, publishing,
  submission.
