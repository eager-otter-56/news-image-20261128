# BUILD REPORT — news-image-20261128, v3

Built fresh in a single session in `~/workspace/makefun/news28/work-v3/`.
All code and wording authored in this session with write/edit tools; only
facts were taken from the verified story base in `../STATUS.md`, and the
LICENSE was copied from the competition kit (authorship-exempt). Nothing
was submitted; bundling, publishing and submission are the coordinator's
job.

## What was built

- `poster.html` (28,609 B) — the whole page: inline CSS plus hand-drawn
  inline SVG scenes for the hero and all 12 cards (13 drawn scenes).
- `entry.png` — rendered from poster.html with the Puppeteer-cache
  chrome-headless-shell (linux-158.0.8127.36) at `--window-size=1024,1024
  --force-device-scale-factor=1 --hide-scrollbars`.
  - Size: **1024×1024**, **369,464 bytes** (under the 1 MiB cap)
  - sha256: **dcfc3a45a1e17e22c84c1fefbeb4e32cd785b4b6802c041c726bb71e9c9369c0**
- `main.ts` — Node stdlib only, no network. Validates the shipped PNG
  (PNG signature + ≤1 MiB), copies it to `$MAKEFUN_OUTPUT_DIR/entry.png`
  (fallback `./out`), chmod 0644.
- `README.md` — carries the 3 live make.fun badge lines for
  news-image-20261128 exactly as specified.
- `LICENSE` — kit copy. `.makefun/owner.json` — wallet
  5rXEksLRi3R5y87EgzDvYjzuxh5ShKUC7FUjzZihm2Z8.

## Content

- **39 stories, 12 regions** (East Asia, South Asia, Europe, Oceania,
  SE Asia, Middle East, North America, S. Atlantic, Latin America,
  Africa, Space, plus the worldwide ALSO mix).
- Hero (1): Taiwan local elections, FINAL count — seat blocks for the 22
  cities/counties (KMT 11, Indep. 1, DPP 10), Taipei bars Chiang (KMT)
  53.7% vs Shen 45.7%, Yunlin's 173-vote margin, nuclear-free referendum
  7,434,677–4,557,768, PLA 33 jets + 8 warships note.
- Cards 2–13: Kunar school blast (CONFIRMED) · Russia 1,246 drones
  (CLAIM) · Victoria Coalition ends 12 years of Labor (CONFIRMED) ·
  Crete ~1,000 migrant landings (CONFIRMED) · Myanmar wedding airstrike
  (REPORTED) · Netanyahu–Eisenkot rotation offer (CONFIRMED) · M5.0 Los
  Angeles quake (CONFIRMED) · Macy's 100th parade (CONFIRMED) ·
  Falklands Sea Lion ruling (OFFICIAL) · Palmeiras win Libertadores
  (OFFICIAL) · Mlambo-Ngcuka state funeral (OFFICIAL) · Tiangong crew
  handover (OFFICIAL).
- ALSO 14–39 (26 items, each with source): Kamchatka M6.7, Tirana
  clashes, Holodomor day, Bryansk, Saudi/Houthi, West Bank, Paris vote
  push, Saly beach soccer, measles (WHO + Virginia), Wyoming snow,
  Kazakhstan cyclone, El Niño floods, Honduras bus crash, DR Congo,
  Algiers elections, Nigeria voting machines, Sarawak nominations,
  Small Business Saturday, Braves/Mahle, Qatar GP pole, Malinin NHK
  Trophy, All Blacks 26–8 England, Davis Cup Bologna, Christchurch
  cricket, France marches 44,500.
- DATE CHECK excludes, with real dates: Uganda Ebola trial, Black
  Friday, US bank failure, Nizhyn strike, Kenya cult verdict, German
  budget, MSF Gaza (all Fri 27) · Pacific Archer (Thu 26) · COP31
  collapse and Spain votes (Sun 29).

## Layout mapping to the reference (current #1 entry design)

Navy top bar ("THE WORLD IN ONE DAY" / dated-everything note) → centred
counts kicker → huge serif date headline → red italic dek → "SATURDAY IN
UTC" strip with 6 timed entries → hero row (wide Taiwan card left with
scene, black circle badge 1, red LOCAL VOTE tag, seat-block + vote-bar
data visuals, CONFIRMED chip; "WHERE IT HAPPENED" map panel right with
pins 1–13 and numbered legend) → 12-card grid, 3 rows of 4, each with
black circle badge, status chip, black region tag, drawn scene, red key
figures, ≈UTC source line → ALSO three-column numbered list → DATE CHECK
box → footer chip legend (OFFICIAL / CONFIRMED / REPORTED / CLAIM) with
the "≈ approx. time · no market moves on a Saturday · all art drawn"
note. Cream paper background, serif display type, red/navy/green
palette, no borders between stories.

## Verification

- entry.png is exactly 1024×1024 and 369,464 B ≤ 1 MiB.
- Double-run: `MAKEFUN_OUTPUT_DIR=/tmp/run1 node main.ts` and
  `=/tmp/run2` both wrote sha256 dcfc3a45… (identical to the shipped
  entry.png); output file mode is 644.
- Viewed the full entry.png: all 39 stories, map pins 1–13 + legend,
  DATE CHECK (both lines) and the footer legend are inside the frame;
  nothing clipped. A 300px downscale was also viewed — masthead, date,
  hero, map, card grid, ALSO block, DATE CHECK and footer all remain
  legible as structure.
- Two layout faults found during verification were fixed and re-rendered:
  the 22 seat blocks initially overflowed the hero text column into the
  map panel (block size reduced), and the page height initially pushed
  the ALSO list / DATE CHECK / footer past the bottom edge (type and
  scene sizes tightened until everything fit).

## Not verified / notes

- Kit checker and submission were intentionally NOT run (coordinator's
  step).
- The hero's Taipei 101 tower reads slightly rocket-like at small sizes;
  cosmetic only.
