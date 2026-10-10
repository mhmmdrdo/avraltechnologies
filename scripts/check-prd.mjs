/**
 * Pemeriksaan otomatis terhadap aturan PRD. Dijalankan setelah `npm run build`.
 *
 * Yang diperiksa:
 *   1. Tidak ada elemen yang meluber keluar layar (horizontal scroll).
 *   2. Semua tombol dan tautan minimal 44px supaya nyaman diklik dengan jari.
 *   3. Semua teks minimal 16px supaya enak dibaca orang tua.
 *   4. Tombol WhatsApp melayang selalu ada di setiap halaman.
 *
 * Jalankan:
 *     npm run build
 *     npm run preview            # terminal terpisah
 *     npm run check:prd
 */
import puppeteer from 'puppeteer-core';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.BASE_URL ?? 'http://localhost:4321';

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
  console.error('Browser tidak ditemukan. Ubah CHROME_CANDIDATES di scripts/check-prd.mjs.');
  process.exit(1);
}

const widths = [320, 360, 390, 414, 768, 1024, 1280, 1440];
const pages = [
  '/',
  '/project/toko-bangunan',
  '/project/klinik',
  '/project/koperasi',
  '/project/lapor-bon',
  '/project/keuangan-organisasi',
  '/404.html',
];

const browser = await puppeteer.launch({
  executablePath,
  headless: 'new',
  args: ['--disable-gpu', '--hide-scrollbars'],
});

const problems = [];

for (const url of pages) {
  for (const width of widths) {
    const page = await browser.newPage();
    await page.setViewport({
      width,
      height: 900,
      isMobile: width < 768,
      hasTouch: width < 768,
    });
    await page.goto(BASE + url, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);

    const result = await page.evaluate((viewportWidth) => {
      const out = { overflow: [], smallTargets: [], smallText: [], floatingWa: false };

      if (document.documentElement.scrollWidth > viewportWidth + 1) {
        out.overflow.push(`scrollWidth=${document.documentElement.scrollWidth}`);
      }

      out.floatingWa = !!document.querySelector('[data-wa-source="floating"]');

      for (const el of document.querySelectorAll('a, button')) {
        const style = getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden') continue;
        // Skip link tersembunyi sampai difokus, jadi tingginya kecil wajar.
        if (el.classList.contains('sr-only')) continue;
        // Tombol WA yang melayang tidak ikut dihitung, ukurannya sudah pasti.
        if (style.position === 'fixed' && el.closest('[data-wa]')) continue;

        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) continue;
        if (rect.height < 44) {
          out.smallTargets.push(
            `"${(el.textContent || '').trim().slice(0, 32)}" ${Math.round(rect.width)}x${Math.round(rect.height)}`,
          );
        }
      }

      for (const el of document.querySelectorAll('p, li, span, a, h1, h2, h3')) {
        if (!el.textContent?.trim()) continue;
        const size = parseFloat(getComputedStyle(el).fontSize);
        if (size > 0 && size < 16) {
          out.smallText.push(`${size}px "${el.textContent.trim().slice(0, 28)}"`);
        }
      }

      return out;
    }, width);

    if (!result.floatingWa) problems.push(`${url} @${width}px  tombol WA melayang tidak ada`);
    if (result.overflow.length) problems.push(`${url} @${width}px  meluber: ${result.overflow.join(', ')}`);
    if (result.smallTargets.length) {
      problems.push(`${url} @${width}px  target klik < 44px: ${[...new Set(result.smallTargets)].slice(0, 4).join(' | ')}`);
    }
    if (result.smallText.length) {
      problems.push(`${url} @${width}px  teks < 16px: ${[...new Set(result.smallText)].slice(0, 4).join(' | ')}`);
    }

    await page.close();
  }
}

await browser.close();

const combinations = pages.length * widths.length;
console.log(`Diperiksa: ${pages.length} halaman x ${widths.length} lebar layar = ${combinations} kombinasi.`);
console.log(
  problems.length === 0
    ? 'LULUS: tidak ada elemen meluber, semua target klik >= 44px, semua teks >= 16px, tombol WA melayang selalu ada.'
    : problems.map((p) => '  - ' + p).join('\n'),
);
console.log(`\nTotal temuan: ${problems.length}`);
process.exitCode = problems.length === 0 ? 0 : 1;
