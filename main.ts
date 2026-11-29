// Rumah Wijaya — program penyerahan entry (Node 22, hanya standard library).
//
// Situsnya tinggal di folder app/ di samping file ini: file statis tanpa build step
// (index.html + CSS + modul ES + data), semuanya bekerja offline tanpa network.
// Tugas program ini: menyalin app/ dan screenshots/ ke direktori keluaran lalu
// menulis dossier.json di sana, memakai pustaka make.fun yang divendor di
// vendor/makefun-frontend.ts (file itu jangan diubah — scorer membandingkan
// dossier dengan hasil pustaka yang sama, byte per byte).
//
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Untuk melihat situsnya secara lokal: node serve.ts lalu buka http://localhost:8080.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(from, to) {
  // Salin bersih: hapus dulu isi lama supaya file yang sudah dihapus di repo
  // tidak tertinggal di keluaran dan membuat dua run berbeda hasilnya.
  if (existsSync(to)) rmSync(to, { recursive: true, force: true });
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

copyTree(join(repoRoot, 'app'), join(outputDir, 'app'));
if (existsSync(join(repoRoot, 'screenshots'))) {
  copyTree(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'));
} else {
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
}

// Batas-batas gate (lihat RULES.txt): dossier memuat teks sumber sampai 160 KiB,
// maksimal 4 screenshot @ 256 KiB, app/ maksimal 993 entri dan 16 MiB.
const dossierText = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossierText);
