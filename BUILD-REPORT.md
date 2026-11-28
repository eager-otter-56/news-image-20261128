# Build Report — The World in One Page, Saturday 28 November 2026

Entry for make.fun competition `news-image-20261128`, built fresh in this
directory. Everything was authored in this session; the only copied file is
the kit `LICENSE` (exempt starter file).

## Files

| File | Bytes | Role |
| --- | ---: | --- |
| `poster.html` | 33,618 | The broadsheet itself: self-contained page, inline CSS + hand-drawn inline SVG scenes, no external resources |
| `entry.png` | 464,612 | Rendered page, 1024×1024 PNG — the image the judge sees |
| `main.ts` | 1,904 | Node stdlib-only entry program: validates and copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` (fallback `./out`), chmod 0644 |
| `README.md` | 2,556 | Title, the 3 live make.fun badge lines, description, top stories, run instructions, sources |
| `BUILD-REPORT.md` | this file | Story list, rendering and verification record |
| `LICENSE` | 1,104 | Kit license, copied unchanged |
| `.makefun/owner.json` | 57 | `{"wallet":"5rXEksLRi3R5y87EgzDvYjzuxh5ShKUC7FUjzZihm2Z8"}` |

## Design

Illustrated colour broadsheet. Navy masthead ("THE WORLD IN ONE PAGE"), red
date band ("SATURDAY 28 NOVEMBER 2026"), one-line standfirst, a 10-chip
region strip, three scene-illustrated heroes, a dark figures band, twelve
illustrated cards, a navy world-map panel with numbered pins 1–15, the
"ALSO ON SATURDAY" list (stories 16–45), a red-outlined DATE CHECK box and a
source footer. No borders or rules between stories — separation is by
whitespace and tinted panels only (the DATE CHECK box is the single outlined
element). Every story's number is coloured by its region everywhere it
appears: heroes, cards, map pins and the ALSO list.

Region colours: North America gold `#b8860b` · Latin America teal `#0e7a6d` ·
Europe blue `#2456a6` · Middle East red `#b02a21` · Africa green `#2e7d32` ·
South Asia orange `#d2691e` · East Asia plum `#7b3f8c` · South-East Asia
turquoise `#15919b` · Oceania purple `#5b4fa6` · Global grey `#5a6570`.

## The 45 stories

Heroes:

1. **South Asia** — Kunar, Afghanistan: mining-explosives depot blast beside
   a middle school in Asadabad kills 10 (most of them students), ~110
   wounded; officials blame depot carelessness. CONFIRMED — BBC / AP / Reuters
2. **Europe** — Ukraine: Russia claims a record 1,246 Ukrainian drones
   downed overnight, 400+ bound for Moscow (unverified); nine civilians
   killed; Kyiv proposes a Black Sea ceasefire, Moscow silent. CLAIM —
   Reuters / RFE/RL
3. **Middle East** — Gulf of Oman / Riyadh: US aircraft disable the
   Palau-flagged Pacific Archer, an Iran-blockade runner; Saudi defences
   destroy a Houthi cruise missile aimed at Riyadh. CONFIRMED —
   CENTCOM / SPA / AFP

Cards:

4. **East Asia** — Taiwan local elections: KMT holds Taipei and New Taipei,
   DPP nearly doubles its seats; China sends 33 warplanes and 8 warships;
   nuclear-free referendum weighed — Guardian / AP
5. **Oceania** — Victoria: conservatives' landslide ends 12 years of Labor;
   Carroll concedes and loses his seat; Jess Wilson first popularly elected
   woman premier — ABC / The Guardian
6. **Europe** — Spain votes tomorrow (flagged Sunday preview): PP ahead of
   Sánchez's Socialists, Vox third, PP+Vox may clear 176 seats —
   Reuters / El País
7. **Middle East** — Gaza: Friday-night Israeli strike kills two MSF
   security guards outside a Gaza City clinic; MSF toll reaches 17; MSF SAYS
   outrage, ISRAEL SAYS the men were Hamas operatives — MSF / BBC
8. **South-East Asia** — Myanmar: airstrike on a wedding venue kills ~20
   (witnesses, rights group); opposition says a separate school strike
   killed ≥30. CLAIM — Al Jazeera / Reuters
9. **Latin America** — Falklands: Law of the Sea tribunal votes 18–3 it
   lacks jurisdiction to halt the Sea Lion oil project; Milei: "not the last
   word" — BBC / MercoPress
10. **North America** — Cloud One: hackers breach the US Air Force's
    flagship cloud platform during upgrade work; Pentagon denies compromise.
    REPORTED / DENIED — Reuters / NBC
11. **Africa** — Uganda begins Africa's first mRNA Ebola vaccine trial
    (Bundibugyo strain, with Moderna) after Congo's deadliest outbreak —
    Africanews / Al Jazeera
12. **Africa** — Kenya: Mombasa court convicts Paul Mackenzie of
    manslaughter over 123 more Shakahola deaths; already serving 200 years
    for 191 murders — Reuters / BBC
13. **Latin America** — Peru: air force helicopter crashes on a VRAEM rescue
    mission, eight killed, pilot Enzo Espinoza Roque sole survivor —
    AFP / Reuters
14. **Europe** — France: 44,500 march nationwide (12,500 in Paris) over
    violence against women, living costs and student rights; turnout sharply
    down, largely peaceful — Reuters
15. **Europe** — Tirana: Independence Day protesters demanding PM Edi Rama's
    resignation throw stones and petrol bombs; police reply with tear gas
    and water cannon — Al Jazeera / CBC

Also on Saturday:

16. **Europe** — Zelenskyy to the BBC: Trump calling Putin a "friend" is
    strange; urges Washington to press Moscow harder — BBC
17. **Middle East** — Netanyahu offers Eisenkot first turn in a rotating
    premiership, two years each; no acceptance yet — France 24
18. **Middle East** — Italy and Kuwait say an Iranian-made drone killed two
    Italians in Kuwait on Thursday; UN chief condemns — ANSA / UN
19. **Middle East** — Armed group boards a cargo ship 64 nautical miles SW
    of Balhaf, Yemen — UKMTO via Reuters
20. **Europe** — EU leaders fail to agree the 2028–34 budget; December
    reprise, Ukraine loan costs unresolved — CNBC / Euronews
21. **Europe** — UK energy bills to rise 26% in January on Iran-war gas
    prices — BBC
22. **Europe** — EU delays plug-in hybrid emissions rating update until
    2030 — European Commission via Reuters
23. **Europe** — S&P keeps France at A+, cuts outlook to negative —
    France 24
24. **Europe** — UK net migration falls to 77,000, down 60% in a year,
    lowest in ~30 years — Le Figaro / ONS reporting
25. **North America** — Wall Street rebounds: S&P 500 +1.6%, Nasdaq +2.31%
    as AI worries ease — CNBC / UPI
26. **North America** — Trump calls revised GDP figures "fake", demands a
    probe after Q3 growth is revised up to 4.3% from 3.4% — Reuters / AP
27. **North America** — Canada's top court largely upholds Quebec's
    religious-symbols ban for public workers — BBC / The Guardian
28. **North America** — Mexico files a formal complaint over DEA cartel tip
    lines, calling them foreign interference — Euronews / PBS
29. **Latin America** — Lula names ex-Bradesco chief Luiz Carlos Trabuco
    finance minister; the real falls 1.65% — La Nación
30. **Latin America** — Venezuela moves to repeal the law barring opposition
    figures from office; González says he will return — Al Jazeera
31. **Latin America** — El Niño floods kill 34 in Ecuador (47,000 affected);
    2,000 families hit in Piura, Peru — Al Jazeera
32. **Africa** — FAO/WFP warn hunger will deepen in 16 countries over six
    months; Sudan and Yemen among the hotspots — UN agencies
33. **Africa** — Uganda to withdraw its troops from Lubero, eastern DR
    Congo — France 24
34. **Africa** — Guinea-Bissau junta extends the transition two years;
    elections set for 26 November 2028 — Jeune Afrique
35. **South Asia** — India revives its parliament-seats and women's-quota
    bill; INDIA bloc vows to fight it — BBC / The Hindu
36. **South Asia** — Study: millions of South Asian wives have no legal
    protection against marital rape — BBC
37. **East Asia** — North Korean launderers move the $6.3bn Binance crypto
    haul through little-known services, researchers say — Japan Times
38. **East Asia** — Seoul watches for a possible Kim Jong Un visit to China;
    Pyongyang and Moscow expand joint projects — Yonhap
39. **East Asia** — Japan's births rise for the first time in 11 years —
    Japan Times
40. **East Asia** — Denisovan remains and an unknown archaic human lineage
    reported in southern China — Phys.org
41. **South-East Asia** — Thailand urges Myanmar to act on mining pollution:
    arsenic at nearly 30× the limit in 14 Mae Sai villages — The Hindu
42. **Oceania** — Storms flood Australia's east coast, Queensland to
    Tasmania — The Guardian
43. **Global** — Saturday's market close: Brent $90.84 (−4.0%), gold $3,668
    (+3.75%), Nikkei 225 at 58,711 (+2.11%) — market data roundup
44. **Global** — Event Horizon Telescope images a black hole's jet in
    extreme detail — Phys.org
45. **Sport (Global)** — Wales beat Japan 40–10 at Twickenham (six tries,
    two by Josh Adams); Ilia Malinin breaks the short-program world record
    with 114.81 in Tokyo — Reuters / Japan Times

Date discipline: every story happened or was first reported on Saturday
28 November 2026 in some time zone. The DATE CHECK box in the image states
the exclusions (New Zealand's final election count and Germany's €556bn
budget — both Friday 27 November) and flags Spain's Sunday vote as a preview
only. Contested figures carry CONFIRMED / CLAIM / SAYS / REPORTED–DENIED
labels.

## Rendering

`poster.html` was rendered to `entry.png` with headless Chromium
(chrome-headless-shell, `--window-size=1024,1024 --force-device-scale-factor=1
--hide-scrollbars --screenshot`). The system Chromium at
`/opt/meta-chromium/chrome` refuses direct CLI launches in this environment
("Hatch WebGL domain policy is required"), so the Puppeteer-cache
headless shell was used; the output is a plain screenshot either way.
Natural page height was measured at 1,014px before the final render, so the
whole page fits the 1024px frame with nothing clipped.

## Verification

- `entry.png`: 1024×1024, RGB PNG, **464,612 bytes** (≤ 1,048,576 limit),
  sha256 `58a56cd63d32fc00b431be77dcd942370bcb713c914b0dcdc86acbec8dcea638`.
- `main.ts` run twice with two different `MAKEFUN_OUTPUT_DIR` values (and
  once with the fallback `./out`): all outputs byte-identical to the shipped
  `entry.png` (same sha256), mode 0644.
- Visual check by the builder: the full-size image and a 300px-wide
  downscale were both viewed. At full size all 45 stories, the map with its
  15 pins, the DATE CHECK box and the footer are present, with no overflow,
  overlap or cut-off text (an early render overflowed the frame by ~220px;
  type sizes, illustration heights and wording were tightened until the page
  measured 1,014px). At 300px the masthead, date band, hero headlines,
  figures band and section structure remain clearly legible.
