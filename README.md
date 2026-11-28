# national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ffyhere-dot/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ffyhere-dot/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

China in Numbers — the national statistics of China, 2024 edition. A static site that runs offline in a desktop or phone browser from its own files: population, GDP, trade and regions, every figure from an official source (National Bureau of Statistics, General Administration of Customs, World Bank WITS).

## Run it

```sh
python3 -m http.server 8080 --directory app
# then open http://localhost:8080
```

Or hand it in the way the bounty grades it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What's inside

- `app/index.html` — the single page; `app/main.js` routes it by hash.
- `app/data.js` — every figure, with its source and year.
- `app/charts.js` — hand-drawn SVG charts (GDP bars, population line, age and sector bars).
- `app/views.js` — the six pages: Overview, Population, Economy, Trade, Regions, Sources.
- `app/style.css` — plain CSS, system fonts only, no network.
- `screenshots/` — renders of the site in a browser (desktop + phone).
- `main.ts` — copies `app/` and `screenshots/` to the output and writes `dossier.json`.

## Controls that work

Hash routing between the six pages; a ¥/$ currency switch (2024 average rate ¥7.12/$1); live search on the cities and provinces tables; region filters and clickable column sorting on the provinces table.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ffyhere-dot&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
