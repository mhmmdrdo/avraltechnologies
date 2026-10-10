/**
 * Potong tangkapan layar menjadi beberapa bagian dan susun berdampingan,
 * supaya bisa diperiksa pada resolusi penuh (bukan diperkecil).
 *
 * Contoh: node scripts/slice.mjs _tmp/shots/home-mobile-360.png 1500 2
 * Artinya: potong setiap 1500px, tampilkan 2 kolom per gambar.
 */
import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const file = process.argv[2];
const sliceHeight = Number(process.argv[3] ?? 1500);
const perImage = Number(process.argv[4] ?? 2);
const scale = Number(process.argv[5] ?? 1);

const input = path.isAbsolute(file) ? file : path.join(ROOT, file);
const { width, height } = await sharp(input).metadata();

const gap = 10;
const out = input.replace(/\.png$/, '-sliced');

const slices = [];
for (let top = 0; top < height; top += sliceHeight) {
  const h = Math.min(sliceHeight, height - top);
  const buf = await sharp(input)
    .extract({ left: 0, top, width, height: h })
    .resize(scale < 1 ? { width: Math.round(width * scale) } : undefined)
    .png()
    .toBuffer();
  slices.push({ buf, meta: await sharp(buf).metadata(), top });
}

let index = 0;
for (let i = 0; i < slices.length; i += perImage) {
  const group = slices.slice(i, i + perImage);
  const gw = group[0].meta.width;
  const gh = Math.max(...group.map((s) => s.meta.height));

  const target = `${out}-${++index}.png`;
  await sharp({
    create: {
      width: group.length * gw + (group.length - 1) * gap,
      height: gh,
      channels: 3,
      background: '#c8ccd2',
    },
  })
    .composite(
      group.map((s, k) => ({ input: s.buf, left: k * (gw + gap), top: 0 })),
    )
    .png()
    .toFile(target);

  console.log(
    `${target}  ${group.length * gw + (group.length - 1) * gap}x${gh}  (y ${group[0].top} - ${group.at(-1).top + group.at(-1).meta.height / scale})`,
  );
}
