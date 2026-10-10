/**
 * Menyiapkan video demo untuk website: menyamar data sensitif, mengompres,
 * lalu membuat gambar poster.
 *
 * PRD menentukan: MP4 H.264, 720p, target di bawah 15 MB, durasi 1-2
 * menit, tidak diputar otomatis. Video asli sering berukuran besar
 * (1080p bisa 100 MB lebih), jadi harus dikompres dulu.
 *
 * Cara pakai:
 *   1. Letakkan video mentah di folder _tmp/ (contoh: _tmp/ksp-baru.mp4)
 *   2. Jalankan:  npm run assets:video -- _tmp/ksp-baru.mp4 arrival-2
 *   3. Hasilnya:  public/videos/arrival-2.mp4
 *                 public/images/poster-arrival-2.jpg
 *   4. Buka src/data/projects.ts, isi bagian `video` milik project itu.
 *
 * MENYAMAR DATA SENSITIF
 * Area yang harus diburam (nomor HP, nama usaha, dan sejenisnya) ditulis
 * di scripts/video-masks.json memakai koordinat piksel video ASLI.
 * Contoh:
 *   "koperasi": [
 *     { "start": 149, "end": 162, "x": 776, "y": 40, "w": 222, "h": 34 }
 *   ]
 * Kalau nama project tidak ada di berkas itu, videonya tetap diproses
 * tanpa pengaburan.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ffmpeg from 'ffmpeg-static';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VIDEO_DIR = path.join(ROOT, 'public', 'videos');
const IMAGE_DIR = path.join(ROOT, 'public', 'images');
const MASK_FILE = path.join(ROOT, 'scripts', 'video-masks.json');

const MAX_MB = 15;
const BLUR_SIGMA = 9;

const args = process.argv.slice(2);
if (args.length < 1) {
  console.log('Pemakaian: npm run assets:video -- <file-video> <nama-project>');
  console.log('Contoh:   npm run assets:video -- _tmp/ksp-baru.mp4 arrival-2');
  process.exit(1);
}

const input = path.resolve(ROOT, args[0]);
const name = args[1] ?? path.basename(args[0], path.extname(args[0]));

const sizeOf = (p) =>
  fs.stat(p).then(
    (s) => s.size,
    () => 0,
  );
const mb = (bytes) => (bytes / 1024 / 1024).toFixed(2);

/* ------------------------------------------------------------------ */
/* 1. Baca informasi video                                             */
/* ------------------------------------------------------------------ */
function probe(file) {
  // ffmpeg keluar dengan kode selain nol kalau tidak diberi output,
  // jadi informasinya dibaca dari stderr.
  let text = '';
  try {
    execFileSync(ffmpeg, ['-hide_banner', '-i', file], { stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (error) {
    text = error.stderr ? error.stderr.toString() : '';
  }

  const duration = text.match(/Duration: (\d+):(\d+):(\d+\.\d+)/);
  const video = text.match(/Video: .*?(\d{2,5})x(\d{2,5})/);

  return {
    seconds: duration
      ? Number(duration[1]) * 3600 + Number(duration[2]) * 60 + Number(duration[3])
      : 0,
    width: video ? Number(video[1]) : 0,
    height: video ? Number(video[2]) : 0,
  };
}

/* ------------------------------------------------------------------ */
/* 2. Susun rantai filter penyamaran                                  */
/* ------------------------------------------------------------------ */

/**
 * Untuk tiap area, video dipecah menjadi dua: satu diteruskan apa adanya,
 * satuTaken dipotong dan diburam, lalu dikembalikan ke posisinya.
 * `enable='between(t,mulai,selesai)'` membuat pengaburan hanya jalan
 * pada detik yang benar.
 *
 * Rantai ini punya beberapa masuk dan keluaran, jadi harus memakai
 * -filter_complex (bukan -vf biasa).
 */
function buildMaskGraph(masks) {
  if (!masks?.length) return null;

  const steps = [];
  let last = '0:v';

  masks.forEach((mask, i) => {
    const a = `m${i}a`;
    const b = `m${i}b`;
    const blurred = `m${i}blur`;
    const out = `v${i + 1}`;

    steps.push(`[${last}]split=2[${a}][${b}]`);
    steps.push(
      `[${b}]crop=${mask.w}:${mask.h}:${mask.x}:${mask.y},gblur=sigma=${BLUR_SIGMA}[${blurred}]`,
    );
    steps.push(
      `[${a}][${blurred}]overlay=${mask.x}:${mask.y}:enable='between(t\\,${mask.start}\\,${mask.end})'[${out}]`,
    );
    last = out;
  });

  return { graph: steps.join(';'), last };
}

/* ------------------------------------------------------------------ */
/* 3. Label "Data dummy" yang dicetak ke dalam video                   */
/* ------------------------------------------------------------------ */

/**
 * Label ini HARUS ikut tercetak di dalam berkas video, bukan ditempel
 * sebagai elemen HTML di atas pemutar.
 *
 * Alasannya: ketika video diputar layar penuh, browser hanya merender
 * elemen <video> itu sendiri. Elemen lain di halaman, termasuk label
 * berposisi tetap, sama sekali tidak terlihat. Label seperti ini juga
 * tidak muncul di pemutar native iPhone.
 *
 * Karena itu label dibuat jadi gambar lalu ditempelkan ke setiap frame
 * sebelum kompresi. Dengan begitu label selalu terlihat, di mana pun
 * video itu diputar, dan tidak bisa terpotong saat someone menyalin
 * tangkapan layar.
 */
const ICON_INFO =
  '<circle cx="12" cy="12" r="9"/><path d="M12 16.5v-5"/><path d="M12 7.8h.01"/>';

const FONT_STACK = 'Arial, Helvetica, sans-serif';

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Label sengaja dibuat ringkas supaya tidak menutupi bagian penting
 * sistem yang sedang didemokan.
 *
 * `size` adalah tinggi huruf dalam piksel video 1280px. Kalau videonya
 * lebih lebar, ukurannya ikut dikalikan secara proporsional.
 */
const LABEL_STYLE = {
  size: 30, // tinggi huruf
  icon: 19, // ukuran ikon info
  padX: 15, // jarak kiri-kanan dari tepi pil
  padY: 9, // jarak atas-bawah dalam pil
  gap: 9, // jarak teks dari ikon
  x: 18, // posisi label dari pojok kiri video
  y: 16, // posisi label dari pojok atas video
};

async function makeWatermark(text, videoWidth) {
  const k = videoWidth / 1280;
  const fontSize = Math.round(LABEL_STYLE.size * k);
  const iconSize = Math.round(LABEL_STYLE.icon * k);
  const padX = Math.round(LABEL_STYLE.padX * k);
  const padY = Math.round(LABEL_STYLE.padY * k);
  const gap = Math.round(LABEL_STYLE.gap * k);

  // Lebar teks diukur sungguhan, bukan dikira-kira. Perkiraan kasar
  // sempat membuat pil terlalu lebar atau teksnya terpotong.
  const probe = await sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="${Math.ceil(fontSize * 2.5)}">
        <text x="2" y="${Math.round(fontSize * 1.4)}"
              font-family="${FONT_STACK}" font-weight="bold"
              font-size="${fontSize}" fill="#ffffff">${escapeXml(text)}</text>
      </svg>`,
    ),
  )
    .trim()
    .toBuffer({ resolveWithObject: true });

  const textWidth = probe.info.width;
  const width = padX + iconSize + gap + textWidth + padX;
  const height = Math.round(fontSize * 1.25) + padY * 2;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <rect width="${width}" height="${height}" rx="${height / 2}" ry="${height / 2}"
        fill="#2f3033" fill-opacity="0.8"/>
  <g transform="translate(${padX}, ${(height - iconSize) / 2}) scale(${iconSize / 24})"
     fill="none" stroke="#ffffff" stroke-width="2.1"
     stroke-linecap="round" stroke-linejoin="round">
    ${ICON_INFO}
  </g>
  <text x="${padX + iconSize + gap}" y="${height / 2}"
        dominant-baseline="central"
        font-family="${FONT_STACK}" font-weight="bold"
        font-size="${fontSize}" fill="#ffffff">${escapeXml(text)}</text>
</svg>`;

  const file = path.join(ROOT, '_tmp', 'watermark.png');
  await fs.mkdir(path.dirname(file), { recursive: true });
  await sharp(Buffer.from(svg)).png().toFile(file);

  console.log(
    `  ukuran label ${width}x${height} px (huruf ${fontSize}px), ` +
      `ditempel di (${Math.round(LABEL_STYLE.x * k)}, ${Math.round(LABEL_STYLE.y * k)})`,
  );

  return {
    file,
    x: Math.round(LABEL_STYLE.x * k),
    y: Math.round(LABEL_STYLE.y * k),
  };
}

/* ------------------------------------------------------------------ */
/* 4. Kompres                                                         */
/* ------------------------------------------------------------------ */

/**
 * Mencoba beberapa tingkat CRF sampai ukurannya muat di bawah MAX_MB.
 * CRF lebih rendah = kualitas lebih tinggi = file lebih besar.
 */
async function compress(file, out, masks, watermark) {
  const attempts = [26, 28, 30, 32, 34];
  const SCALE = "scale=-2:'min(720,ih)':flags=lanczos,fps=30";

  // Pengaburan memakai koordinat piksel video ASLI, jadi dijalankan
  // lebih dulu, baru penskalaan. Label dicetak paling akhir supaya
  // posisinya pas dan tidak ikut kabut.
  const maskGraph = buildMaskGraph(masks);

  // overlay selalu punya dua input, jadi rantai ini wajib memakai
  // -filter_complex, sama Atkinson begitu ada label.
  const inputs = ['-i', file];
  if (watermark) inputs.push('-i', watermark.file);

  // Rantai: [sumber] -> penyamaran (opsional) -> skala -> label (opsional).
  const steps = [];
  let last = maskGraph ? '0:v' : '0:v';

  if (maskGraph) {
    steps.push(maskGraph.graph);
    last = maskGraph.last;
  }

  steps.push(`[${last}]${SCALE}[basev]`);

  if (watermark) {
    // Label statis hanya punya satu frame; eof_action=repeat (bawaan)
    // membuatnya terus dipakai sampai video habis. Jangan pakai
    // shortest=1, karena itu membuat output ikut berhenti di frame pertama.
    steps.push(`[1:v]scale=-1:-1[wmv]`);
    steps.push(
      `[basev][wmv]overlay=${watermark.x}:${watermark.y}:eof_action=repeat:shortest=0[outv]`,
    );
  } else {
    steps.push('[basev]null[outv]');
  }

  const graphArgs = [
    ...inputs,
    '-filter_complex', steps.join(';'),
    '-map', '[outv]',
    '-map', '0:a?',
  ];

  for (const crf of attempts) {
    execFileSync(
      ffmpeg,
      [
        '-y',
        ...graphArgs,
        '-c:v', 'libx264',
        '-preset', 'slow',
        '-crf', String(crf),
        '-pix_fmt', 'yuv420p',            // kompatibel semua browser & HP
        '-profile:v', 'main',
        '-level', '4.0',
        '-c:a', 'aac',
        '-b:a', '96k',
        '-ac', '2',
        // Pindahkan moov atom ke depan supaya video bisa mulai diputar
        // tanpa mengunduh seluruh berkas.
        '-movflags', '+faststart',
        out,
      ],
      { stdio: ['ignore', 'ignore', 'pipe'] },
    );

    const size = await sizeOf(out);
    console.log(`  CRF ${crf} -> ${mb(size)} MB`);
    if (size <= MAX_MB * 1024 * 1024) return { size, crf };
  }

  return { size: await sizeOf(out), crf: null };
}

/* ------------------------------------------------------------------ */
/* 4. Poster                                                           */
/* ------------------------------------------------------------------ */
function makePoster(video, poster, at = 3) {
  execFileSync(
    ffmpeg,
    ['-y', '-ss', String(at), '-i', video, '-frames:v', '1',
     '-vf', 'scale=1280:-2:flags=lanczos', '-q:v', '3', poster],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  );
}

/* ------------------------------------------------------------------ */
await fs.mkdir(VIDEO_DIR, { recursive: true });
await fs.mkdir(IMAGE_DIR, { recursive: true });

try {
  await fs.access(input);
} catch {
  console.error(`File video tidak ditemukan: ${input}`);
  process.exit(1);
}

const info = probe(input);
console.log('Sumber:');
console.log(`  durasi ${Math.floor(info.seconds / 60)} menit ${Math.round(info.seconds % 60)} detik`);
console.log(`  resolusi ${info.width}x${info.height}`);
console.log(`  ukuran ${mb(await sizeOf(input))} MB`);

if (info.seconds > 150) {
  console.log(
    '\nPERINGATAN: durasi lebih dari 2,5 menit, sedangkan PRD\n' +
      'menyarankan 1-2 menit. Alasannya:\n' +
      '  - Pengunjung dari iklan tidak mau menunggu video yang panjang\n' +
      '  - Video pendek lebih ringan di jaringan seluler\n' +
      '  - Video penuh bisa berukuran ratusan MB dan memakan bandwidth\n' +
      'Sebaiknya potong dulu ke bagian yang paling menjelaskan, lalu jalankan ulang.',
  );
}

const maskConfig = await fs
  .readFile(MASK_FILE, 'utf8')
  .then(JSON.parse)
  .catch(() => ({}));
const config = maskConfig[name] ?? {};
const usedMasks = config.masks;
const posterAt = config.posterAt ?? 3;

console.log('\nPenyamaran:');
if (usedMasks?.length) {
  for (const m of usedMasks) {
    console.log(
      `  detik ${m.start}-${m.end} di (${m.x}, ${m.y}) ukuran ${m.w}x${m.h} - ${m.note ?? ''}`,
    );
  }
} else {
  console.log('  tidak ada area yang perlu disamarkan untuk nama ini.');
}

const watermarkText = config.watermark;
let watermark = null;
if (watermarkText) {
  watermark = await makeWatermark(watermarkText, info.width || 1280);
  console.log(`\nLabel: "${watermarkText}" dicetak ke setiap frame di (${watermark.x}, ${watermark.y})`);
  console.log('  label ikut terlihat saat video diputar layar penuh,');
  console.log('  termasuk di pemutar bawaan iPhone.');
}

console.log('\nMengompres...');
const out = path.join(VIDEO_DIR, `${name}.mp4`);
const { size, crf } = await compress(input, out, usedMasks, watermark);

console.log(`\nSelesai: public/videos/${name}.mp4  (${mb(size)} MB, CRF ${crf ?? 'terbesar'})`);

if (crf === null) {
  console.log(
    `\nMASIH di atas ${MAX_MB} MB setelah kompresi maksimal.\n` +
      'Sebaiknya potong videonya jadi 1-2 menit dulu, lalu jalankan ulang script ini.',
  );
  process.exitCode = 1;
} else {
  const poster = path.join(IMAGE_DIR, `poster-${name}.jpg`);
  await makePoster(out, poster, posterAt);
  console.log(`Poster: public/images/poster-${name}.jpg  (${mb(await sizeOf(poster))} MB, frame detik ${posterAt})`);
  console.log('\nLangkah berikutnya: isi `video` di src/data/projects.ts:');
  console.log(
    `  video: { src: '/videos/${name}.mp4', poster: '/images/poster-${name}.jpg', durationLabel: 'sekitar 2 menit' },`,
  );
}
