# Website Portofolio Avral Tech

Situs statis satu halaman utama plus halaman detail per project. Tujuannya
sederhana: makeover pengunjung dari iklan Meta percaya pada Avral Tech, lalu
menekan tombol WhatsApp.

Dibangun dengan **Astro** + **Tailwind CSS v4**, tanpa backend, tanpa
database, tanpa CMS. Semua isi ditulis langsung di kode.

---

## Menjalankan di komputer sendiri

Perlu Node.js 20.15 atau lebih baru (disarankan 22 LTS).

```bash
npm install
npm run dev          # buka http://localhost:4321
```

Untuk memeriksa hasil seperti pengunjung sungguhan:

```bash
npm run build
npm run preview      # buka http://localhost:4321
```

---

## Isi folder

```
src/
  config/site.ts        <- nomor WhatsApp, email, Meta Pixel ID
  data/projects.ts      <- daftar project (isi halaman detail)
  data/team.ts          <- isi bagian "Siapa kami"
  lib/wa.ts             <- pembuatan tautan dan pesan WhatsApp
  lib/tracking.ts       <- Meta Pixel + pembacaan parameter UTM
  lib/icons.ts          <- kumpulan ikon SVG
  components/           <- header, footer, tombol WA, kartu project
  layouts/BaseLayout.astro
  pages/
    index.astro         <- beranda
    project/[slug].astro <- detail project (otomatis dari projects.ts)
    404.astro
public/
  images/               <- thumbnail, logo, gambar untuk WhatsApp
  videos/               <- video demo (lihat README di folder ini)
  fonts/                <- Plus Jakarta Sans, di-host sendiri
scripts/                <- alat bantu (lihat bagian Script)
```

---

## Yang paling sering diubah

### 1. Nomor WhatsApp, jam, Pixel

Semua ada di satu berkas: **`src/config/site.ts`**.

```ts
whatsapp: '628218456129',   // format internasional, tanpa "+"
email: '',                   // dikosongkan: belum ada email resmi
```

Kalau nomor diganti, seluruh tombol di website ikut berubah karena
semuanya membaca dari berkas ini.

Kolom email sengaja dikosongkan sampai Avral Tech punya alamat email
resmi. Menampilkan alamat yang tidak aktif hanya membuat calon ragu
menghubungi. Begitu `email` diisi, baris email langsung muncul sendiri
di footer tanpa perlu mengubah komponen.

### Beranda

Tujuh bagian berurutan: pembuka, cocok untuk usaha Anda, apa yang Anda
dapatkan, galeri sistem, caranya mudah, siapa kami, dan ajakan akhir.

Pengunjung datang dari iklan Meta dan sering tidak langsung tahu ada
contoh sistem di bawah. Karena itu di bagian pembuka ada tombol kedua
**"Lihat Contoh Sistem"** yang langsung menurunkan ke galeri, dengan
ruang kosong secukupnya supaya judul bagian tidak tertutup header.

Menambah tombol lompat ke bagian lain cukup dua langkah: beri `id` pada
`section` tujuan, lalu tambahkan `scroll-mt-16` (ruang untuk header
fixed) dan `tabindex="-1"` supaya fokus ikut berpindah.

### 2. Menambah atau mengubah project

Semua isi ada di **`src/data/projects.ts`**. Tambah satu objek di array
`projects`, halaman detailnya langsung dibuat otomatis saat build — tidak
perlu bikin berkas baru.

```ts
{
  slug: 'toko-bangunan',        // dipakai di URL: /project/toko-bangunan
  title: 'Sistem Kasir dan Stok untuk Toko Bangunan',
  businessType: 'Toko Bangunan',
  icon: 'storefront',
  accent: '#1E4E8C',
  tagline: 'Dari catatan buku ke satu layar yang rapi.',
  cardLine: 'Stok sering selisih, sekarang otomatis tercatat.',
  problem: '...',   // masalah sebelumnya
  solution: '...',  // solusi yang dibuat
  result: '...',    // hasilnya
  dummyDataNote: DUMMY_DATA_NOTE,
  video: null,      // isi kalau videonya sudah siap
}
```

Thumbnail diambil dari `public/images/thumb-<slug>.webp` dengan ukuran
1280x720.

### 3. Bagian "Siapa kami"

**`src/data/team.ts`**. Untuk sekarang website ini memakai nama brand saja.
Kalau nanti mau menampilkan wajah dan nama asli, cukup isi `photo` dan `name`:

```ts
{
  photo: '/images/team-1.webp',   // sisi 1:1, sekitar 300x300
  name: 'Nama Lengkap',
  role: 'Pendamping Sistem & Layanan',
  icon: 'support',
  description: '...',
}
```

Kalau `photo` kosong, yang tampil adalah ikon peran. Kalau `name` kosong,
yang tampil adalah perannya saja.

---

## Video demo

Empat video sistem operasional nyata sudah siap tayang di `public/videos/`:

| Video | Resolusi | Durasi | Ukuran | Isi |
| :--- | :---: | :---: | :---: | :--- |
| **Keuangan Organisasi** | 1440 × 810 | ~3 menit (03:18) | 14,2 MB | Pengajuan dana, approval berjenjang, arus kas, ekspor PDF/Excel |
| **Lapor Bon** | 1440 × 810 | ~3 menit (03:10) | 15,8 MB | Foto bon digital, verifikasi admin, laporan kas operasional |
| **Koperasi Simpan Pinjam** | 1440 × 810 | ~7,5 menit (07:33) | 31,5 MB | Simpanan, pinjaman, angsuran, buku kas, kolektibilitas kredit |
| **Manajemen Stok & Gudang**| 1280 × 720 | ~8 menit (07:55) | 24,9 MB | Mutasi stok 2-arah, supplier, waste, stok opname, kartu stok |

Semuanya berformat **Web-Optimized MP4 (H.264 + AAC Audio)** dengan flag `+faststart` agar video streaming instan di HP maupun desktop tanpa jeda buffering.

> [!CAUTION]
> **ATURAN WAJIB KOMPRESI SEBELUM COMMIT:**
> Video hasil rekaman layar mentah (sering berukuran 150 MB - 500 MB+) **DILARANG KERAS** di-commit ke Git.
> GitHub akan otomatis menolak (*reject*) push jika ada file > 100 MB (`remote: error: GH001`).
> Seluruh file video mentah di luar `public/videos/` sudah otomatis disaring oleh [`.gitignore`](file:///.gitignore).
>
> Selalu kompresi video baru dengan perintah:
> ```bash
> npm run compress:video -- "path/ke/video-mentah.mp4" slug-project
> ```

### Thumbnail & Poster Galeri
Poster dan thumbnail kartu diambil **langsung dari tangkapan layar dashboard aktif** masing-masing sistem (bukan ilustrasi atau layar login), sehingga calon klien dapat langsung melihat keaslian sistem operasional yang dibuat. Project yang videonya belum ada masih memakai ilustrasi.

---

## Meta Pixel

Tracking **sudah terpasang tapi belum aktif**, karena Pixel ID belum ada.
Kalau `metaPixelId` di `src/config/site.ts` masih kosong, tidak ada satu pun
permintaan ke Meta — halaman tetap cepat dan tidak ada error di console.

Cara mengaktifkan:

1. Buka https://business.facebook.com/events_manager
2. Buat data source jenis **Pixel**, lalu salin **Pixel ID**.
3. Tempel ke `src/config/site.ts`, lalu deploy ulang.

Yang akan terkirim setelah diaktifkan:

| Event | Kapan |
| --- | --- |
| `PageView` | setiap halaman dibuka |
| `WhatsAppClick` | setiap tombol WA diklik, dengan asal tombol dan nama project |
| `VideoStart` | video mulai diputar |
| `VideoComplete` | video ditonton sampai habis |

Parameter iklan (UTM, `fbclid`) ikut dibaca dan ikut dikirim di setiap event,
sehingga asal kampanye bisa dibaca di Events Manager.

Asal tombol yang tercatat: `header`, `header-logo`, `hero`, `floating`,
`footer`, `final-cta`, `detail-cta`, dan `404`.

---

## Deploy ke Vercel

1. Unggah folder ini ke GitHub.
2. Di Vercel: **Add New → Project → Import** repository tersebut.
3. Vercel mengenali Astro secara otomatis. Biarkan pengaturannya default
   (`npm run build`, keluaran `dist`).
4. Setelah selesai, masukkan domain bought di **Settings → Domains**.

Sebelum deploy pertama, ganti `site` di `astro.config.mjs` dengan domain asli.
Nilai ini dipakai untuk sitemap dan tautan kanonik.

> **Catatan soal paket Vercel.** Paket Hobby ditujukan untuk penggunaan
> non-komersial. Website ini dipakai untuk mencari klien, jadi periksa syarat
> terbaru Vercel dan pertimbangkan paket berbayar.

---

## Script

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | server pengembangan |
| `npm run build` | membangun situs ke `dist/` |
| `npm run preview` | menjalankan hasil build |
| `npm run compress:video` | **mengompres video demo** (H.264 web-optimized, wajib sebelum commit) |
| `npm run check:prd` | memeriksa aturan PRD otomatis di 8 ukuran layar |
| `npm run assets:image` | membuat ulang logo, thumbnail, gambar WhatsApp |
| `npm run shots` | tangkapan layar di beberapa ukuran HP dan desktop |

### Pemeriksaan otomatis

`npm run check:prd` membuka website di browser sungguhan pada 8 ukuran layar
(320 sampai 1440 piksel) lalu memeriksa:

1. tidak ada elemen yang meluber keluar layar,
2. semua tombol dan tautan minimal 44px supaya nyaman diklik dengan jari,
3. semua teks minimal 16px supaya enak dibaca,
4. tombol WhatsApp melayar ada di setiap halaman.

Jalankan setelah `npm run build` + `npm run preview` di terminal terpisah.

---

## Catatan privasi

Semua isi website memakai **data fiktif (dummy)**, bukan data klien
sungguhan. Hal ini dinyatakan terbuka di beranda, di setiap halaman
detail, dan lewat label "Data dummy" yang menempel di area video.

Sebelum video atau teks baru ditambahkan, periksa dulu apakah ada nama
orang, nama usaha, atau nomor telepon nyata di dalamnya. Ini kewajiban
dari PRD dan melindungi klien.

---

## Yang masih perlu dilengkapi

- [ ] Domain dibeli dan DNS diarahkan ke Vercel
- [ ] Meta Pixel dibuat, lalu ID-nya diisi di `src/config/site.ts`
- [ ] Video demo untuk Toko Bangunan dan Klinik (opsional)
- [ ] Project kelima, kalau memang disiapkan
- [ ] Foto tim asli (kalau mau menampilkan wajah)
- [ ] Pesan sambutan otomatis di WhatsApp Business
- [ ] Nomor WhatsApp dan email dikonfirmasi sudah benar
- [ ] Diuji langsung di HP Android dan iPhone memakai jaringan seluler
- [ ] Satu orang non-teknis diminta menemukan tombol WhatsApp tanpa bantuan
