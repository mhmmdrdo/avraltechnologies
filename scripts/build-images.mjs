/**
 * Membuat semua aset gambar sekali jalan:
 *
 *   npm run assets:image
 *
 * Hasilnya:
 *   public/images/logo-mark.webp        - logo ikon versi gelap (header)
 *   public/images/logo-mark-light.webp  - logo ikon versi putih/transparan (footer)
 *   public/images/logo-mark.png         - 512px, untuk ikon iPhone
 *   public/images/thumb-*.webp          - thumbnail tiap project (1280x720)
 *   public/images/og-default.png        - gambar preview saat link dikirim di WA
 *   public/favicon.svg                  - ikon tab browser
 *
 * Semua gambar dibuat dari bentuk vektor, jadi tidak ada masalah
 * hak cipla foto stok dan ukurannya sangat kecil.
 */
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IMAGES = path.join(ROOT, 'public', 'images');

const BRAND = '#1E4E8C';
const BRAND_SOFT = '#E6EEF8';
const GREEN = '#0B7D4E';
const INK = '#2F3033';

const log = (msg) => console.log(`  ${msg}`);

/* ------------------------------------------------------------------ */
/* 1. Logo                                                             */
/* ------------------------------------------------------------------ */
/**
 * Potongan atas logo adalah ikon (awan + basis data), potongan bawah
 * adalah tulisan "Avral Tech" + tagline. Untuk header/footer kita hanya
 * butuh ikonnya supaya tidak dobel dengan teks.
 */
async function buildLogo() {
  const source = path.join(ROOT, 'logo.jpeg');

  // Buang tepi putih excessive di sekeliling logo.
  const trimmed = await sharp(source).trim({ threshold: 12 }).toBuffer();
  const meta = await sharp(trimmed).metadata();

  // Logo ikon menempati sekitar dua pertiga bagian atas.
  const markHeight = Math.round(meta.height * 0.66);
  const mark = await sharp(trimmed)
    .extract({ left: 0, top: 0, width: meta.width, height: markHeight })
    .resize({ height: 256 })
    .png()
    .toBuffer();

  await sharp(mark).webp({ quality: 92 }).toFile(path.join(IMAGES, 'logo-mark.webp'));
  log('logo-mark.webp');

  // Versi putih: pakai kecerahan logo sebagai alfa, jadi transparan
  // di bagian putih dan putihsolid di bagian garis logonya.
  const { data, info } = await sharp(mark)
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pixels = info.width * info.height;
  const rgba = Buffer.alloc(pixels * 4);
  for (let i = 0; i < pixels; i += 1) {
    rgba[i * 4] = 255;
    rgba[i * 4 + 1] = 255;
    rgba[i * 4 + 2] = 255;
    rgba[i * 4 + 3] = 255 - data[i];
  }

  await sharp(rgba, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .webp({ quality: 92 })
    .toFile(path.join(IMAGES, 'logo-mark-light.webp'));
  log('logo-mark-light.webp');

  // Ikon iPhone butuh latar opaque.
  const inner = await sharp(mark)
    .resize({ width: 380, height: 380, fit: 'inside' })
    .png()
    .toBuffer();
  await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    },
  })
    .composite([{ input: inner, gravity: 'center' }])
    .png()
    .toFile(path.join(IMAGES, 'logo-mark.png'));
  log('logo-mark.png');
}

/* ------------------------------------------------------------------ */
/* 2. Thumbnail project                                                */
/* ------------------------------------------------------------------ */

/**
 * Thumbnail berbentuk tiruan layar aplikasi: jendela browser, menu di
 * sisi, kartu angka, grafik batang, dan daftar baris.
 * Bentuknya sama untuk semua project, hanya warna dan tinggi batang
 * yang berbeda supaya terasa satu keluarga tanpa perlu foto stok.
 */
function appScreenSvg({ accent, selected, bars }) {
  const rows = [300, 380, 340, 420];

  const navItems = [176, 232, 288, 344, 400]
    .map((y, index) => {
      const active = index === selected;
      const bg = active ? accent : '#e7ebf1';
      const fg = active ? '#ffffff' : '#b6bfcc';
      return `
      <rect x="124" y="${y - 20}" width="132" height="40" rx="10" fill="${bg}"/>
      <circle cx="146" cy="${y}" r="8" fill="${fg}"/>
      <rect x="164" y="${y - 6}" width="${active ? 72 : 60}" height="12" rx="6" fill="${fg}"/>`;
    })
    .join('');

  const tiles = [0, 1, 2]
    .map((i) => {
      const x = 320 + i * 280;
      const value = i === 2 ? '#c7d0dc' : accent;
      return `
      <rect x="${x}" y="165" width="260" height="120" rx="14" fill="#fbfcfe" stroke="#eef1f5" stroke-width="2"/>
      <rect x="${x + 24}" y="196" width="118" height="11" rx="5.5" fill="#dfe4ec"/>
      <rect x="${x + 24}" y="226" width="${i === 2 ? 96 : 150}" height="22" rx="9" fill="${value}" opacity="${i === 2 ? 1 : 0.9}"/>`;
    })
    .join('');

  const chartBars = bars
    .map((height, i) => {
      const x = 356 + i * 72;
      const opacity = 0.25 + (i / bars.length) * 0.6;
      return `<rect x="${x}" y="${446 - height}" width="42" height="${height}" rx="9" fill="${accent}" opacity="${opacity.toFixed(2)}"/>`;
    })
    .join('');

  const listRows = [0, 1, 2, 3]
    .map((i) => {
      const y = 494 + i * 40;
      return `
      <rect x="320" y="${y}" width="780" height="32" rx="10" fill="#f7f9fc"/>
      <rect x="344" y="${y + 11}" width="${rows[i]}" height="10" rx="5" fill="#c9d1dc"/>
      <rect x="980" y="${y + 11}" width="96" height="10" rx="5" fill="${accent}" opacity="0.35"/>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f8fafd"/>
      <stop offset="1" stop-color="#e8eef8"/>
    </linearGradient>
    <clipPath id="win"><rect x="100" y="70" width="1080" height="580" rx="26"/></clipPath>
  </defs>

  <rect width="1280" height="720" fill="url(#bg)"/>

  <rect x="100" y="70" width="1080" height="580" rx="26" fill="${INK}" opacity="0.07"/>

  <g clip-path="url(#win)">
    <rect x="100" y="70" width="1080" height="580" fill="#ffffff"/>

    <!-- Bilah atas -->
    <rect x="100" y="70" width="1080" height="58" fill="#f4f5f7"/>
    <circle cx="134" cy="99" r="7" fill="#dfe3e9"/>
    <circle cx="158" cy="99" r="7" fill="#dfe3e9"/>
    <circle cx="182" cy="99" r="7" fill="#dfe3e9"/>
    <rect x="222" y="86" width="290" height="26" rx="13" fill="#ffffff"/>
    <rect x="240" y="95" width="120" height="8" rx="4" fill="#e2e6ec"/>
    <line x1="100" y1="128" x2="1180" y2="128" stroke="#eceef2" stroke-width="2"/>

    <!-- Menu sisi -->
    <rect x="100" y="128" width="180" height="522" fill="#f7f9fc"/>
    <line x1="280" y1="128" x2="280" y2="650" stroke="#eceef2" stroke-width="2"/>
    ${navItems}

    <!-- Isi -->
    ${tiles}

    <rect x="320" y="318" width="780" height="146" rx="14" fill="#fbfcfe" stroke="#eef1f5" stroke-width="2"/>
    <line x1="348" y1="446" x2="1072" y2="446" stroke="#e6eaf0" stroke-width="2"/>
    ${chartBars}

    ${listRows}
  </g>
</svg>`;
}

const thumbnails = [
  {
    slug: 'toko-bangunan',
    accent: '#1E4E8C',
    selected: 1,
    bars: [40, 62, 48, 84, 70, 104, 88, 116],
  },
  {
    slug: 'klinik',
    accent: '#1E4E8C',
    selected: 2,
    bars: [96, 74, 52, 66, 90, 58, 80, 46],
  },
  // Dua project di bawah punya video demo, jadi thumbnail-nya diambil
  // langsung dari frame aslinya. Jauh lebih meyakinkan daripada gambar
  // ilustrasi, karena calon klien bisa melihat sistemnya sungguhan.
  {
    slug: 'koperasi',
    accent: '#0B7D4E',
    selected: 3,
    bars: [52, 78, 96, 70, 110, 86, 64, 100],
    videoFrame: 5,
  },
  {
    slug: 'lapor-bon',
    accent: '#0B7D4E',
    selected: 0,
    bars: [88, 54, 72, 96, 60, 84, 106, 66],
    videoFrame: 62,
  },
  {
    slug: 'keuangan-organisasi',
    accent: '#1E4E8C',
    selected: 1,
    bars: [64, 88, 52, 96, 72, 108, 60, 80],
    videoFrame: 8,
  },
];

/**
 * Ambil satu frame dari video sebagai thumbnail.
 * Kalau videonya belum ada,_thumbnail digambar dari bentuk vektor saja.
 */
async function thumbnailFromVideo(item, outFile) {
  const video = path.join(ROOT, 'public', 'videos', `${item.slug}.mp4`);
  const frame = path.join(ROOT, '_tmp', `frame-${item.slug}.jpg`);

  await fs.mkdir(path.dirname(frame), { recursive: true });

  execFileSync(
    ffmpeg,
    ['-y', '-ss', String(item.videoFrame), '-i', video, '-frames:v', '1',
     '-vf', 'scale=1280:-2:flags=lanczos', '-q:v', '3', frame],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  );

  await sharp(frame).webp({ quality: 84 }).toFile(outFile);
}

async function buildThumbnails() {
  for (const item of thumbnails) {
    const out = path.join(IMAGES, `thumb-${item.slug}.webp`);
    const videoExists = await fs
      .access(path.join(ROOT, 'public', 'videos', `${item.slug}.mp4`))
      .then(() => true)
      .catch(() => false);

    if (item.videoFrame && videoExists) {
      await thumbnailFromVideo(item, out);
      log(`thumb-${item.slug}.webp  (dari video, detik ${item.videoFrame})`);
    } else {
      await sharp(Buffer.from(appScreenSvg(item))).webp({ quality: 82 }).toFile(out);
      log(`thumb-${item.slug}.webp  (ilustrasi)`);
    }
  }
}

/* ------------------------------------------------------------------ */
/* 3. Gambar Open Graph                                                */
/* ------------------------------------------------------------------ */
async function buildOgImage() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${BRAND}"/>
      <stop offset="1" stop-color="#123562"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="70" y="70" width="1060" height="490" rx="28" fill="#ffffff" opacity="0.07"/>
  <rect x="70" y="70" width="1060" height="490" rx="28" fill="none" stroke="#ffffff" stroke-opacity="0.18" stroke-width="2"/>

  <!-- Tiga batang naik, melambangkan usaha yang bertumbuh -->
  <rect x="140" y="380" width="46" height="110" rx="12" fill="#ffffff" opacity="0.55"/>
  <rect x="204" y="330" width="46" height="160" rx="12" fill="#ffffff" opacity="0.75"/>
  <rect x="268" y="262" width="46" height="228" rx="12" fill="#ffffff"/>

  <!-- Kartu teks utama -->
  <rect x="392" y="200" width="660" height="90" rx="16" fill="#ffffff" opacity="0.1"/>
  <rect x="392" y="310" width="500" height="26" rx="13" fill="#ffffff" opacity="0.85"/>
  <rect x="392" y="358" width="600" height="18" rx="9" fill="#ffffff" opacity="0.5"/>
  <rect x="392" y="392" width="520" height="18" rx="9" fill="#ffffff" opacity="0.35"/>

  <rect x="392" y="452" width="250" height="56" rx="14" fill="${GREEN}"/>
  <rect x="666" y="452" width="180" height="56" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2"/>
</svg>`;

  // Tempelkan logo putih di kiri atas.
  const logo = await sharp(path.join(IMAGES, 'logo-mark-light.webp'))
    .resize({ height: 84 })
    .png()
    .toBuffer();

  await sharp(Buffer.from(svg))
    .composite([{ input: logo, left: 140, top: 116 }])
    .png()
    .toFile(path.join(IMAGES, 'og-default.png'));
  log('og-default.png');
}

/* ------------------------------------------------------------------ */
/* 4. Favicon                                                          */
/* ------------------------------------------------------------------ */
async function buildFavicon() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="14" fill="${GREEN}"/>
  <rect x="14" y="34" width="8" height="16" rx="4" fill="#ffffff" opacity="0.7"/>
  <rect x="28" y="26" width="8" height="24" rx="4" fill="#ffffff" opacity="0.85"/>
  <rect x="42" y="16" width="8" height="34" rx="4" fill="#ffffff"/>
</svg>`;
  await fs.writeFile(path.join(ROOT, 'public', 'favicon.svg'), svg);
  log('favicon.svg');
}

/* ------------------------------------------------------------------ */
await fs.mkdir(IMAGES, { recursive: true });
console.log('Membuat aset gambar...');
await buildLogo();
await buildThumbnails();
await buildOgImage();
await buildFavicon();
console.log('Selesai.');
