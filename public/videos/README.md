# Video demo

Folder ini berisi video yang sudah siap tayang.

| Berkas | Asal | Durasi | Ukuran |
| --- | --- | --- | --- |
| `koperasi.mp4` | `Ksp.mp4` | 2 menit 54 detik | 4,3 MB |
| `lapor-bon.mp4` | `Lapor_bon.mp4` | 1 menit 29 detik | 2,4 MB |
| `keuangan-organisasi.mp4` | `Keuangan_Organisasi.mp4` | 1 menit 37 detik | 2,4 MB |

Semuanya sudah 720p H.264, di bawah 15 MB, dan bisa diputar di Android
maupun iPhone.

## Data yang sudah disamarkan

Sebelum video dikirim ke sini, bagian yang berisi data pribadi sudah
diburam. Daftar lengkap ada di `scripts/video-masks.json`.

### Koperasi

| Detik | Yang disamarkan |
| --- | --- |
| 149-162 | Nama koperasi pada judul laporan |
| 162-168 | Nama dan email pengguna di layar Manajemen Pengguna |

### Lapor Bon

| Detik | Yang disamarkan |
| --- | --- |
| 0-28 | Nomor HP di header |
| 27-33 | Email pada layar masuk |

### Keuangan Organizeansi

Video ini **tidak disamarkan** atas permintaan klien. Semua nama, nomor
rekening, dan nominal ditampilkan apa adanya.

Sebagai gantinya, halaman detailnya diberi keterangan yang tegas:

- label **"Data dummy"** menempel di pojok kiri atas area video, jadi
  tetap terlihat saat video sedang diputar,
- catatan panjang di bawah video yang menyebutkan bahwa nama orang, nama
  daerah, nomor rekening, dan nominal semuanya data fiktif untuk
  keperluan showcase.

Kalau nanti ikut disamarkan, blok mask-nya tinggal ditambahkan kembali
ke `scripts/video-masks.json` lalu pipeline dijalankan ulang. Daftar
koordinat untuk 15 layarnya sudah pernah dipakai dan bisa ditemukan di
riwayat perubahan berkas ini.

## Menambah video baru

1. Rekam dengan **data contoh**, durasi 1-2 menit.
2. Simpan berkas mentahnya di `_tmp/`, lalu jalankan:

   ```bash
   npm run assets:video -- _tmp/video-baru.mp4 arrival-2
   ```

   Script akan menyamar sesuai `video-masks.json`, memotong ukuran ke
   720p H.264 di bawah 15 MB, lalu membuat gambar poster.
3. Hasilnya muncul di sini sebagai `arrival-2.mp4`, posternya di
   `public/images/poster-arrival-2.jpg`.
4. Tambahkan `videoFrame` di `scripts/build-images.mjs`, lalu jalankan
   `npm run assets:image` supaya kartu galeri memakai frame video asli.
5. Buka `src/data/projects.ts`, tambahkan project-nya beserta bagian
   `video`.
6. Deploy ulang.

### Kalau nama muncul di banyak tempat

### Kalau nanti ingin menyamarkan nama

Video seperti Keuangan Organisasi punya nama di puluhan layar dengan
posisi berbeda-beda, jadi satu kotak blur tidak cukup. Cara yang dipakai
kalau someday diperlukan:

1. Ambil contact sheet lebih dulu untuk memetakan layar mana saja yang
   memuat nama:

   ```bash
   npx ffmpeg -i sumber.mp4 -vf "fps=1/4,tile=6x4" -frames:v 1 sheet.jpg
   ```

2. Ekstrak satu frame resolusi penuh dari tiap layar untuk mengukur
   koordinat kolomnya.
3. Tulis satu blok mask per layar di `video-masks.json`.
4. Jalankan pipeline, lalu **baca ulang frame dari video hasil** untuk
   memastikan tidak ada nama yang lolos. Halaman yang sedang di-scroll
   paling mudah celah: posisi baris bergeser, jadi kotak blurnya dibuat
   lebih tinggi dari yang terlihat saat itu saja.

## Catatan

- Koordinat `x`, `y`, `w`, `h` memakai piksel video **asli** (1280x720),
  bukan hasil kompresi.
- `posterAt` menentukan detik yang dipakai sebagai gambar poster. Pilih
  frame yang bersih: hindari frame dengan spinner mouse atau notifikasi
  "recording started".
- Jangan pernah meng-commit berkas video mentah yang besar. Berkas
  `.gitignore` menyaring semua `*.mp4` kecuali yang ada di folder ini.
- Kalau video sudah banyak dan kuota Vercel mulai terasa, pindahkan
  penyimpanannya ke layanan lain atau sematkan video YouTube tidak
  terdaftar.
