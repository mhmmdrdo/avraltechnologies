/**
 * Alat bantu pengecekan tampilan: membuka website di browser sungguhan
 * pada beberapa ukuran layar HP dan desktop, lalu menyimpan tangkapan
 * layar ke _tmp/shots/.
 *
 * Jalankan dulu server lokal:
 *     npm run build && npm run preview
 * Lalu:
 *     npm run shots
 *
 * Catatan: memakai emulasi perangkat (bukan --window-size) supaya ukuran
 * layar benar-benar persis, termasuk di HP sungguhan.
 */
import puppeteer from 'puppeteer-core';
import path from 'node:path';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, '_tmp', 'shots');
const BASE = process.env.BASE_URL ?? 'http://localhost:4321';

// PerceptualCanvas -> daftar kandidat lokasi Chrome di Windows/macOS/Linux
const CHROME_CANDIDATES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];

const executablePath = CHROME_CANDIDATES.find((candidate) => existsSync(candidate));

if (!executablePath) {
  console.error(
    'Browser tidak ditemukan. Ubah variabel CHROME_CANDIDATES di scripts/screenshot.mjs.',
  );
  process.exit(1);
}

const shots = [
  { name: 'a-home-320', url: '/', width: 320, height: 720, mobile: true },
  { name: 'b-home-390', url: '/', width: 390, height: 844, mobile: true },
  { name: 'c-home-768', url: '/', width: 768, height: 1024, mobile: true },
  { name: 'd-home-1440', url: '/', width: 1440, height: 900, mobile: false },
  { name: 'e-detail-390', url: '/project/koperasi', width: 390, height: 844, mobile: true },
  { name: 'f-detail-1440', url: '/project/koperasi', width: 1440, height: 900, mobile: false },
  { name: 'g-404-390', url: '/halaman-tidak-ada', width: 390, height: 844, mobile: true },
];

await fs.mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath,
  headless: 'new',
  args: ['--disable-gpu', '--hide-scrollbars', '--font-render-hinting=none'],
});

for (const shot of shots) {
  const page = await browser.newPage();
  await page.setViewport({
    width: shot.width,
    height: shot.height,
    deviceScaleFactor: 1,
    isMobile: shot.mobile,
    hasTouch: shot.mobile,
  });
  await page.goto(BASE + shot.url, { waitUntil: 'networkidle0' });
  // Beri jeda agar font sudah selesai dimuat.
  await page.evaluate(() => document.fonts.ready);

  await page.screenshot({
    path: path.join(OUT, `${shot.name}.png`),
    fullPage: true,
  });

  // Tangkapan layar kedua hanya bagian atas layar, untuk memeriksa
  // tombol WhatsApp yang melayang dan posisi header.
  await page.screenshot({
    path: path.join(OUT, `${shot.name}-atas.png`),
    fullPage: false,
  });

  const size = await page.evaluate(() => document.documentElement.scrollWidth);
  console.log(`  ${shot.name}  viewport ${shot.width}px  scrollWidth ${size}px`);
  await page.close();
}

await browser.close();
console.log('Selesai -> _tmp/shots');
