/**
 * Mengunduh font Plus Jakarta Sans (subset latin, WOFF2) supaya bisa
 * di-host sendiri.
 *
 * Sekali saja, lalu file fontnya ikut ke repo. Setelah itu website tidak
 * lagi meminta font ke Google Fonts, sehingga lebih cepat dan tidak
 * mengirim data pengunjung ke pihak ketiga.
 *
 * Jalankan: node scripts/fetch-fonts.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FONT_DIR = path.join(ROOT, 'public', 'fonts');

const WEIGHTS = [400, 600, 700, 800];
// User-Agent moderno supaya Google Fonts mengembalikan WOFF2, bukan TTF.
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

await fs.mkdir(FONT_DIR, { recursive: true });

const url =
  'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@' +
  WEIGHTS.join(';') +
  '&display=swap';

const css = await fetch(url, { headers: { 'User-Agent': UA } }).then((r) => r.text());

// Hanya subset latin (blok terakhir pada komentar /* latin */).
const latinBlocks = css.split('/*').filter((block) => block.trim().startsWith('latin */'));

for (const weight of WEIGHTS) {
  const marker = `latin */`;
  const block = latinBlocks.find(
    (b) => b.includes(marker) && b.includes(`font-weight: ${weight};`),
  );

  if (!block) {
    console.warn(`  ! subset latin untuk weight ${weight} tidak ditemukan, dilewati`);
    continue;
  }

  const href = block.match(/url\((https:\/\/[^)]+\.woff2)\)/)?.[1];
  if (!href) continue;

  const file = path.join(FONT_DIR, `plus-jakarta-sans-${weight}.woff2`);
  const buffer = Buffer.from(
    await fetch(href, { headers: { 'User-Agent': UA } }).then((r) => r.arrayBuffer()),
  );

  await fs.writeFile(file, buffer);
  console.log(`  plus-jakarta-sans-${weight}.woff2  ${(buffer.length / 1024).toFixed(1)} KB`);
}

console.log('Selesai.');
