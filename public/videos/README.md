# Video Demo Showcase (Avral Tech)

Folder ini berisi video demo yang **sudah dikompresi dan siap tayang** di website.

| Berkas | Proyek | Resolusi | Durasi | Ukuran Hasil |
| :--- | :--- | :---: | :---: | :---: |
| `keuangan-organisasi.mp4` | Sistem Keuangan & Alokasi Dana | 1440 × 810 | ~3 menit (03:18) | **14,2 MB** |
| `lapor-bon.mp4` | Sistem Manajemen Lapor Bon | 1440 × 810 | ~3 menit (03:10) | **15,8 MB** |
| `koperasi.mp4` | Sistem Koperasi Simpan Pinjam | 1440 × 810 | ~7,5 menit (07:33) | **31,5 MB** |
| `manajemen-stok-gudang.mp4` | Sistem Manajemen Stok & Gudang | 1280 × 720 | ~8 menit (07:55) | **24,9 MB** |

Semua video di folder ini berformat **Web-Optimized MP4 (H.264 Main Profile + AAC Audio)** dengan flag `+faststart` (video dapat langsung diputar secara instan di HP Android, iPhone, dan Laptop tanpa jeda *buffering*).

---

## ⚠️ ATURAN PENTING: Video Mentah Wajib Dikompresi Terlebih Dahulu

1. **Jangan pernah meng-commit file video mentah (raw screen recording) ke Git!**
   - File mentah dari screen recorder biasanya berukuran **150 MB hingga 500 MB+**.
   - **GitHub secara tegas menolak (*reject*)** push yang memuat file berukuran di atas 100 MB (`remote: error: GH001: Large files detected`).
   - Vercel juga memiliki batasan ukuran paket deploy.
2. **Proteksi `.gitignore`:**
   - Seluruh file video mentah di luar folder ini (`*.mp4`, `*.mov`, `*.avi`, `*.webm`, dll.) telah didaftarkan di [`.gitignore`](file:///d:/a/Portofolio/.gitignore) agar tidak sengaja terdorong ke repository.
   - **Hanya** file video yang berada di dalam `public/videos/*.mp4` yang diizinkan masuk ke repository.

---

## Cara Menambah / Mengompresi Video Baru

Kami telah menyediakan script kompresi otomatis di [`scripts/compress-video.mjs`](file:///d:/a/Portofolio/scripts/compress-video.mjs) yang memanfaatkan library `ffmpeg-static` bawaan proyek.

### Opsi A: Kompresi File Spesifik
Jika Anda memiliki file rekaman video baru di mana saja di komputer Anda:

```bash
npm run compress:video -- "path/ke/file-video-mentah.mp4" slug-project
```

**Contoh:**
```bash
npm run compress:video -- "D:/rekaman/toko-bangunan.mp4" toko-bangunan
```
Hasil kompresi otomatis disimpan di `public/videos/toko-bangunan.mp4`.

---

### Opsi B: Batch Otomatis
Jika Anda menaruh file export video (misal `export-*.mp4`) di root folder proyek atau di folder `_tmp/`, jalankan saja:

```bash
npm run compress:video
```
Script akan mendeteksi file dan mengompresnya secara batch ke `public/videos/`.

---

## Standar Teknis Kompresi
- **Codec Video:** H.264 (`libx264`), profile `main`, level `4.0`, format piksel `yuv420p` (kompatibel di semua browser HP & PC).
- **Resolusi:** 100% resolusi asli tanpa *downscaling* (`scale=trunc(iw/2)*2:trunc(ih/2)*2`). Teks dashboard dan nominal angka tetap tajam terbaca.
- **Tingkat Kompresi:** CRF 28 (menghemat ukuran ~90% - 95% untuk antarmuka web statis).
- **Audio:** AAC Stereo 96 kbps (suara narasi demo tetap jernih).
- **FastStart:** `-movflags +faststart` (memindahkan indeks *moov atom* ke awal file untuk streaming instan).
