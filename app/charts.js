// Rumah Wijaya — charts: small hand-rolled SVG charts (no library, no network).
// Donut with labels, labelled horizontal bars, and a grouped monthly trend chart.

import { fmtShort } from './data.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Savings-rate ring: a thick arc on a navy disc, used as the dashboard hook.
export function savingsRing(rate, size = 168) {
  const r = (size / 2 - 14);
  const c = 2 * Math.PI * r;
  const frac = Math.max(0, Math.min(1, rate / 100));
  const off = c * (1 - frac);
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Tingkat tabungan ${rate} persen">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#2b4d7d" stroke-width="15"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#00e07a" stroke-width="15"
      stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
      transform="rotate(-90 ${size / 2} ${size / 2})"/>
  </svg>`;
}

// Donut of spending per category, with a centre total.
export function spendDonut(entries, total, size = 190) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 12, ir = r * 0.62;
  let a0 = -Math.PI / 2;
  const parts = [];
  for (const e of entries) {
    const frac = total > 0 ? e.value / total : 0;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    if (frac > 0.001) {
      parts.push(`<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${ir} ${ir} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${e.color}"/>`);
    }
    a0 = a1;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Pembagian belanja per kategori">
    ${parts.join('')}
    <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="13" font-weight="700" fill="#43566e">Total belanja</text>
    <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="17" font-weight="900" fill="#0a1e3c">${esc(fmtShort(total))}</text>
  </svg>`;
}

// Grouped vertical bars: income (emerald) vs spending (red) vs savings (amber) per month.
export function trendChart(series, width = 640, height = 260) {
  const padL = 8, padB = 26, padT = 30;
  const max = Math.max(...series.map((s) => Math.max(s.income, s.spending)), 1);
  const innerW = width - padL * 2, innerH = height - padT - padB;
  const groupW = innerW / series.length, barW = Math.min(22, (groupW - 18) / 3);
  let bars = '', labels = '';
  series.forEach((s, i) => {
    const gx = padL + i * groupW + (groupW - barW * 3 - 8) / 2;
    const vals = [
      { v: s.income, color: '#009e60', label: 'Masuk' },
      { v: s.spending, color: '#d92d20', label: 'Keluar' },
      { v: s.savings, color: '#ffb000', label: 'Sisa' },
    ];
    vals.forEach((b, j) => {
      const h = Math.max(2, (b.v / max) * innerH);
      const x = gx + j * (barW + 4), y = padT + innerH - h;
      bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="3" fill="${b.color}"><title>${b.label} ${s.label}: ${fmtShort(b.v)}</title></rect>`;
      if (j === 0) {
        labels += `<text x="${(gx + (barW * 3 + 8) / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#10233f">${esc(s.label)}</text>`;
      }
    });
  });
  const top = `<text x="${padL}" y="16" font-size="12.5" font-weight="700" fill="#43566e">Paling tinggi: ${esc(fmtShort(max))} per bulan</text>`;
  return `<svg width="100%" viewBox="0 0 ${width} ${height}" role="img" aria-label="Tren pemasukan, pengeluaran, dan sisa per bulan" style="max-width:${width}px">${top}${bars}${labels}</svg>
  <p class="muted" style="font-size:13.5px;margin:6px 0 0"><span class="cat-dot" style="background:#009e60"></span>Pemasukan &nbsp;<span class="cat-dot" style="background:#d92d20"></span>Pengeluaran &nbsp;<span class="cat-dot" style="background:#ffb000"></span>Sisa ditabung</p>`;
}
