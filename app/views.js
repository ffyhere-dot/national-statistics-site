// Pages for China in Numbers. Each function returns the HTML for one hash
// route, built from the data in data.js. Nothing here fetches anything: the
// whole site works from its own files. Interactive controls (search boxes,
// sort buttons, region filters, the currency switch) are wired up in main.js.

import {
  AGE_EXTRA,
  AGE_GROUPS,
  CITIES,
  EXPORT_PROVINCES,
  GDP_SERIES,
  HEADLINE,
  INDUSTRY,
  META,
  POPULATION_SERIES,
  PROVINCES,
  SECTORS,
  SOURCES,
  TRADE,
  TRADE_PARTNERS,
} from './data.js';
import { barChart, hbarChart, lineChart, pairBars } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

// Money in the currency the visitor picked. Yuan is the default; dollars
// divide by the 2024 average rate of 7.12 yuan per dollar.
export function moneyYuan(v, currency) {
  if (currency === 'USD') return `$${(v / META.fxRate).toFixed(2)} trillion`;
  return `¥${v.toFixed(2)} trillion`;
}
export function moneyYuanBn(v, currency) {
  if (currency === 'USD') return `$${(v / META.fxRate).toFixed(1)}bn`;
  return `¥${v.toLocaleString('en-US')}bn`;
}

// Shares print with one decimal when whole (4.0%, not 4%).
function shareFmt(s) {
  return Number.isInteger(s) ? s.toFixed(1) : String(s);
}

function statCard(value, label, sub = '') {
  return `<div class="card stat"><div class="stat-value">${value}</div><div class="stat-label">${label}</div>${sub ? `<div class="stat-sub">${sub}</div>` : ''}</div>`;
}

function sectionTitle(title, intro) {
  return `<h1>${title}</h1>${intro ? `<p class="lede">${intro}</p>` : ''}`;
}

// ---- Overview: the front page. Eight headline numbers, the GDP chart,
// the biggest provinces and the trade snapshot. ---------------------------
export function overview(currency) {
  const h = HEADLINE;
  const cards = [
    statCard('1,408.28m', 'Population, end 2024', 'Down 1.39m on 2023 — third straight yearly fall'),
    statCard(moneyYuan(h.gdpTrillionYuan, currency), 'GDP, 2024', `Real growth +${h.gdpGrowthReal}% — target was “around 5%”`),
    statCard(currency === 'USD' ? '≈ $13,400' : '¥95,749', 'GDP per capita', 'Up 5.1% in real terms'),
    statCard('$3.58 trillion', 'Exports of goods', '+5.9% on 2023'),
    statCard('$992bn', 'Goods trade surplus', 'Exports $3.58tn, imports $2.59tn'),
    statCard('67.0%', 'Urbanisation rate', 'Share of population living in urban areas'),
    statCard('79 years', 'Life expectancy', 'At end 2024, up 1.1 years on 2020'),
    statCard(currency === 'USD' ? '≈ $5,800' : '¥41,314', 'Disposable income per head', '+5.3% nominal on 2023'),
  ].join('');
  const gdpChart = barChart({
    values: GDP_SERIES.map((d) => d.gdp),
    labels: GDP_SERIES.map((d) => String(d.year)),
    sublabels: GDP_SERIES.map((d) => `+${d.growth}%`),
    unit: '',
    height: 180,
  });
  const topProvinces = PROVINCES.slice(0, 5)
    .map(
      (p, i) =>
        `<tr><td>${i + 1}</td><td>${esc(p.name)} <span class="zh">${esc(p.chinese)}</span></td><td class="num">${moneyYuanBn(p.gdp, currency)}</td><td class="num">${shareFmt(p.share)}%</td></tr>`,
    )
    .join('');
  return `${sectionTitle(
    'China in Numbers',
    'The national statistics of China, 2024 edition. Every figure comes from an official source, and every page says where its numbers come from.',
  )}
  <p class="toolbar"><span>Money in:</span>
    <button class="pill${currency === 'CNY' ? ' active' : ''}" data-currency="CNY">Yuan ¥</button>
    <button class="pill${currency === 'USD' ? ' active' : ''}" data-currency="USD">US $</button>
    <span class="hint">Rate: ¥7.12 per $1 (2024 average)</span></p>
  <div class="grid">${cards}</div>
  <div class="panel"><h2>GDP, 2015–2024 — trillion yuan, current prices</h2>
    <p class="chart-note">Bars are GDP in trillion yuan. The teal figure under each year is real GDP growth (constant prices). GDP passed ¥130 trillion for the first time in 2024.</p>
    ${gdpChart}
    <p class="source-line">Source: National Bureau of Statistics, China Statistical Yearbook 2025.</p></div>
  <div class="two-col">
    <div class="panel"><h2>Biggest provincial economies</h2>
      <table class="data"><thead><tr><th>#</th><th>Province</th><th class="num">GDP</th><th class="num">Share</th></tr></thead>
      <tbody>${topProvinces}</tbody></table>
      <p><a href="#/regions">See all ten top provinces, searchable and sortable →</a></p></div>
    <div class="panel"><h2>Trade at a glance</h2>
      <p>Total goods trade reached <strong>$6.16 trillion</strong> in 2024 (+3.8%), the largest of any country: exports <strong>$3.58 trillion</strong>, imports <strong>$2.59 trillion</strong>, a record surplus of <strong>$992 billion</strong>.</p>
      <p>Guangdong alone exported <strong>$885.8 billion</strong> of goods — more than most countries. <a href="#/trade">Trade in full →</a></p>
      <h2>People at a glance</h2>
      <p>Births <strong>9.54 million</strong>, deaths <strong>10.93 million</strong>. The population aged 60 and over reached <strong>310.3 million (22.0%)</strong>. <a href="#/population">Population in full →</a></p></div>
  </div>`;
}

// ---- Population ----------------------------------------------------------
export function population() {
  const line = lineChart({
    values: POPULATION_SERIES.map((d) => d.pop),
    labels: POPULATION_SERIES.map((d) => String(d.year)),
  });
  const age = hbarChart({
    rows: AGE_GROUPS.map((g, i) => ({
      label: g.band,
      value: g.value,
      text: `${g.value.toLocaleString('en-US')}m · ${g.share}%`,
      color: ['#14324f', '#0e7490', '#c8102e'][i],
    })),
    maxValue: 900,
    height: 150,
  });
  const cityRows = CITIES.map(
    (c, i) =>
      `<tr data-city="${esc(c.city.toLowerCase())}"><td>${i + 1}</td><td>${esc(c.city)} <span class="zh">${esc(c.chinese)}</span></td><td class="num">${c.pop.toFixed(2)}m</td><td>${esc(c.note)}</td></tr>`,
  ).join('');
  return `${sectionTitle(
    'Population',
    'China is the world’s second most populous country, and its population has fallen for three straight years — down 1.39 million in 2024 to 1,408.28 million.',
  )}
  <div class="grid">
    ${statCard('1,408.28m', 'Population, end 2024', 'Down 1.39m on 2023')}
    ${statCard('9.54m', 'Births in 2024', 'Birth rate 6.77 per thousand')}
    ${statCard('10.93m', 'Deaths in 2024', 'Natural growth −0.99 per thousand')}
    ${statCard('310.3m · 22.0%', 'Aged 60 and over', 'Aged 65 and over: 220.2m (15.6%)')}
  </div>
  <div class="panel"><h2>Population, 2015–2024 — millions at year-end</h2>
    <p class="chart-note">The peak was 1,412.60 million at the end of 2021. The 2020 figure reflects the seventh national census.</p>
    ${line}
    <p class="source-line">Source: National Bureau of Statistics.</p></div>
  <div class="two-col">
    <div class="panel"><h2>Age structure, end 2024</h2>${age}
      <p class="source-line">Source: NBS (via CEIC). The three bands add to the 1,408.28m total.</p></div>
    <div class="panel"><h2>Urban and rural</h2>
      <p><strong>67.0%</strong> of the population lived in urban areas at the end of 2024, up from 10.6% in 1949 and 56.1% in 2015. The urban population is about <strong>944 million</strong> people.</p>
      <p>China has <strong>18 cities with more than 10 million residents</strong>, the most of any country.</p></div>
  </div>
  <div class="panel"><h2>Largest cities by permanent residents, 2024</h2>
    <p><label for="city-search">Search cities:</label>
    <input id="city-search" type="search" placeholder="Try “shanghai” or “chengdu”…" autocomplete="off"></p>
    <table class="data" id="city-table"><thead><tr><th>#</th><th>City</th><th class="num">Population</th><th>Note</th></tr></thead>
    <tbody>${cityRows}</tbody></table>
    <p class="source-line">Figures are permanent residents within each city’s full administrative area, from each city’s 2024 statistical communiqué. Chongqing’s area includes large rural counties, which is why it tops the list.</p></div>`;
}

// ---- Economy -------------------------------------------------------------
export function economy(currency) {
  const sectors = hbarChart({
    rows: SECTORS.map((s, i) => ({
      label: s.name,
      value: s.value,
      text: `${currency === 'USD' ? `$${(s.value / META.fxRate).toFixed(2)}tn` : `¥${s.value.toFixed(2)}tn`} · ${s.share}%`,
      color: ['#0e7490', '#14324f', '#c8102e'][i],
    })),
    maxValue: 80,
    height: 150,
  });
  const growthRows = [...GDP_SERIES]
    .reverse()
    .map((d) => `<tr><td>${d.year}</td><td class="num">${d.gdp.toFixed(2)}</td><td class="num">+${d.growth}%</td></tr>`)
    .join('');
  const industryRows = INDUSTRY.map((r) => `<tr><td>${esc(r.label)}</td><td class="num"><strong>${esc(r.value)}</strong></td></tr>`).join('');
  return `${sectionTitle(
    'Economy',
    'GDP reached ¥134.91 trillion in 2024 — about $18.8 trillion — growing 5.0% in real terms and meeting the year’s target of “around 5%”. Services now produce 56.7% of GDP.',
  )}
  <div class="grid">
    ${statCard(moneyYuan(HEADLINE.gdpTrillionYuan, currency), 'GDP, 2024', 'Real growth +5.0%; Q4 grew 5.4%')}
    ${statCard(currency === 'USD' ? '≈ $13,400' : '¥95,749', 'GDP per capita', '+5.1% in real terms')}
    ${statCard(currency === 'USD' ? '≈ $5,800' : '¥41,314', 'Disposable income per head', '+5.3% nominal, +5.1% real')}
    ${statCard(currency === 'USD' ? '≈ $0.51tn' : '¥3.61tn', 'R&D spending', '+8.3%; 2.68% of GDP')}
  </div>
  <div class="panel"><h2>GDP by sector, 2024</h2>${sectors}
    <p class="source-line">Source: NBS Statistical Yearbook 2025. Primary ¥9.14tn, secondary ¥49.21tn, tertiary ¥76.56tn.</p></div>
  <div class="two-col">
    <div class="panel"><h2>GDP and growth, 2015–2024</h2>
      <table class="data"><thead><tr><th>Year</th><th class="num">GDP (¥tn)</th><th class="num">Real growth</th></tr></thead>
      <tbody>${growthRows}</tbody></table>
      <p class="source-line">GDP at current prices; growth at constant prices. Source: NBS.</p></div>
    <div class="panel"><h2>Industry and livelihood, 2024</h2>
      <table class="data"><tbody>${industryRows}</tbody></table>
      <p class="source-line">Source: NBS Statistical Communiqué 2024. New-energy vehicles, integrated circuits and industrial robots are output growth rates.</p></div>
  </div>`;
}

// ---- Trade ---------------------------------------------------------------
export function trade() {
  const bars = pairBars({
    pairs: [
      { label: 'Exports', a: TRADE.exports, b: TRADE.imports, aText: `$${TRADE.exports.toLocaleString('en-US')}bn · +${TRADE.exportsGrowth}%`, bText: `$${TRADE.imports.toLocaleString('en-US')}bn · +${TRADE.importsGrowth}%` },
    ],
    height: 90,
  });
  const exportRows = EXPORT_PROVINCES.map(
    (p, i) => `<tr><td>${i + 1}</td><td>${esc(p.province)} <span class="zh">${esc(p.chinese)}</span></td><td class="num">$${p.value.toFixed(1)}bn</td></tr>`,
  ).join('');
  const partnerRows = TRADE_PARTNERS.map(
    (p) => `<tr><td>${esc(p.partner)}</td><td class="num">¥${p.value.toFixed(2)}tn</td><td class="num">+${p.growth}%</td></tr>`,
  ).join('');
  return `${sectionTitle(
    'Trade',
    'China is the world’s largest trader in goods: $6.16 trillion of goods trade in 2024, with a record surplus of $992 billion.',
  )}
  <div class="grid">
    ${statCard('$3,577.2bn', 'Exports of goods', '+5.9% on 2023')}
    ${statCard('$2,585.1bn', 'Imports of goods', '+1.1% on 2023')}
    ${statCard('$6,162.3bn', 'Total goods trade', '+3.8% on 2023')}
    ${statCard('$992.2bn', 'Trade surplus', 'Up $168.9bn on 2023')}
  </div>
  <div class="panel"><h2>Exports vs imports, 2024 — billion US dollars</h2>
    <p class="chart-note"><span class="swatch navy"></span> Exports &nbsp; <span class="swatch teal"></span> Imports</p>
    ${bars}
    <p class="source-line">Source: General Administration of Customs; World Bank WITS.</p></div>
  <div class="two-col">
    <div class="panel"><h2>Top provinces by goods exports</h2>
      <table class="data"><thead><tr><th>#</th><th>Province</th><th class="num">Exports</th></tr></thead>
      <tbody>${exportRows}</tbody></table>
      <p class="source-line">Source: GACC, via Statista. Guangdong’s exports alone exceed most countries’ totals.</p></div>
    <div class="panel"><h2>Largest trading partners</h2>
      <table class="data"><thead><tr><th>Partner</th><th class="num">Total trade</th><th class="num">Change</th></tr></thead>
      <tbody>${partnerRows}</tbody></table>
      <p>ASEAN has been China’s largest trading partner since 2020. Trade with the EU reached ¥5,591.5 billion and with the United States ¥4,898.0 billion in 2024.</p>
      <p class="source-line">Source: General Administration of Customs.</p></div>
  </div>`;
}

// ---- Regions -------------------------------------------------------------
export function regions(currency) {
  const rows = PROVINCES.map(
    (p) =>
      `<tr data-name="${esc(p.name.toLowerCase())}" data-region="${esc(p.region)}"><td>${esc(p.name)} <span class="zh">${esc(p.chinese)}</span></td><td class="num" data-gdp="${p.gdp}">${moneyYuanBn(p.gdp, currency)}</td><td class="num">${shareFmt(p.share)}%</td><td>${esc(p.region)}</td></tr>`,
  ).join('');
  return `${sectionTitle(
    'Regions',
    'The ten largest provincial economies, 2024. Guangdong has led every year since 1989; the top four provinces together make up 34.7% of national GDP.',
  )}
  <div class="panel">
    <p><label for="region-search">Search provinces:</label>
    <input id="region-search" type="search" placeholder="Try “jiangsu” or “sichuan”…" autocomplete="off">
    <span class="filter-group" id="region-filters">
      <button class="pill active" data-region="All">All regions</button>
      <button class="pill" data-region="East">East</button>
      <button class="pill" data-region="Central">Central</button>
      <button class="pill" data-region="West">West</button>
    </span></p>
    <table class="data" id="region-table"><thead><tr>
      <th><button class="sort" data-sort="name">Province ↕</button></th>
      <th class="num"><button class="sort" data-sort="gdp">GDP ↕</button></th>
      <th class="num"><button class="sort" data-sort="share">Share of GDP ↕</button></th>
      <th><button class="sort" data-sort="region">Region ↕</button></th>
    </tr></thead>
    <tbody>${rows}</tbody></table>
    <p id="region-count" class="hint">Showing 10 of 10 provinces.</p>
    <p class="source-line">GDP in billion yuan at current prices. Source: NBS and provincial statistical communiqués, 2024. Shares are of national GDP (¥134,908.4bn). Provincial figures sum to slightly less than the national total, as they always do.</p></div>`;
}

// ---- Sources -------------------------------------------------------------
export function sources() {
  const items = SOURCES.map(
    (s) =>
      `<li><strong>${esc(s.name)}</strong> — ${esc(s.date)}<br><span class="hint">Covers: ${esc(s.covers)} · ${esc(s.url)}</span></li>`,
  ).join('');
  return `${sectionTitle(
    'Sources & method',
    'Where every number on this site comes from, and the rules used to present them.',
  )}
  <div class="panel"><h2>Sources</h2><ul class="sources">${items}</ul></div>
  <div class="panel"><h2>Method notes</h2>
    <ul class="notes">
      <li><strong>Coverage:</strong> mainland China only — excluding Hong Kong, Macao and Taiwan, and foreign residents living on the mainland — as the NBS defines it.</li>
      <li><strong>Population:</strong> year-end resident population; the 2020 figure reflects the seventh national census.</li>
      <li><strong>GDP:</strong> at current prices unless a figure says “real growth”, which is at constant prices. Provincial GDP is published by each province and sums to slightly less than the national total.</li>
      <li><strong>Trade:</strong> goods only, in US dollars as published by Customs (exports FOB, imports CIF).</li>
      <li><strong>Cities:</strong> permanent residents within each city’s full administrative area, not the built-up urban core — which is why Chongqing, with its large rural counties, ranks first.</li>
      <li><strong>Currency:</strong> the ¥/$ switch uses the 2024 average rate of ¥7.12 per US dollar.</li>
      <li><strong>Updates:</strong> figures are the 2024 editions as published in 2025. Later revisions may move them slightly.</li>
    </ul></div>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}
