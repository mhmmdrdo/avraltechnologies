/**
 * Script Kompresi Video Web-Optimized untuk Avral Tech Portfolio
 * 
 * Standar Video:
 * - Format: MP4 (H.264 + AAC)
 * - Resolusi: 100% resolusi asli tanpa dipotong (scale=trunc(iw/2)*2:trunc(ih/2)*2)
 * - Bitrate: CRF 28 (sangat efisien untuk rekaman antarmuka/layar web)
 * - Optimasi Web: +faststart (moov atom di awal file agar video streaming instan di HP)
 * - Kompatibilitas: yuv420p, profile main, level 4.0 (bisa diputar di iOS, Android, Desktop)
 * 
 * Cara Pakai:
 * 1. Otomatis kompres semua video export yang ada di root / _tmp:
 *      npm run compress:video
 * 
 * 2. Kompres satu file spesifik:
 *      npm run compress:video -- "path/ke/video-mentah.mp4" nama-project
 *    Contoh:
 *      npm run compress:video -- "D:/video/demo-pos.mp4" kasir-toko
 *    Hasilnya tersimpan di:
 *      public/videos/kasir-toko.mp4
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ffmpeg from 'ffmpeg-static';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VIDEO_DIR = path.join(ROOT, 'public', 'videos');

// Pemetaan file export bawaan ke nama slug di public/videos/
const DEFAULT_TASKS = [
  {
    patterns: ['export- keuangan organisasi.mp4', 'keuangan-organisasi.mp4', 'Keuangan_Organisasi.mp4'],
    output: 'keuangan-organisasi.mp4',
    name: 'Keuangan Organisasi'
  },
  {
    patterns: ['export-lapor.mp4', 'lapor-bon.mp4', 'Lapor_bon.mp4'],
    output: 'lapor-bon.mp4',
    name: 'Lapor Bon'
  },
  {
    patterns: ['export-Koperasi Simpan Pinjam.mp4', 'koperasi.mp4', 'Ksp.mp4'],
    output: 'koperasi.mp4',
    name: 'Koperasi Simpan Pinjam'
  },
  {
    patterns: ['export-Sistem manajemen stok.mp4', 'Sistem Manajemen Stok & Gudang.mp4', 'manajemen-stok-gudang.mp4'],
    output: 'manajemen-stok-gudang.mp4',
    name: 'Manajemen Stok & Gudang'
  }
];

function formatMB(bytes) {
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

async function compressFile(inputFile, outputFile, title) {
  const inStat = await fsp.stat(inputFile);
  console.log(`\n▶ Mengompres: ${title}`);
  console.log(`  File sumber : ${path.basename(inputFile)} (${formatMB(inStat.size)})`);
  console.log(`  File tujuan : ${path.relative(ROOT, outputFile)}`);

  const t0 = Date.now();
  execFileSync(ffmpeg, [
    '-y',
    '-i', inputFile,
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '28',
    '-pix_fmt', 'yuv420p',
    '-profile:v', 'main',
    '-level', '4.0',
    '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2',
    '-c:a', 'aac',
    '-b:a', '96k',
    '-ac', '2',
    '-movflags', '+faststart',
    outputFile
  ], { stdio: 'inherit' });

  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
  const outStat = await fsp.stat(outputFile);
  const savedPercent = ((1 - outStat.size / inStat.size) * 100).toFixed(1);

  console.log(`  ✓ Selesai dalam ${elapsed}s!`);
  console.log(`  ✓ Ukuran akhir: ${formatMB(outStat.size)} (Hemat ${savedPercent}%)`);
}

async function main() {
  await fsp.mkdir(VIDEO_DIR, { recursive: true });

  const args = process.argv.slice(2);

  // Mode 1: Kompres 1 file spesifik (npm run compress:video -- <file> [slug])
  if (args.length >= 1) {
    const rawInput = args[0];
    const inputFile = path.isAbsolute(rawInput) ? rawInput : path.resolve(ROOT, rawInput);

    if (!fs.existsSync(inputFile)) {
      console.error(`Error: File input tidak ditemukan: ${inputFile}`);
      process.exit(1);
    }

    const slug = args[1] || path.basename(inputFile, path.extname(inputFile)).toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const outputFile = path.join(VIDEO_DIR, `${slug}.mp4`);

    await compressFile(inputFile, outputFile, slug);
    console.log(`\nSukses! Video siap digunakan di: public/videos/${slug}.mp4`);
    return;
  }

  // Mode 2: Batch otomatis mencari file export di root atau _tmp
  console.log('=== Avral Tech Video Compressor (Batch Mode) ===');
  console.log('Mencari file video mentah di root dan _tmp/...\n');

  let processedCount = 0;

  for (const task of DEFAULT_TASKS) {
    let foundPath = null;

    // Cek di root dan _tmp
    for (const pattern of task.patterns) {
      const candidates = [
        path.join(ROOT, pattern),
        path.join(ROOT, '_tmp', pattern)
      ];
      for (const cand of candidates) {
        if (fs.existsSync(cand)) {
          foundPath = cand;
          break;
        }
      }
      if (foundPath) break;
    }

    if (foundPath) {
      const targetOut = path.join(VIDEO_DIR, task.output);
      await compressFile(foundPath, targetOut, task.name);
      processedCount++;
    } else {
      console.log(`- Melewati ${task.name}: tidak ditemukan file sumber (${task.patterns.join(', ')})`);
    }
  }

  if (processedCount === 0) {
    console.log('\nTidak ada file video mentah yang perlu dikompres.');
    console.log('Gunakan: npm run compress:video -- <path-file-mentah> <nama-project>');
  } else {
    console.log(`\n✓ Berhasil mengompres ${processedCount} video ke folder public/videos/!`);
  }
}

main().catch(err => {
  console.error('\nTerjadi kesalahan saat mengompres video:', err);
  process.exit(1);
});
