// Charts for China in Numbers: plain SVG, drawn from the data, no library
// and no network. Every chart is a function that returns an SVG string, so
// the views can drop it into a page. All numbers come from data.js.

const NAVY = '#14324f';
const RED = '#c8102e';
const TEAL = '#0e7490';
const GOLD = '#b7791f';
const GRID = '#e3ddd2';

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

// Vertical bar chart with a value label on each bar and a second line under
// each label (used for the real GDP growth rate under the nominal bars).
export function barChart({ values, labels, sublabels, highlightLast = true, unit = '', height = 260 }) {
  const width = 760;
  const padL = 8;
  const padB = 44;
  const padT = 30;
  const max = Math.max(...values);
  const n = values.length;
  const slot = (width - padL * 2) / n;
  const barW = Math.min(44, slot * 0.62);
  const chartH = height - padT - padB;
  let bars = '';
  values.forEach((v, i) => {
    const h = Math.max(2, (v / max) * chartH);
    const x = padL + slot * i + (slot - barW) / 2;
    const y = padT + (chartH - h);
    const color = highlightLast && i === n - 1 ? RED : NAVY;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="3" fill="${color}"/>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1a2027">${esc(v)}${unit}</text>`;
    bars += `<text x="${(padL + slot * i + slot / 2).toFixed(1)}" y="${(height - 26).toFixed(1)}" text-anchor="middle" font-size="12" fill="#4a5568">${esc(labels[i])}</text>`;
    if (sublabels) {
      bars += `<text x="${(padL + slot * i + slot / 2).toFixed(1)}" y="${(height - 10).toFixed(1)}" text-anchor="middle" font-size="11" fill="${TEAL}">${esc(sublabels[i])}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Bar chart">${bars}</svg>`;
}

// Line chart with dots and value labels, used for the population series.
export function lineChart({ values, labels, height = 260, color = TEAL }) {
  const width = 760;
  const padL = 46;
  const padR = 14;
  const padT = 26;
  const padB = 34;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = min - (max - min) * 0.25;
  const hi = max + (max - min) * 0.15;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;
  const x = (i) => padL + (chartW * i) / (values.length - 1);
  const y = (v) => padT + chartH * (1 - (v - lo) / (hi - lo));
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  let grid = '';
  [0.25, 0.5, 0.75].forEach((f) => {
    const gy = padT + chartH * f;
    grid += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>`;
  });
  let dots = '';
  values.forEach((v, i) => {
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${i === values.length - 1 ? 5 : 3.5}" fill="${i === values.length - 1 ? RED : color}"/>`;
    if (i % 2 === 0 || i === values.length - 1) {
      dots += `<text x="${x(i).toFixed(1)}" y="${(y(v) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1a2027">${esc(v.toLocaleString('en-US'))}</text>`;
    }
    dots += `<text x="${x(i).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="12" fill="#4a5568">${esc(labels[i])}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Line chart">${grid}<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}</svg>`;
}

// Horizontal bars with a label, a bar and a value at the end of each row.
// Used for the age structure and the GDP-by-sector split.
export function hbarChart({ rows, maxValue, height = 200, barColor = NAVY }) {
  const width = 760;
  const labelW = 210;
  const valueW = 90;
  const rowH = height / rows.length;
  const barMax = width - labelW - valueW - 10;
  let out = '';
  rows.forEach((r, i) => {
    const y = rowH * i + rowH / 2;
    const w = Math.max(2, (r.value / maxValue) * barMax);
    const color = r.color || barColor;
    out += `<text x="0" y="${(y + 4).toFixed(1)}" font-size="13" fill="#1a2027">${esc(r.label)}</text>`;
    out += `<rect x="${labelW}" y="${(y - 11).toFixed(1)}" width="${w.toFixed(1)}" height="22" rx="4" fill="${color}"/>`;
    out += `<text x="${(labelW + w + 10).toFixed(1)}" y="${(y + 4).toFixed(1)}" font-size="13" font-weight="700" fill="#1a2027">${esc(r.text)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Horizontal bar chart">${out}</svg>`;
}

// A compact two-series comparison used on the Trade page: exports vs imports.
export function pairBars({ pairs, height = 170 }) {
  const width = 760;
  const labelW = 90;
  const valueW = 130;
  const rowH = height / pairs.length;
  const maxValue = Math.max(...pairs.flatMap((p) => [p.a, p.b]));
  const barMax = width - labelW - valueW - 10;
  let out = '';
  pairs.forEach((p, i) => {
    const y = rowH * i + rowH / 2;
    const wa = Math.max(2, (p.a / maxValue) * barMax);
    const wb = Math.max(2, (p.b / maxValue) * barMax);
    out += `<text x="0" y="${(y + 4).toFixed(1)}" font-size="13" fill="#1a2027">${esc(p.label)}</text>`;
    out += `<rect x="${labelW}" y="${(y - 20).toFixed(1)}" width="${wa.toFixed(1)}" height="15" rx="3" fill="${NAVY}"/>`;
    out += `<rect x="${labelW}" y="${(y + 5).toFixed(1)}" width="${wb.toFixed(1)}" height="15" rx="3" fill="${TEAL}"/>`;
    out += `<text x="${(labelW + Math.max(wa, wb) + 10).toFixed(1)}" y="${(y - 8).toFixed(1)}" font-size="12" fill="#1a2027">${esc(p.aText)}</text>`;
    out += `<text x="${(labelW + Math.max(wa, wb) + 10).toFixed(1)}" y="${(y + 16).toFixed(1)}" font-size="12" fill="#1a2027">${esc(p.bText)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Exports versus imports">${out}</svg>`;
}

export const CHART_COLORS = { navy: NAVY, red: RED, teal: TEAL, gold: GOLD };
