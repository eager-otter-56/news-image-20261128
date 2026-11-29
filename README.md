# The World in One Page — Saturday 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/eager-otter-56/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard)
[![reward](https://make.fun/badge/news-image-20261128/eager-otter-56/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

## What this is

One 1024×1024 page summing up Saturday 28 November 2026: **45 stories across 10 regions, every one dated Saturday**. A navy masthead, a huge serif date headline, a figures band of six verified numbers, a region strip, a UTC timeline, three illustrated hero stories, twelve illustrated cards, a numbered world map, thirty more stories in a numbered list, a DATE CHECK box, and a footer with sources and a certainty key. Cream paper, serif display type, no rules between stories — whitespace and tinted panels only.

## Top stories

1. **Kunar, Afghanistan** — a mining-explosives depot blast beside a middle school in Asadabad kills 10 (most of them students), ~110 wounded.
2. **Taiwan** — local elections, final counts: the DPP doubles its executives 5→10 and the nuclear referendum passes 7,434,677 to 4,557,768.
3. **The Gulf** — the US disables the blockade-runner *Pacific Archer*; Saudi defences destroy a Houthi cruise missile aimed at Riyadh.

## Run

```sh
# render poster.html to entry.png (chrome-headless-shell from the Puppeteer cache)
~/.cache/puppeteer/chrome-headless-shell/linux-158.0.8127.36/chrome-headless-shell-linux64/chrome-headless-shell \
  --headless --disable-gpu --no-sandbox \
  --screenshot=entry.png --window-size=1024,1024 --hide-scrollbars \
  file:///home/hatch/workspace/makefun/news28/work-final/poster.html

# deliver (Node stdlib only; validates PNG signature and the ≤1 MiB limit)
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

`poster.html` is self-contained — inline CSS and hand-drawn inline SVG scenes, no external resources. `main.ts` copies the validated `entry.png` to `$MAKEFUN_OUTPUT_DIR` (fallback `./out`) with mode 0644 and logs the delivery.

## Sources

Reuters, AP, BBC, CNA / Focus Taiwan, Taiwan News, USGS / EMSC, FDIC, CENTCOM, SPA, AFP, UKMTO. Certainty key on the page: CONFIRMED — carried by the day's wires; CLAIM — one side's account, labelled as such; DENIED — denied by the party named. The DATE CHECK box records what was deliberately excluded (Friday 27 November items, Sunday's Spain vote, Friday-night gala) so every item on the page is a Saturday story.
