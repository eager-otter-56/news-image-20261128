# The World in One Day — Saturday 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/eager-otter-56/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard)
[![reward](https://make.fun/badge/news-image-20261128/eager-otter-56/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

One page that sums up a whole day of world news: Saturday 28 November 2026,
drawn as an illustrated broadsheet in a single 1024×1024 image.

A navy top bar and a big serif date headline sit over a "Saturday in UTC"
timeline strip. The hero story — Taiwan's local elections, with the final
count shown as seat blocks and Taipei vote-share bars — shares the top row
with a "Where it happened" world map whose numbered pins match the picture
numbers. Below are twelve more illustrated stories, each with a drawn scene,
a status chip (OFFICIAL / CONFIRMED / REPORTED / CLAIM), the key figures in
red and a source line with an approximate UTC time. A three-column "Also on
Saturday" list brings the total to 39 stories across 12 regions, and a
DATE CHECK box states plainly which tempting stories were left out because
they belong to Friday 27 or Sunday 29 November.

## Top stories

1. **Taiwan** — final local-election count: KMT keeps Taipei and 11 posts,
   the DPP doubles to 10 executives, one independent; the nuclear-free
   referendum passes 7,434,677–4,557,768, and Yunlin is decided by 173 votes.
2. **Kunar, Afghanistan** — an explosives-store blast beside a school in
   Asadabad kills 10 and hurts about 110.
3. **Ukraine war** — Russia claims a record 1,246 Ukrainian drones downed
   overnight, labelled CLAIM because it is one side's unverified account.
4. **Victoria, Australia** — the Coalition ends 12 years of Labor rule;
   **Crete** sees about 1,000 migrant landings in a day; a **M5.0 quake**
   shakes Los Angeles; **Palmeiras** win the Libertadores final 1–0.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node standard library only, no network) checks that the shipped
`entry.png` is a real PNG within the 1 MiB limit, copies it into
`$MAKEFUN_OUTPUT_DIR/entry.png` (falling back to `./out` when the variable
is unset) and chmods it 0644. Two runs write byte-identical output. The
page itself lives in `poster.html` — a self-contained file of inline CSS
and hand-drawn inline SVG scenes — rendered once to `entry.png` at
1024×1024.

## Sources

Every story happened, or was first reported, on Saturday 28 November 2026
and is credited in the image to its wire or official source (Reuters, AP,
AFP, Al Jazeera, ABC, the Guardian, USGS, CNA/Focus Taiwan, Times of
Israel, FIFA and others). Contested figures carry the CLAIM or REPORTED
chip; the footer explains each chip.
