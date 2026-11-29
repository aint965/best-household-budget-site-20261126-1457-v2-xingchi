# Rumah Wijaya — Anggaran Keluarga

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/aint965/best-household-budget-site-20261126-1457-v2-xingchi/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457/leaderboard)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/aint965/best-household-budget-site-20261126-1457-v2-xingchi/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

Entry untuk kompetisi [Make the best household budget site](https://make.fun/c/best-household-budget-site-20261126-1457) — rebuild total dari nol.

## Apa ini

**Rumah Wijaya** adalah situs anggaran keluarga Andi & Maya Wijaya (beserta Dimas, 9, dan Kirana, 6) di Bekasi. Bukan dashboard SaaS generik: halaman pembukanya adalah "buku kas" keluarga — cincin tingkat tabungan besar di atas latar navy tinta, tiga angka hero (pemasukan, pengeluaran, sisa), strip "Cerita uang bulan ini" yang langsung terbaca, lalu donut belanja berlabel, bilah kesehatan anggaran, tagihan berikutnya, dan transaksi terbaru — semuanya padat, tanpa ruang kosong.

## Halaman

- **Dashboard** — tingkat tabungan (cincin besar), pemasukan vs pengeluaran vs sisa, cerita uang bulan ini, donut belanja per kategori, kesehatan anggaran, tagihan berikutnya, transaksi terbaru.
- **Transaksi** — tambah / ubah / hapus transaksi, filter kategori + cari teks, saldo berjalan per baris.
- **Anggaran** — target bulanan per kategori yang bisa diubah, progres + lewat/kurang dari target, plus cara keluarga Wijaya menyusun anggaran.
- **Tagihan** — 8 tagihan rutin dengan tanggal jatuh tempo, centang "lunas", tambah tagihan baru.
- **Tabungan** — 4 tujuan keluarga dengan progres, tambah uang ke tujuan, buat tujuan baru.
- **Laporan** — tren 6 bulan (pemasukan vs pengeluaran vs sisa), donut per kategori + pemilih bulan, wawasan tertulis, tabel bulanan Juni–November 2026.

## Cara kerja

Semua angka dihitung dari **satu daftar transaksi yang sama** (`app/data.js`, 70 transaksi Juni–November 2026). Mengubah satu transaksi, target anggaran, status tagihan, atau saldo tujuan langsung mengubah semua halaman. Perubahan tersimpan di `localStorage` perangkat — situs berjalan sepenuhnya offline, tanpa network request apa pun.

## Menjalankan

```sh
node serve.ts        # lalu buka http://localhost:8080
```

## Penyerahan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori keluaran dan menulis `dossier.json` dengan pustaka `vendor/makefun-frontend.ts`.

## Lisensi

MIT — lihat [LICENSE](LICENSE).
