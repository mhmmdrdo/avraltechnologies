/**
 * Simulasi pengalaman klien HP: buka beranda, gulir layar demi layar,
 * lalu buka halaman detail. Disimpan per-layar (bukan fullPage) supaya
 * persis seperti yang dilihat mata manusia.
 */
import puppeteer from 'puppeteer-core';
import path from 'node:path';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, '_tmp', 'ux');
const BASE = 'http://localhost:4321';

const CANDIDATES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
];
const executablePath = CANDIDATES.find((c) => existsSync(c));

await fs.mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath,
  headless: 'new',
  args: ['--disable-gpu', '--hide-scrollbars', '--font-render-hinting=none'],
});

// 1. Pengalaman beranda di HP (Lebar 390 = iPhone 14/Android umum)
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });

const t0 = Date.now();
await page.goto(BASE + '/', { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const loadMs = Date.now() - t0;

// Berapa tinggi halaman keseluruhan (berapa banyak kali harus scroll)
const metrics = await page.evaluate(() => ({
  scrollHeight: document.documentElement.scrollHeight,
  viewport: window.innerHeight,
  screens: Math.ceil(document.documentElement.scrollHeight / window.innerHeight),
  waFloatVisible: !!document.querySelector('#floating-wa-container'),
  waFloatRect: document.querySelector('#floating-wa-container')?.getBoundingClientRect().toJSON(),
  waLinks: [...document.querySelectorAll('[data-wa]')].map((a) => ({
    source: a.dataset.waSource,
    text: a.innerText.trim().replace(/\s+/g, ' ').slice(0, 45),
    href: a.href.slice(0, 80),
  })),
  // apakah ada link WA yang pesannya kosong (tidak ter-prefill)
  waWithoutPrefill: [...document.querySelectorAll('a[href*="wa.me"]')]
    .filter((a) => !a.href.includes('?text='))
    .map((a) => a.innerText.trim().replace(/\s+/g, ' ').slice(0, 45)),
}));

console.log(`load ${loadMs}ms | tinggi ${metrics.scrollHeight}px = ${metrics.screens} layar HP`);
console.log('tombol WA mengambang:', metrics.waFloatVisible, JSON.stringify(metrics.waFloatRect));
console.log('total link WA:', metrics.waLinks.length, '| tanpa pesan prefilled:', metrics.waWithoutPrefill.length);
console.log(JSON.stringify(metrics.waLinks, null, 1));

// Gulir layar demi layar, tangkap tiap layar + posisi scroll
const screens = metrics.screens;
for (let i = 0; i < screens; i++) {
  const y = i * 844;
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
  await new Promise((r) => setTimeout(r, 700));
  await page.screenshot({ path: path.join(OUT, `hp-l${String(i + 1).padStart(2, '0')}.png`) });
}

// 2. Buka halaman detail dari kartu project (simulasi klik)
await page.evaluate(() => window.scrollTo(0, 0));
const detailHref = await page.evaluate(() => {
  const link = document.querySelector('a[href^="/project/"]');
  return link ? link.getAttribute('href') : null;
});
console.log('kartu project pertama mengarah ke:', detailHref);

if (detailHref) {
  await page.goto(BASE + detailHref, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const d = await page.evaluate(() => ({
    scrollHeight: document.documentElement.scrollHeight,
    screens: Math.ceil(document.documentElement.scrollHeight / window.innerHeight),
    waWithoutPrefill: [...document.querySelectorAll('a[href*="wa.me"]')]
      .filter((a) => !a.href.includes('?text='))
      .map((a) => a.innerText.trim().replace(/\s+/g, ' ').slice(0, 45)),
    waCount: [...document.querySelectorAll('a[href*="wa.me"]')].length,
    videoPresent: !!document.querySelector('video'),
  }));
  console.log(`detail: ${d.screens} layar | WA: ${d.waCount} link, tanpa prefill: ${d.waWithoutPrefill.length} | video: ${d.videoPresent}`);
  console.log('detail tanpa prefill:', JSON.stringify(d.waWithoutPrefill));
  for (let i = 0; i < d.screens; i++) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), i * 844);
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(OUT, `detail-l${String(i + 1).padStart(2, '0')}.png`) });
  }
}

await browser.close();
console.log('-> _tmp/ux');