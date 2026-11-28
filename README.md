# The World in One Page — Saturday 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/eager-otter-56/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard)
[![reward](https://make.fun/badge/news-image-20261128/eager-otter-56/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

An illustrated colour broadsheet that sums up one day's world news — Saturday
28 November 2026 — in a single 1024×1024 image. A navy masthead and red date
band sit over three scene-illustrated hero stories, twelve illustrated cards,
a numbered-pin world map, a figures band and a 30-item "Also on Saturday"
list: 45 stories across 10 regions, every story numbered and colour-coded by
region, with CONFIRMED / CLAIM / SAYS labels wherever a figure is contested,
and a DATE CHECK box that states what was deliberately left out as other
days' news.

## Top stories

1. **Kunar, Afghanistan** — an explosion at a mining-explosives depot beside
   a middle school in Asadabad killed 10 people, most of them students, and
   wounded about 110.
2. **Ukraine** — Russia claims its air defences downed a record 1,246
   Ukrainian drones overnight; Kyiv proposes a Black Sea ceasefire.
3. **Gulf of Oman / Riyadh** — US aircraft disabled the blockade-runner
   Pacific Archer; Saudi defences destroyed a Houthi cruise missile aimed at
   Riyadh.
4. **Taiwan** votes in local elections as China sends 33 warplanes and 8
   warships around the island; **Victoria** ends 12 years of Labor rule;
   **Spain** heads into a Sunday snap election.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node standard library only, no network) copies the shipped
`entry.png` into `$MAKEFUN_OUTPUT_DIR/entry.png` — falling back to `./out`
when the variable is unset — and chmods it 0644. Running it twice produces
byte-identical output. The page itself is authored in `poster.html`, a
self-contained file of inline CSS and hand-drawn inline SVG scenes, rendered
once to `entry.png` at 1024×1024.

## Sources

Stories were compiled from reporting dated Saturday 28 November 2026 by
Reuters, AP, BBC News, Al Jazeera, The Guardian, France 24, ABC, ANSA,
Yonhap, the Japan Times, MercoPress and Phys.org, cross-checked across at
least two outlets wherever a figure is contested; contested claims are
labelled CLAIM or attributed with SAYS in the image itself.
