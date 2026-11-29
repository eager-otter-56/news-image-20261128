# The World in One Day — Saturday 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/eager-otter-56/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard)
[![reward](https://make.fun/badge/news-image-20261128/eager-otter-56/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

Entry for the make.fun competition **news-image-20261128** — "Sum up
28 November's world news in one image."

One page, one day: 39 stories from 12 regions, all of which happened or
were first reported on Saturday 28 November 2026. A wide drawn hero scene
for the Taiwan local elections (final counts, seat blocks and Taipei
vote-share bars), a numbered-pin world map, twelve story cards each with
its own drawn scene and a certainty chip (OFFICIAL / CONFIRMED / REPORTED
/ CLAIM), a 26-item "also on Saturday" list with sources, and a DATE CHECK
box naming the other days' stories that were deliberately left out. All
artwork is drawn in the page as inline SVG; there are no photographs and
no external assets.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # Node 22 (type stripping)
# or: npx tsx main.ts
```

`main.ts` uses only the Node standard library and no network. It verifies
that `entry.png` is a PNG of at most 1 MiB, copies it into
`MAKEFUN_OUTPUT_DIR` as `entry.png`, and sets mode 0644. Every run writes
exactly the same bytes.

## Files

- `poster.html` — the page that was rendered to produce `entry.png`
  (1024×1024).
- `entry.png` — the competition image.
- `main.ts` — the entrypoint described above.
- `BUILD-REPORT.md` — build notes and verification measurements.

## License

MIT — see `LICENSE`.
