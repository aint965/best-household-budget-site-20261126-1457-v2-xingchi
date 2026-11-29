// Rumah Wijaya — app: routing, month picker, forms and every control's behaviour.
// Routes: #/ dashboard · #/transactions · #/budgets · #/bills · #/goals · #/reports
// window.__shotReady is false while a page renders and true once it is on screen.

import { MONTHS, MONTH_LABEL, CATEGORIES, catById, loadState, saveState, resetState, fmt } from './data.js';
import { dashboard, transactionsView, budgetsView, billsView, goalsView, reportsView, notFound, esc } from './views.js';

let state = loadState();
let filters = { category: '', q: '' };
const view = document.getElementById('view');
const monthSelect = document.getElementById('monthSelect');
const modalRoot = document.getElementById('modalRoot');

monthSelect.innerHTML = MONTHS.map((m) => `<option value="${m}" ${m === state.month ? 'selected' : ''}>${MONTH_LABEL[m]}</option>`).join('');
monthSelect.addEventListener('change', () => { state.month = monthSelect.value; saveState(state); render(); });

function route() {
  const h = location.hash || '#/';
  if (h.startsWith('#/transactions')) return 'transactions';
  if (h.startsWith('#/budgets')) return 'budgets';
  if (h.startsWith('#/bills')) return 'bills';
  if (h.startsWith('#/goals')) return 'goals';
  if (h.startsWith('#/reports')) return 'reports';
  return 'dashboard';
}

const TITLES = {
  dashboard: 'Rumah Wijaya — Anggaran Keluarga',
  transactions: 'Transaksi | Rumah Wijaya',
  budgets: 'Anggaran | Rumah Wijaya',
  bills: 'Tagihan | Rumah Wijaya',
  goals: 'Tabungan | Rumah Wijaya',
  reports: 'Laporan | Rumah Wijaya',
};

function render() {
  window.__shotReady = false;
  const r = route();
  document.title = TITLES[r] || TITLES.dashboard;
  document.querySelectorAll('.mainnav a').forEach((a) => a.classList.toggle('active', a.dataset.nav === r));
  if (monthSelect.value !== state.month) monthSelect.value = state.month;
  if (r === 'transactions') view.innerHTML = transactionsView(state, filters);
  else if (r === 'budgets') view.innerHTML = budgetsView(state);
  else if (r === 'bills') view.innerHTML = billsView(state);
  else if (r === 'goals') view.innerHTML = goalsView(state);
  else if (r === 'reports') view.innerHTML = reportsView(state);
  else view.innerHTML = dashboard(state);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);

// ---------- modal helpers ----------
function openModal(html) {
  modalRoot.innerHTML = `<div class="modal-back" data-close-modal><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;
  const first = modalRoot.querySelector('input, select, textarea, button');
  if (first) first.focus();
}
function closeModal() { modalRoot.innerHTML = ''; }
modalRoot.addEventListener('click', (e) => {
  if (e.target.hasAttribute('data-close-modal') || e.target.closest('[data-close-modal-btn]')) closeModal();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

function txForm(tx) {
  const isNew = !tx;
  const t = tx || { date: state.month + '-28', description: '', category: 'belanja', amount: -100000 };
  const kind = t.amount >= 0 ? 'income' : 'expense';
  const abs = Math.abs(t.amount);
  const catOpts = CATEGORIES.map((c) => `<option value="${c.id}" ${c.id === t.category ? 'selected' : ''}>${esc(c.label)}</option>`).join('');
  openModal(`<h2>${isNew ? 'Tambah transaksi' : 'Ubah transaksi'}</h2>
    <form id="txForm">
      <div class="form-grid">
        <label class="f"><span>Deskripsi</span><input name="description" required maxlength="80" value="${esc(t.description)}" placeholder="cth: Belanja mingguan — pasar"></label>
        <label class="f"><span>Tanggal</span><input name="date" type="date" required value="${esc(t.date)}"></label>
        <label class="f"><span>Kategori</span><select name="category">${catOpts}</select></label>
        <label class="f"><span>Jenis</span><select name="kind"><option value="expense" ${kind === 'expense' ? 'selected' : ''}>Uang keluar</option><option value="income" ${kind === 'income' ? 'selected' : ''}>Uang masuk</option></select></label>
        <label class="f full"><span>Jumlah (Rp)</span><input name="amount" type="number" min="1000" step="1000" required value="${abs}"></label>
      </div>
      <div class="modal-actions">
        <button class="btn" type="button" data-close-modal-btn>Batal</button>
        <button class="btn btn-green" type="submit">${isNew ? 'Simpan transaksi' : 'Simpan perubahan'}</button>
      </div>
    </form>`);
  document.getElementById('txForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const amt = Math.max(0, Number(fd.get('amount')) || 0);
    const signed = fd.get('kind') === 'income' ? amt : -amt;
    const rec = {
      id: tx ? tx.id : 't' + Date.now().toString(36),
      date: String(fd.get('date')),
      description: String(fd.get('description')).trim(),
      category: String(fd.get('category')),
      amount: signed,
    };
    if (tx) {
      const i = state.transactions.findIndex((x) => x.id === tx.id);
      if (i >= 0) state.transactions[i] = rec;
    } else {
      state.transactions.push(rec);
    }
    state.month = rec.date.slice(0, 7);
    saveState(state); closeModal(); render();
  });
}

function budgetForm(category) {
  const b = state.budgets.find((x) => x.category === category);
  if (!b) return;
  openModal(`<h2>Ubah target — ${esc(catById(category).label)}</h2>
    <form id="budgetForm">
      <label class="f"><span>Target bulanan (Rp)</span><input name="target" type="number" min="0" step="50000" required value="${b.target}"></label>
      <p class="muted">Target baru langsung mengubah bilah progres di halaman Anggaran, Dashboard, dan Laporan.</p>
      <div class="modal-actions">
        <button class="btn" type="button" data-close-modal-btn>Batal</button>
        <button class="btn btn-green" type="submit">Simpan target</button>
      </div>
    </form>`);
  document.getElementById('budgetForm').addEventListener('submit', (e) => {
    e.preventDefault();
    b.target = Math.max(0, Number(new FormData(e.target).get('target')) || 0);
    saveState(state); closeModal(); render();
  });
}

function goalAddForm(id) {
  const g = state.goals.find((x) => x.id === id);
  if (!g) return;
  openModal(`<h2>Tambah uang — ${esc(g.name)}</h2>
    <form id="goalAddForm">
      <label class="f"><span>Jumlah yang ditabung (Rp)</span><input name="amount" type="number" min="1000" step="1000" required value="250000"></label>
      <p class="muted">Terkumpul sekarang: <b>${fmt(g.saved)}</b> dari ${fmt(g.target)}.</p>
      <div class="modal-actions">
        <button class="btn" type="button" data-close-modal-btn>Batal</button>
        <button class="btn btn-green" type="submit">Tambah ke tabungan</button>
      </div>
    </form>`);
  document.getElementById('goalAddForm').addEventListener('submit', (e) => {
    e.preventDefault();
    g.saved = Math.min(g.target, g.saved + Math.max(0, Number(new FormData(e.target).get('amount')) || 0));
    saveState(state); closeModal(); render();
  });
}

function goalNewForm() {
  openModal(`<h2>Buat tujuan tabungan baru</h2>
    <form id="goalNewForm">
      <div class="form-grid">
        <label class="f"><span>Nama tujuan</span><input name="name" required maxlength="60" placeholder="cth: DP rumah pertama"></label>
        <label class="f"><span>Target (Rp)</span><input name="target" type="number" min="100000" step="100000" required value="10000000"></label>
        <label class="f full"><span>Kenapa tujuan ini penting? (opsional)</span><input name="note" maxlength="120" placeholder="cth: Supaya tidak lagi menyewa"></label>
      </div>
      <div class="modal-actions">
        <button class="btn" type="button" data-close-modal-btn>Batal</button>
        <button class="btn btn-green" type="submit">Buat tujuan</button>
      </div>
    </form>`);
  document.getElementById('goalNewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.goals.push({
      id: 'g' + Date.now().toString(36),
      name: String(fd.get('name')).trim(),
      target: Math.max(0, Number(fd.get('target')) || 0),
      saved: 0,
      note: String(fd.get('note')).trim() || 'Tujuan baru keluarga Wijaya.',
    });
    saveState(state); closeModal(); render();
  });
}

function billNewForm() {
  openModal(`<h2>Tambah tagihan rutin</h2>
    <form id="billNewForm">
      <div class="form-grid">
        <label class="f"><span>Nama tagihan</span><input name="name" required maxlength="60" placeholder="cth: Langganan air galon"></label>
        <label class="f"><span>Jumlah per bulan (Rp)</span><input name="amount" type="number" min="1000" step="1000" required value="100000"></label>
        <label class="f"><span>Jatuh tempo (tanggal)</span><input name="dueDay" type="number" min="1" max="28" required value="10"></label>
        <label class="f"><span>Catatan</span><input name="note" maxlength="80" placeholder="cth: Dibayar tiap awal bulan"></label>
      </div>
      <div class="modal-actions">
        <button class="btn" type="button" data-close-modal-btn>Batal</button>
        <button class="btn btn-green" type="submit">Tambah tagihan</button>
      </div>
    </form>`);
  document.getElementById('billNewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.bills.push({
      id: 'b' + Date.now().toString(36),
      name: String(fd.get('name')).trim(),
      amount: Math.max(0, Number(fd.get('amount')) || 0),
      dueDay: Math.min(28, Math.max(1, Number(fd.get('dueDay')) || 10)),
      paid: false,
      note: String(fd.get('note')).trim() || 'Tagihan rutin keluarga.',
    });
    saveState(state); closeModal(); render();
  });
}

// ---------- delegated clicks ----------
document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('#addQuick, [data-open-add]');
  if (addBtn) { txForm(null); return; }
  const editTx = e.target.closest('[data-edit-tx]');
  if (editTx) {
    const tx = state.transactions.find((x) => x.id === editTx.dataset.editTx);
    if (tx) txForm(tx);
    return;
  }
  const delTx = e.target.closest('[data-del-tx]');
  if (delTx) {
    const tx = state.transactions.find((x) => x.id === delTx.dataset.delTx);
    if (tx && window.confirm(`Hapus transaksi "${tx.description}" (${fmt(tx.amount)})?`)) {
      state.transactions = state.transactions.filter((x) => x.id !== tx.id);
      saveState(state); render();
    }
    return;
  }
  const editB = e.target.closest('[data-edit-budget]');
  if (editB) { budgetForm(editB.dataset.editBudget); return; }
  const addG = e.target.closest('[data-add-goal]');
  if (addG) { goalAddForm(addG.dataset.addGoal); return; }
  const newG = e.target.closest('[data-open-goal]');
  if (newG) { goalNewForm(); return; }
  const newB = e.target.closest('[data-open-bill]');
  if (newB) { billNewForm(); return; }
  const applyF = e.target.closest('[data-apply-filters]');
  if (applyF) {
    filters.category = document.getElementById('fCat') ? document.getElementById('fCat').value : '';
    filters.q = document.getElementById('fSearch') ? document.getElementById('fSearch').value.trim() : '';
    render();
    return;
  }
  const clearF = e.target.closest('[data-clear-filters]');
  if (clearF) { filters = { category: '', q: '' }; render(); }
});

// bill paid toggles (change event, not click)
document.addEventListener('change', (e) => {
  const t = e.target.closest('[data-bill-toggle]');
  if (!t) return;
  const b = state.bills.find((x) => x.id === t.dataset.billToggle);
  if (!b) return;
  b.paid = t.checked;
  saveState(state); render();
});

// reset link for testing / fresh start, reachable as ?reset=1
if (new URLSearchParams(location.search).get('reset') === '1') {
  state = resetState();
  history.replaceState(null, '', location.pathname + location.hash);
}

render();
