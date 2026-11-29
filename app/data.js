// Rumah Wijaya — data: one list of transactions is the single source of truth.
// Budgets, bills and goals live beside it; every figure on every page is computed
// from these lists, so an edit in one place moves every total. Saved to localStorage.

export const FAMILY = {
  name: 'Rumah Wijaya',
  members: 'Andi & Maya Wijaya, Dimas (9) dan Kirana (6)',
  home: 'Bekasi, Jawa Barat',
  month: '2026-11',
};

export const MONTHS = ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'];

export const MONTH_LABEL = {
  '2026-06': 'Juni 2026', '2026-07': 'Juli 2026', '2026-08': 'Agustus 2026',
  '2026-09': 'September 2026', '2026-10': 'Oktober 2026', '2026-11': 'November 2026',
};

export const CATEGORIES = [
  { id: 'gaji', label: 'Gaji & pemasukan', color: '#009e60', kind: 'income' },
  { id: 'freelance', label: 'Freelance & sampingan', color: '#0a7ea8', kind: 'income' },
  { id: 'belanja', label: 'Belanja harian', color: '#ffb000', kind: 'expense' },
  { id: 'makan', label: 'Makan & jajan', color: '#e8590c', kind: 'expense' },
  { id: 'transport', label: 'Transport & bensin', color: '#7048e8', kind: 'expense' },
  { id: 'tagihan', label: 'Tagihan rumah', color: '#0a1e3c', kind: 'expense' },
  { id: 'sekolah', label: 'Sekolah anak', color: '#d6336c', kind: 'expense' },
  { id: 'hiburan', label: 'Hiburan & langganan', color: '#2f9e44', kind: 'expense' },
  { id: 'kesehatan', label: 'Kesehatan', color: '#c2255c', kind: 'expense' },
  { id: 'tabungan', label: 'Tabungan & investasi', color: '#1971c2', kind: 'expense' },
];

export const catById = (id) => CATEGORIES.find((c) => c.id === id) || CATEGORIES[2];

export const BUDGETS_SEED = [
  { category: 'belanja', target: 3200000 },
  { category: 'makan', target: 1800000 },
  { category: 'transport', target: 1200000 },
  { category: 'tagihan', target: 2400000 },
  { category: 'sekolah', target: 2100000 },
  { category: 'hiburan', target: 600000 },
  { category: 'kesehatan', target: 500000 },
  { category: 'tabungan', target: 3000000 },
];

export const BILLS_SEED = [
  { id: 'b1', name: 'Listrik PLN', amount: 685000, dueDay: 5, paid: true, note: 'Token + tagihan pascabayar' },
  { id: 'b2', name: 'Air PDAM', amount: 212000, dueDay: 10, paid: true, note: 'Meteran rumah' },
  { id: 'b3', name: 'Internet & TV kabel', amount: 389000, dueDay: 12, paid: true, note: 'Paket 100 Mbps' },
  { id: 'b4', name: 'SPP Dimas & Kirana', amount: 1450000, dueDay: 7, paid: true, note: 'Dibayar tiap awal bulan' },
  { id: 'b5', name: 'Cicilan motor', amount: 1125000, dueDay: 20, paid: false, note: 'Sisa 14 bulan lagi' },
  { id: 'b6', name: 'Asuransi kesehatan', amount: 540000, dueDay: 25, paid: false, note: 'Premi keluarga' },
  { id: 'b7', name: 'Iuran RT & keamanan', amount: 150000, dueDay: 15, paid: false, note: 'Termasuk sampah' },
  { id: 'b8', name: 'Langganan streaming', amount: 99000, dueDay: 28, paid: false, note: 'Film keluarga tiap Jumat' },
];

export const GOALS_SEED = [
  { id: 'g1', name: 'Dana darurat 6 bulan', target: 30000000, saved: 18400000, note: 'Untuk jaga-jaga kalau ada yang sakit atau motor rusak.' },
  { id: 'g2', name: 'Liburan keluarga ke Yogyakarta', target: 8000000, saved: 5250000, note: 'Berangkat saat libur sekolah Juni — kereta + homestay.' },
  { id: 'g3', name: 'Renovasi dapur', target: 15000000, saved: 4300000, note: 'Ganti meja dapur dan tambah rak, dikerjakan bertahap.' },
  { id: 'g4', name: 'Laptop untuk Dimas', target: 6500000, saved: 2750000, note: 'Untuk tugas sekolah dan belajar coding dasar.' },
];

// id, date, description, category, amount (>0 = money in, <0 = money out)
export const TRANSACTIONS_SEED = [
  // --- November 2026 (bulan berjalan) ---
  { id: 't01', date: '2026-11-01', description: 'Gaji Andi — PT Sinar Logistik', category: 'gaji', amount: 9800000 },
  { id: 't02', date: '2026-11-01', description: 'Gaji Maya — toko online', category: 'gaji', amount: 4200000 },
  { id: 't03', date: '2026-11-02', description: 'Belanja mingguan — pasar & supermarket', category: 'belanja', amount: -742000 },
  { id: 't04', date: '2026-11-03', description: 'Bensin motor (2x isi)', category: 'transport', amount: -120000 },
  { id: 't05', date: '2026-11-04', description: 'Makan malam keluarga — warteg langganan', category: 'makan', amount: -86000 },
  { id: 't06', date: '2026-11-05', description: 'Listrik PLN', category: 'tagihan', amount: -685000 },
  { id: 't07', date: '2026-11-06', description: 'Jajan sekolah Dimas & Kirana', category: 'makan', amount: -45000 },
  { id: 't08', date: '2026-11-07', description: 'SPP Dimas & Kirana', category: 'sekolah', amount: -1450000 },
  { id: 't09', date: '2026-11-08', description: 'Desain logo — freelance Maya', category: 'freelance', amount: 850000 },
  { id: 't10', date: '2026-11-09', description: 'Belanja mingguan — sayur, ayam, telur', category: 'belanja', amount: -689000 },
  { id: 't11', date: '2026-11-10', description: 'Air PDAM', category: 'tagihan', amount: -212000 },
  { id: 't12', date: '2026-11-11', description: 'Buku & alat tulis Kirana', category: 'sekolah', amount: -187000 },
  { id: 't13', date: '2026-11-12', description: 'Internet & TV kabel', category: 'tagihan', amount: -389000 },
  { id: 't14', date: '2026-11-13', description: 'Ojek online — antar jemput anak', category: 'transport', amount: -96000 },
  { id: 't15', date: '2026-11-14', description: 'Makan siang keluarga — akhir pekan', category: 'makan', amount: -214000 },
  { id: 't16', date: '2026-11-15', description: 'Setor ke dana darurat', category: 'tabungan', amount: -1000000 },
  { id: 't17', date: '2026-11-16', description: 'Belanja mingguan — kebutuhan dapur', category: 'belanja', amount: -623000 },
  { id: 't18', date: '2026-11-17', description: 'Periksa gigi Kirana', category: 'kesehatan', amount: -175000 },
  { id: 't19', date: '2026-11-18', description: 'Bensin motor + tol', category: 'transport', amount: -148000 },
  { id: 't20', date: '2026-11-19', description: 'Langganan streaming keluarga', category: 'hiburan', amount: -99000 },
  { id: 't21', date: '2026-11-20', description: 'Jasa antar paket — freelance Andi', category: 'freelance', amount: 420000 },
  { id: 't22', date: '2026-11-21', description: 'Makan malam — ulang tahun Maya', category: 'makan', amount: -328000 },
  { id: 't71', date: '2026-11-22', description: 'Makan malam ulang tahun Maya — restoran keluarga besar', category: 'makan', amount: -1150000 },
  { id: 't23', date: '2026-11-22', description: 'Belanja mingguan — stok akhir bulan', category: 'belanja', amount: -598000 },
  { id: 't24', date: '2026-11-23', description: 'Les renang Dimas', category: 'sekolah', amount: -250000 },
  { id: 't25', date: '2026-11-24', description: 'Setor tabungan liburan', category: 'tabungan', amount: -500000 },
  { id: 't26', date: '2026-11-25', description: 'Obat & vitamin keluarga', category: 'kesehatan', amount: -132000 },
  { id: 't27', date: '2026-11-26', description: 'Nonton bioskop keluarga', category: 'hiburan', amount: -186000 },
  { id: 't28', date: '2026-11-27', description: 'Bensin motor', category: 'transport', amount: -60000 },
  // --- Oktober 2026 ---
  { id: 't29', date: '2026-10-01', description: 'Gaji Andi — PT Sinar Logistik', category: 'gaji', amount: 9800000 },
  { id: 't30', date: '2026-10-01', description: 'Gaji Maya — toko online', category: 'gaji', amount: 4200000 },
  { id: 't31', date: '2026-10-05', description: 'Belanja bulanan Oktober', category: 'belanja', amount: -2980000 },
  { id: 't32', date: '2026-10-08', description: 'Tagihan rumah Oktober', category: 'tagihan', amount: -2124000 },
  { id: 't33', date: '2026-10-12', description: 'Sekolah anak Oktober', category: 'sekolah', amount: -1985000 },
  { id: 't34', date: '2026-10-15', description: 'Makan & jajan Oktober', category: 'makan', amount: -1540000 },
  { id: 't35', date: '2026-10-18', description: 'Transport Oktober', category: 'transport', amount: -980000 },
  { id: 't36', date: '2026-10-20', description: 'Freelance Maya', category: 'freelance', amount: 1100000 },
  { id: 't37', date: '2026-10-22', description: 'Tabungan Oktober', category: 'tabungan', amount: -1500000 },
  { id: 't38', date: '2026-10-25', description: 'Hiburan & kesehatan Oktober', category: 'hiburan', amount: -640000 },
  // --- September 2026 ---
  { id: 't39', date: '2026-09-01', description: 'Gaji keluarga September', category: 'gaji', amount: 14000000 },
  { id: 't40', date: '2026-09-06', description: 'Belanja bulanan September', category: 'belanja', amount: -3120000 },
  { id: 't41', date: '2026-09-09', description: 'Tagihan rumah September', category: 'tagihan', amount: -2280000 },
  { id: 't42', date: '2026-09-12', description: 'Sekolah anak September', category: 'sekolah', amount: -1870000 },
  { id: 't43', date: '2026-09-15', description: 'Makan & jajan September', category: 'makan', amount: -1690000 },
  { id: 't44', date: '2026-09-18', description: 'Transport September', category: 'transport', amount: -1050000 },
  { id: 't45', date: '2026-09-21', description: 'Freelance September', category: 'freelance', amount: 760000 },
  { id: 't46', date: '2026-09-24', description: 'Tabungan September', category: 'tabungan', amount: -1200000 },
  // --- Agustus 2026 ---
  { id: 't47', date: '2026-08-01', description: 'Gaji keluarga Agustus', category: 'gaji', amount: 14000000 },
  { id: 't48', date: '2026-08-07', description: 'Belanja bulanan Agustus', category: 'belanja', amount: -2950000 },
  { id: 't49', date: '2026-08-10', description: 'Tagihan rumah Agustus', category: 'tagihan', amount: -2190000 },
  { id: 't50', date: '2026-08-13', description: 'Sekolah anak Agustus', category: 'sekolah', amount: -1760000 },
  { id: 't51', date: '2026-08-16', description: 'Makan & jajan Agustus', category: 'makan', amount: -1420000 },
  { id: 't52', date: '2026-08-19', description: 'Transport Agustus', category: 'transport', amount: -920000 },
  { id: 't53', date: '2026-08-22', description: 'Freelance Agustus', category: 'freelance', amount: 980000 },
  { id: 't54', date: '2026-08-25', description: 'Tabungan Agustus', category: 'tabungan', amount: -1800000 },
  // --- Juli 2026 ---
  { id: 't55', date: '2026-07-01', description: 'Gaji keluarga Juli', category: 'gaji', amount: 14000000 },
  { id: 't56', date: '2026-07-08', description: 'Belanja bulanan Juli', category: 'belanja', amount: -3010000 },
  { id: 't57', date: '2026-07-11', description: 'Tagihan rumah Juli', category: 'tagihan', amount: -2310000 },
  { id: 't58', date: '2026-07-14', description: 'Sekolah anak Juli', category: 'sekolah', amount: -2010000 },
  { id: 't59', date: '2026-07-17', description: 'Makan & jajan Juli', category: 'makan', amount: -1580000 },
  { id: 't60', date: '2026-07-20', description: 'Transport Juli', category: 'transport', amount: -1010000 },
  { id: 't61', date: '2026-07-23', description: 'Freelance Juli', category: 'freelance', amount: 640000 },
  { id: 't62', date: '2026-07-26', description: 'Tabungan Juli', category: 'tabungan', amount: -1000000 },
  // --- Juni 2026 ---
  { id: 't63', date: '2026-06-01', description: 'Gaji keluarga Juni', category: 'gaji', amount: 14000000 },
  { id: 't64', date: '2026-06-08', description: 'Belanja bulanan Juni', category: 'belanja', amount: -2890000 },
  { id: 't65', date: '2026-06-11', description: 'Tagihan rumah Juni', category: 'tagihan', amount: -2250000 },
  { id: 't66', date: '2026-06-14', description: 'Sekolah anak Juni', category: 'sekolah', amount: -1740000 },
  { id: 't67', date: '2026-06-17', description: 'Makan & jajan Juni', category: 'makan', amount: -1490000 },
  { id: 't68', date: '2026-06-20', description: 'Transport Juni', category: 'transport', amount: -990000 },
  { id: 't69', date: '2026-06-23', description: 'Freelance Juni', category: 'freelance', amount: 820000 },
  { id: 't70', date: '2026-06-26', description: 'Tabungan Juni', category: 'tabungan', amount: -1300000 },
];

const KEY = 'rumah-wijaya-v1';

function freshState() {
  return {
    transactions: TRANSACTIONS_SEED.map((t) => ({ ...t })),
    budgets: BUDGETS_SEED.map((b) => ({ ...b })),
    bills: BILLS_SEED.map((b) => ({ ...b })),
    goals: GOALS_SEED.map((g) => ({ ...g })),
    month: FAMILY.month,
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return freshState();
    const s = JSON.parse(raw);
    if (!Array.isArray(s.transactions) || !Array.isArray(s.budgets)) return freshState();
    return { ...freshState(), ...s, month: s.month || FAMILY.month };
  } catch (e) {
    return freshState();
  }
}

export function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage penuh: tetap tampil */ }
}

export function resetState() {
  try { localStorage.removeItem(KEY); } catch (e) { /* abaikan */ }
  return freshState();
}

// ---------- derived figures: everything from the one transaction list ----------
export const fmt = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');
export const fmtSigned = (n) => (n < 0 ? '−Rp ' : '+Rp ') + Math.abs(Math.round(n)).toLocaleString('id-ID');
export const fmtShort = (n) => {
  const a = Math.abs(n);
  if (a >= 1000000) return 'Rp ' + (n / 1000000).toFixed(1).replace('.', ',') + ' jt';
  if (a >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return fmt(n);
};
export const fmtDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][m - 1]} ${y}`;
};

export function monthOf(date) { return String(date).slice(0, 7); }

export function monthTotals(state, month) {
  const list = state.transactions.filter((t) => monthOf(t.date) === month);
  let income = 0, spending = 0;
  for (const t of list) { if (t.amount > 0) income += t.amount; else spending += -t.amount; }
  const savings = income - spending;
  const rate = income > 0 ? Math.round((savings / income) * 100) : 0;
  return { list, income, spending, savings, rate, count: list.length };
}

export function spendByCategory(state, month) {
  const out = {};
  for (const t of state.transactions) {
    if (monthOf(t.date) === month && t.amount < 0 && t.category !== 'tabungan') {
      out[t.category] = (out[t.category] || 0) + -t.amount;
    }
  }
  return out;
}

export function budgetStatus(state, month) {
  return state.budgets.map((b) => {
    const spent = state.transactions
      .filter((t) => monthOf(t.date) === month && t.category === b.category && t.amount < 0)
      .reduce((s, t) => s + -t.amount, 0);
    const pct = b.target > 0 ? Math.round((spent / b.target) * 100) : 0;
    return { ...b, spent, left: b.target - spent, pct, over: spent > b.target };
  });
}

export function monthlySeries(state) {
  return MONTHS.map((m) => {
    const t = monthTotals(state, m);
    return { month: m, label: MONTH_LABEL[m].replace(' 2026', ''), income: t.income, spending: t.spending, savings: t.savings };
  });
}
