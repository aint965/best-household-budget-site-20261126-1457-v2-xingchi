// Rumah Wijaya — views: HTML for every page, rendered from the store.
// Every page reads the same state, so the numbers always agree with each other.

import {
  CATEGORIES, MONTH_LABEL, catById, fmt, fmtSigned, fmtShort, fmtDate,
  monthTotals, spendByCategory, budgetStatus, monthlySeries,
} from './data.js';
import { savingsRing, spendDonut, trendChart } from './charts.js';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function txRow(t, withBalance) {
  const c = catById(t.category);
  return `<tr>
    <td class="hide-phone">${esc(fmtDate(t.date))}</td>
    <td><strong>${esc(t.description)}</strong><br><small class="muted"><span class="cat-dot" style="background:${c.color}"></span>${esc(c.label)}</small></td>
    <td class="num"><span class="amt ${t.amount > 0 ? 'pos' : 'neg'}">${esc(fmtSigned(t.amount))}</span></td>
    ${withBalance ? `<td class="num"><span class="amt">${esc(fmt(withBalance))}</span></td>` : ''}
    <td class="row-actions">
      <button class="linklike" type="button" data-edit-tx="${esc(t.id)}">Ubah</button>
      <button class="linklike" type="button" data-del-tx="${esc(t.id)}" style="color:#d92d20">Hapus</button>
    </td>
  </tr>`;
}

export function dashboard(state) {
  const m = state.month;
  const t = monthTotals(state, m);
  const byCat = spendByCategory(state, m);
  const entries = Object.entries(byCat)
    .map(([id, value]) => ({ id, value, color: catById(id).color, label: catById(id).label }))
    .sort((a, b) => b.value - a.value);
  const spendTotal = entries.reduce((s, e) => s + e.value, 0);
  const budgets = budgetStatus(state, m);
  const over = budgets.filter((b) => b.over);
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidSum = unpaid.reduce((s, b) => s + b.amount, 0);
  const recent = [...t.list].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 7);
  const topCat = entries[0];
  const story = t.savings >= 0
    ? `Dari ${fmt(t.income)} yang masuk, keluarga ini menyimpan <b>${fmt(t.savings)}</b> — ${t.rate}% dari pemasukan. Kategori terbesar: <b>${esc(topCat ? topCat.label : '—')}</b> ${topCat ? fmt(topCat.value) : ''}.`
    : `Bulan ini pengeluaran melebihi pemasukan sebesar <b>${fmt(-t.savings)}</b>. Waktunya menahan belanja ${esc(topCat ? topCat.label : '')}.`;
  return `
  <section class="hero">
    <div>
      <h1>November di Rumah Wijaya</h1>
      <p class="hero-sub">${esc(FAMILY_MEMBERS)} · <strong>${esc(MONTH_LABEL[m])}</strong> · ${t.count} transaksi tercatat</p>
      <div class="ring-wrap">
        <div class="ring">${savingsRing(t.rate)}<div class="ring-center"><b>${t.rate}%</b><span>ditabung</span></div></div>
        <p class="ring-note">Dari setiap <b>Rp 100</b> yang masuk, <b class="good">Rp ${t.rate}</b> berhasil disimpan. Target keluarga: <b>25%</b> — ${t.rate >= 25 ? 'tercapai bulan ini.' : 'masih ' + (25 - t.rate) + ' poin lagi.'}</p>
      </div>
    </div>
    <div>
      <div class="hero-stats">
        <div class="hero-stat"><div class="k">Pemasukan</div><div class="v green">${esc(fmtShort(t.income))}</div><div class="d">${esc(fmt(t.income))}</div></div>
        <div class="hero-stat"><div class="k">Pengeluaran</div><div class="v">${esc(fmtShort(t.spending))}</div><div class="d">${esc(fmt(t.spending))}</div></div>
        <div class="hero-stat"><div class="k">Sisa bulan ini</div><div class="v amber">${esc(fmtShort(t.savings))}</div><div class="d">${esc(fmt(t.savings))} tersisa</div></div>
      </div>
      <p style="margin:14px 0 0;color:#dce8f5;font-size:14.5px">Tagihan belum dibayar: <b style="color:#fff">${unpaid.length} tagihan · ${esc(fmt(unpaidSum))}</b> · Anggaran melampaui batas: <b style="color:#fff">${over.length} kategori</b> · <a href="#/bills" style="color:#ffb000;font-weight:800">Lihat tagihan →</a></p>
    </div>
    <div class="money-story"><span class="tag">Cerita uang bulan ini</span><span>${story}</span></div>
  </section>

  <div class="grid-3">
    <section class="card green-top">
      <h2>Ke mana uang pergi <a class="more" href="#/transactions">Semua transaksi →</a></h2>
      <div class="donut-flex">${spendDonut(entries, spendTotal)}
        <ul class="legend">${entries.slice(0, 6).map((e) => `<li><span><span class="cat-dot" style="background:${e.color}"></span>${esc(e.label)}</span><span class="amt">${esc(fmtShort(e.value))}</span></li>`).join('')}</ul>
      </div>
    </section>
    <section class="card amber-top">
      <h2>Kesehatan anggaran <a class="more" href="#/budgets">Atur anggaran →</a></h2>
      ${budgets.slice(0, 4).map((b) => `
        <div class="bbar ${b.over ? 'over' : b.pct >= 85 ? 'warn' : ''}">
          <div class="bbar-top"><span>${esc(catById(b.category).label)}</span><span>${b.pct}% · ${esc(fmtShort(b.spent))} / ${esc(fmtShort(b.target))}</span></div>
          <div class="track"><div class="fill" style="width:${Math.min(100, b.pct)}%"></div></div>
          <div class="bbar-sub">${b.over ? 'Lewat ' + fmt(-b.left) + ' dari target — kurangi minggu depan.' : 'Sisa ' + fmt(b.left) + ' sampai akhir bulan.'}</div>
        </div>`).join('')}
    </section>
    <section class="card navy-top">
      <h2>Tagihan berikutnya <a class="more" href="#/bills">Semua tagihan →</a></h2>
      ${[...state.bills].sort((a, b) => a.dueDay - b.dueDay).slice(0, 5).map((b) => `
        <div class="bill-row">
          <div class="grow"><div class="name">${esc(b.name)}</div><div class="sub">Jatuh tempo tiap tanggal ${b.dueDay} · ${esc(b.note)}</div></div>
          <div class="due"><b>${esc(fmt(b.amount))}</b><br>${b.paid ? '<span class="pill green">Lunas</span>' : '<span class="pill amber">Belum dibayar</span>'}</div>
        </div>`).join('')}
    </section>
  </div>

  <section class="card">
    <h2>Transaksi terbaru <a class="more" href="#/transactions">Lihat semua →</a></h2>
    <table>
      <thead><tr><th class="hide-phone">Tanggal</th><th>Transaksi</th><th class="num">Jumlah</th><th></th></tr></thead>
      <tbody>${recent.map((t2) => txRow(t2)).join('')}</tbody>
    </table>
  </section>`;
}

const FAMILY_MEMBERS = 'Andi & Maya Wijaya, Dimas (9) dan Kirana (6)';

export function transactionsView(state, filters) {
  const m = state.month;
  let list = state.transactions.filter((t) => t.date.slice(0, 7) === m);
  if (filters.category) list = list.filter((t) => t.category === filters.category);
  if (filters.q) {
    const q = filters.q.toLowerCase();
    list = list.filter((t) => t.description.toLowerCase().includes(q));
  }
  list = [...list].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  // running balance: oldest first, then show newest first
  const asc = [...list].sort((a, b) => (a.date < b.date ? -1 : 1));
  const bal = new Map();
  let run = 0;
  for (const t of asc) { run += t.amount; bal.set(t.id, run); }
  const inc = list.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const out = list.filter((t) => t.amount < 0).reduce((s, t) => s + -t.amount, 0);
  const opts = CATEGORIES.map((c) => `<option value="${c.id}" ${filters.category === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('');
  return `
  <div class="section-head"><div><h1>Transaksi ${esc(MONTH_LABEL[m])}</h1>
  <p class="muted">${list.length} transaksi · Masuk <b class="pos">${esc(fmt(inc))}</b> · Keluar <b class="neg">${esc(fmt(out))}</b> · Selisih <b>${esc(fmt(inc - out))}</b></p></div>
  <button class="btn btn-green" type="button" data-open-add>+ Tambah transaksi</button></div>
  <div class="toolbar">
    <label class="f"><span>Kategori</span><select id="fCat"><option value="">Semua kategori</option>${opts}</select></label>
    <label class="f"><span>Cari</span><input id="fSearch" type="search" placeholder="cth: pasar, listrik, gaji…" value="${esc(filters.q || '')}"></label>
    <button class="btn" type="button" data-apply-filters>Terapkan filter</button>
    <button class="btn" type="button" data-clear-filters>Reset</button>
  </div>
  <section class="card">
    ${list.length ? `<table>
      <thead><tr><th class="hide-phone">Tanggal</th><th>Transaksi</th><th class="num">Jumlah</th><th class="num">Saldo berjalan</th><th></th></tr></thead>
      <tbody>${list.map((t) => txRow(t, bal.get(t.id))).join('')}</tbody>
    </table>` : '<div class="empty">Tidak ada transaksi yang cocok dengan filter ini. Ubah filter atau tambah transaksi baru.</div>'}
  </section>
  <p class="muted" style="margin-top:12px">Saldo berjalan dihitung dari transaksi bulan ini, dari yang paling lama ke yang terbaru. Mengubah atau menghapus satu transaksi langsung mengubah semua angka di situs ini.</p>`;
}

export function budgetsView(state) {
  const m = state.month;
  const rows = budgetStatus(state, m);
  const totalTarget = rows.reduce((s, b) => s + b.target, 0);
  const totalSpent = rows.reduce((s, b) => s + b.spent, 0);
  const over = rows.filter((b) => b.over);
  return `
  <div class="section-head"><div><h1>Anggaran ${esc(MONTH_LABEL[m])}</h1>
  <p class="muted">Total target <b>${esc(fmt(totalTarget))}</b> · Terpakai <b>${esc(fmt(totalSpent))}</b> (${Math.round((totalSpent / totalTarget) * 100)}%) · ${over.length ? '<b class="neg">' + over.length + ' kategori melewati target</b>' : '<b class="pos">Semua kategori masih dalam target</b>'}</p></div></div>
  <div class="grid-2">
    <section class="card">
      <h2>Per kategori — klik Ubah untuk mengganti target</h2>
      ${rows.map((b) => `
        <div class="bbar ${b.over ? 'over' : b.pct >= 85 ? 'warn' : ''}">
          <div class="bbar-top"><span><span class="cat-dot" style="background:${catById(b.category).color}"></span>${esc(catById(b.category).label)}</span>
          <span>${b.pct}% · ${esc(fmt(b.spent))} / ${esc(fmt(b.target))} &nbsp;<button class="linklike" type="button" data-edit-budget="${esc(b.category)}">Ubah</button></span></div>
          <div class="track"><div class="fill" style="width:${Math.min(100, b.pct)}%"></div></div>
          <div class="bbar-sub">${b.over ? 'Melewati target sebesar ' + fmt(-b.left) + '. Pindahkan dana dari kategori lain atau tahan belanja.' : b.left >= 0 ? 'Sisa ' + fmt(b.left) + ' — cukup sampai akhir bulan bila belanja dijaga.' : ''}</div>
        </div>`).join('')}
    </section>
    <section class="card tint">
      <h2>Bagaimana keluarga Wijaya menyusun anggaran</h2>
      <p>Setiap awal bulan, Andi dan Maya duduk bersama dan membagi gaji ke dalam amplop kategori. Aturannya sederhana:</p>
      <div class="insight"><b>Tabungan dulu, baru belanja.</b> Rp 3.000.000 langsung dipindah ke tabungan begitu gaji masuk — bukan sisa di akhir bulan.</div>
      <div class="insight warn"><b>Belanja harian dibatasi Rp 3.200.000.</b> Belanja mingguan dicatat tiap kali pulang dari pasar, jadi tidak ada yang “lupa” tercatat.</div>
      <div class="insight"><b>Satu kategori boleh minus, asal yang lain menutup.</b> Kalau makan siang keluarga membengkak, hiburan yang dikurangi — bukan tabungan.</div>
      <p class="muted">Target di halaman ini bisa diubah kapan saja; grafik dan laporan ikut berubah karena semuanya dihitung dari transaksi yang sama.</p>
      <p><a class="btn btn-navy" href="#/reports">Lihat laporan 6 bulan →</a></p>
    </section>
  </div>`;
}

export function billsView(state) {
  const m = state.month;
  const sorted = [...state.bills].sort((a, b) => a.dueDay - b.dueDay);
  const unpaid = sorted.filter((b) => !b.paid);
  const unpaidSum = unpaid.reduce((s, b) => s + b.amount, 0);
  const paidSum = sorted.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  return `
  <div class="section-head"><div><h1>Tagihan &amp; pembayaran rutin</h1>
  <p class="muted">${esc(MONTH_LABEL[m])} · ${unpaid.length} belum dibayar (${esc(fmt(unpaidSum))}) · ${sorted.length - unpaid.length} sudah lunas (${esc(fmt(paidSum))})</p></div>
  <button class="btn btn-green" type="button" data-open-bill>+ Tambah tagihan</button></div>
  <section class="card">
    <h2>Semua tagihan bulan ini — centang saat sudah dibayar</h2>
    ${sorted.map((b) => `
      <div class="bill-row">
        <div class="grow"><div class="name">${esc(b.name)}</div><div class="sub">${esc(b.note)} · Jatuh tempo tanggal ${b.dueDay} ${esc(MONTH_LABEL[m])}</div></div>
        <div class="due"><b>${esc(fmt(b.amount))}</b><br>${b.paid ? '<span class="pill green">Lunas</span>' : '<span class="pill amber">Jatuh tempo ' + b.dueDay + ' Nov</span>'}</div>
        <label class="switch"><input type="checkbox" data-bill-toggle="${esc(b.id)}" ${b.paid ? 'checked' : ''}> ${b.paid ? 'Sudah dibayar' : 'Tandai lunas'}</label>
      </div>`).join('')}
  </section>
  <div class="grid-2" style="margin-top:16px">
    <section class="card tint"><h2>Yang paling dekat jatuh temponya</h2>
      ${unpaid.length ? unpaid.slice(0, 3).map((b) => `<p><b>${esc(b.name)}</b> — ${esc(fmt(b.amount))}, tanggal ${b.dueDay}. ${b.dueDay <= 20 ? 'Siapkan dananya minggu ini.' : 'Masih ada waktu dua minggu.'}</p>`).join('') : '<p class="pos"><b>Semua tagihan bulan ini sudah lunas.</b> Bulan depan dimulai dengan bersih.</p>'}
    </section>
    <section class="card tint"><h2>Catatan keluarga</h2>
      <p>Cicilan motor tinggal 14 bulan lagi — setelah lunas, Rp 1.125.000 per bulan itu langsung pindah ke dana darurat. Itulah kenapa kolom “belum dibayar” di sini selalu dicek tiap Minggu malam, sebelum belanja mingguan Senin pagi.</p>
    </section>
  </div>`;
}

export function goalsView(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <div class="section-head"><div><h1>Tabungan &amp; tujuan keluarga</h1>
  <p class="muted">Terkumpul <b>${esc(fmt(totalSaved))}</b> dari target <b>${esc(fmt(totalTarget))}</b> (${Math.round((totalSaved / totalTarget) * 100)}%) di ${state.goals.length} tujuan</p></div>
  <button class="btn btn-green" type="button" data-open-goal>+ Buat tujuan baru</button></div>
  <div class="grid-2">
    ${state.goals.map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      return `<section class="card ${pct >= 60 ? 'green-top' : 'amber-top'}">
        <h2>${esc(g.name)}</h2>
        <p class="muted">${esc(g.note)}</p>
        <div class="big-num">${esc(fmt(g.saved))} <small class="muted">dari ${esc(fmt(g.target))}</small></div>
        <div class="progress ${pct < 60 ? 'amber' : ''}"><div style="width:${Math.min(100, pct)}%"></div></div>
        <p><b>${pct}% tercapai</b> · kurang ${esc(fmt(g.target - g.saved))} lagi</p>
        <button class="btn btn-small btn-green" type="button" data-add-goal="${esc(g.id)}">+ Tambah uang</button>
      </section>`;
    }).join('')}
  </div>
  <section class="card tint"><h2>Cara keluarga Wijaya menabung</h2>
  <p>Setiap gajian, Rp 1.000.000 masuk dana darurat dan Rp 500.000 masuk tabungan liburan — otomatis, sebelum uang sempat dibelanjakan. Tujuan yang hampir tercapai (dana darurat, ${Math.round((state.goals[0].saved / state.goals[0].target) * 100)}%) didahulukan supaya selesai lebih cepat, lalu dananya dialihkan ke tujuan berikutnya.</p></section>`;
}

export function reportsView(state) {
  const m = state.month;
  const series = monthlySeries(state);
  const t = monthTotals(state, m);
  const byCat = spendByCategory(state, m);
  const entries = Object.entries(byCat)
    .map(([id, value]) => ({ id, value, color: catById(id).color, label: catById(id).label }))
    .sort((a, b) => b.value - a.value);
  const spendTotal = entries.reduce((s, e) => s + e.value, 0);
  const prev = series[series.findIndex((s) => s.month === m) - 1];
  const avgSpend = Math.round(series.reduce((s, x) => s + x.spending, 0) / series.length);
  const avgRate = Math.round(series.reduce((s, x) => s + (x.income > 0 ? (x.savings / x.income) * 100 : 0), 0) / series.length);
  const top = entries[0];
  const insights = [];
  if (prev) {
    const d = t.spending - prev.spending;
    insights.push(d <= 0
      ? { cls: '', html: `<b>Pengeluaran turun ${fmt(-d)}</b> dibanding ${MONTH_LABEL[prev.month]}. Keluarga ini membelanjakan lebih sedikit tanpa mengurangi kebutuhan pokok.` }
      : { cls: 'warn', html: `<b>Pengeluaran naik ${fmt(d)}</b> dibanding ${MONTH_LABEL[prev.month]}. Penyebab terbesarnya: ${esc(top ? top.label : '—')} (${top ? fmt(top.value) : ''}).` });
  }
  insights.push({ cls: t.rate >= avgRate ? '' : 'warn', html: `<b>Tingkat tabungan bulan ini ${t.rate}%</b>, rata-rata 6 bulan terakhir ${avgRate}%. ${t.rate >= avgRate ? 'Di atas rata-rata — kebiasaan menabungnya terjaga.' : 'Di bawah rata-rata — cek lagi belanja makan dan hiburan.'}` });
  insights.push({ cls: '', html: `<b>Rata-rata pengeluaran 6 bulan: ${fmt(avgSpend)}.</b> Bulan ini ${t.spending <= avgSpend ? 'di bawah' : 'di atas'} rata-rata sebesar ${fmt(Math.abs(t.spending - avgSpend))}.` });
  return `
  <div class="section-head"><div><h1>Laporan ${esc(MONTH_LABEL[m])}</h1>
  <p class="muted">Enam bulan terakhir, Juni–November 2026 · Semua angka dihitung dari daftar transaksi yang sama</p></div></div>
  <div class="grid-2">
    <section class="card">
      <h2>Tren 6 bulan — pemasukan vs pengeluaran vs sisa</h2>
      ${trendChart(series)}
      <p style="margin-top:10px">Bulan terbaik: <b>${esc(series.reduce((a, b) => (b.savings > a.savings ? b : a)).label)}</b> dengan sisa ${esc(fmt(Math.max(...series.map((s) => s.savings))))}.</p>
    </section>
    <section class="card">
      <h2>Belanja per kategori — ${esc(MONTH_LABEL[m])}</h2>
      <div class="donut-flex">${spendDonut(entries, spendTotal)}
        <ul class="legend">${entries.map((e) => `<li><span><span class="cat-dot" style="background:${e.color}"></span>${esc(e.label)}</span><span class="amt">${esc(fmt(e.value))} · ${Math.round((e.value / spendTotal) * 100)}%</span></li>`).join('')}</ul>
      </div>
    </section>
  </div>
  <section class="card">
    <h2>Yang bisa dipelajari dari angka-angka ini</h2>
    ${insights.map((i) => `<div class="insight ${i.cls}">${i.html}</div>`).join('')}
  </section>
  <section class="card" style="margin-top:16px">
    <h2>Tabel bulanan — Juni sampai November 2026</h2>
    <table>
      <thead><tr><th>Bulan</th><th class="num">Pemasukan</th><th class="num">Pengeluaran</th><th class="num">Sisa</th><th class="num">Tingkat tabungan</th></tr></thead>
      <tbody>${series.map((s) => `<tr>
        <td><b>${esc(s.label)} 2026</b>${s.month === m ? ' <span class="pill navy">Bulan ini</span>' : ''}</td>
        <td class="num"><span class="amt pos">${esc(fmt(s.income))}</span></td>
        <td class="num"><span class="amt neg">${esc(fmt(s.spending))}</span></td>
        <td class="num"><span class="amt">${esc(fmt(s.savings))}</span></td>
        <td class="num"><b>${s.income > 0 ? Math.round((s.savings / s.income) * 100) : 0}%</b></td>
      </tr>`).join('')}</tbody>
    </table>
  </section>`;
}

export function notFound() {
  return `<h1>Halaman tidak ditemukan</h1><p>Halaman yang dicari tidak ada. <a href="#/">Kembali ke Dashboard</a>.</p>`;
}
