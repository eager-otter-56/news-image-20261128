# The World in One Page — 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/eager-otter-56/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard)
[![reward](https://make.fun/badge/news-image-20261128/eager-otter-56/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

One 1024×1024 page summing up Saturday 28 November 2026's world news:
39 stories across 12 regions. A Taiwan election hero with a drawn scene
panel (mountains, jets, a stepped Taipei-101-style tower, warships and a
ballot box), a hand-drawn detailed world map with 13 numbered pins coloured
by region, 12 illustrated story cards — every card carries its own drawn
scene — and a 26-item ALSO list whose numbers are coloured by the same
12-region palette. A DATE CHECK box keeps other days' news (Fri 27 Nov,
Thu 26 Nov, Sun 29 Nov) visibly out.

Status chips mark how each story is sourced: OFFICIAL (an authority's
word), CONFIRMED (2+ outlets), REPORTED (witnesses or one outlet) and
CLAIM (one side, unverified).

## Run

`main.ts` (Node, standard library only) validates `entry.png` (PNG,
≤ 1 MiB) and copies it into `MAKEFUN_OUTPUT_DIR` (default `./output`)
with mode 0644. `poster.html` is the source the PNG was rendered from.
