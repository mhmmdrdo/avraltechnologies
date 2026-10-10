# PRD Website Portofolio Avral Tech

Tanggal: 2026-10-09

Website satu halaman utama plus halaman detail per project, dengan satu tujuan: membuat pemilik usaha yang datang dari iklan Meta percaya pada Avral Tech lalu menekan tombol chat WhatsApp.

## Ringkasan dan tujuan

Avral Tech adalah tim freelancer yang mengubah proses bisnis manual (UMKM, klinik, koperasi, dan usaha umum lainnya) menjadi sistem manajemen data digital. Calon klien utamanya pemilik usaha berusia 40-60 tahun yang belum terbiasa dengan istilah teknologi dan butuh bukti sebelum percaya.

Website ini berfungsi sebagai **bukti kredibilitas**, bukan tempat transaksi. Closing terjadi di WhatsApp Business.

**Tujuan utama**

- Menjelaskan jasa Avral Tech dalam bahasa awam, dalam hitungan detik.
- Menunjukkan project nyata lewat video demo.
- Mengarahkan pengunjung ke chat WhatsApp di setiap titik keputusan.

**Bukan tujuan versi 1**

- Menjual lewat website (tidak ada pembayaran, login, atau form panjang).
- Menjadi blog atau pusat konten SEO.

## Target pengguna dan prinsip desain

Pengguna utama adalah pemilik atau pengelola usaha berusia 40-60 tahun yang datang dari iklan Meta, kebanyakan lewat HP. Mereka cenderung ragu pada hal yang tidak dipahami, malas membaca panjang, dan lebih nyaman bicara langsung.

| Prinsip | Artinya di website |
| --- | --- |
| Bahasa awam | Tidak ada istilah "database", "dashboard", "otomatisasi". Judul memakai masalah usaha, bukan nama teknologi. |
| Sedikit klik | Dari beranda ke chat WA maksimal 2 langkah. Halaman detail hanya satu level dari beranda. |
| WA selalu terlihat | Tombol WhatsApp melayang di semua halaman, tanpa perlu scroll ke atas. |
| Bukti, bukan klaim | Video demo dan wajah tim lebih diutamakan daripada deskripsi fitur. |
| Ramah HP dan mata | Teks minimal 16px, kontras tinggi, tombol besar (tinggi minimal 48px), halaman ringan. |

## Ruang lingkup versi 1

| Masuk versi 1 | Ditunda ke versi berikutnya |
| --- | --- |
| Beranda satu halaman (pembuka, galeri showcase, tentang tim, ajakan akhir) | Blog dan artikel |
| Halaman detail per project dengan video demo | Form kontak atau pendaftaran |
| Tombol WA melayang dan tombol WA kontekstual | Chatbot dan live chat |
| Meta Pixel dan pencatatan klik WA | Panel admin atau CMS |
| Deploy di Vercel dengan domain sendiri | Multi-bahasa |

Konten (daftar project, teks, video) ditulis langsung di kode. Menambah project baru berarti menambah satu entri data dan satu file video, lalu deploy ulang.

## Alur pengguna dan struktur halaman

Jalur utama calon klien, dari iklan sampai chat:

1. Melihat iklan Meta yang menyebut masalah usaha mereka, lalu menekan tombol iklan.
2. Masuk ke **beranda**: membaca 2-3 kalimat pembuka, melihat galeri showcase.
3. Menekan satu kartu showcase yang mirip usahanya, masuk ke **halaman detail** dan menonton video demo.
4. Menekan tombol "Usaha saya mirip ini, mau konsultasi", lalu WhatsApp terbuka dengan pesan yang sudah terisi.

Pengunjung yang sudah yakin lebih awal boleh melompat langsung ke WhatsApp dari langkah mana pun lewat tombol melayang. Alur tidak boleh memaksa mereka menyelesaikan semua langkah.

**Peta halaman**

| Halaman | Alamat | Fungsi |
| --- | --- | --- |
| Beranda | `/` | Menjelaskan jasa, memajang galeri, membangun kepercayaan |
| Detail project | `/project/[nama-project]` | Membuktikan lewat video, mengarahkan ke WA dengan konteks project |
| 404 | otomatis | Tombol kembali ke beranda dan tombol WA |

## Kebutuhan fungsional

Prioritas: **P0** wajib ada saat launch, **P1** diusahakan, **P2** boleh menyusul.

| Halaman | Komponen | Perilaku | Prioritas |
| --- | --- | --- | --- |
| Semua | Tombol WA melayang | Pojok kanan bawah, hijau WhatsApp, teks "Chat WhatsApp" di layar lebar. Membuka `wa.me` dengan pesan awal. | P0 |
| Semua | Header sederhana | Logo Avral Tech dan tombol "Konsultasi Gratis" (WA). Tidak ada menu rumit. | P0 |
| Beranda | Hero | Judul berupa masalah usaha, 2-3 kalimat penjelasan, satu tombol WA besar. | P0 |
| Beranda | Galeri showcase | Kartu berisi thumbnail, judul jenis usaha, satu baris masalah yang diselesaikan. Seluruh kartu bisa diklik. | P0 |
| Beranda | Tiga manfaat | Hemat waktu, data tidak salah atau hilang, bisa dipantau dari HP. Bahasa awam. | P1 |
| Beranda | Tentang tim | Foto dan nama dua anggota tim, satu kalimat tentang pengalaman. | P0 |
| Beranda | Ajakan akhir | "Belum menemukan yang cocok? Ceritakan usaha Anda" dan tombol WA. | P0 |
| Detail | Video demo | Diletakkan paling atas, durasi 1-2 menit, kontrol putar jelas, dengan teks atau narasi. | P0 |
| Detail | Masalah, solusi, hasil | Tiga blok pendek di bawah video. | P0 |
| Detail | Tombol WA kontekstual | Teks "Usaha saya mirip ini, mau konsultasi". Pesan WA otomatis menyebut nama project. | P0 |
| Detail | Project lain | Dua atau tiga kartu project lain di bawah, agar pengunjung tidak berhenti. | P1 |
| Semua | Tampilan HP dahulu | Dirancang untuk layar 360px lebih dulu, lalu diperluas ke desktop. | P0 |
| Semua | Testimoni klien | Kutipan singkat dan nama usaha, jika klien mengizinkan. | P2 |

**Format pesan WA otomatis**

- Dari beranda atau tombol melayang: "Halo Avral Tech, saya tertarik konsultasi sistem untuk usaha saya. Usaha saya bergerak di bidang ___."
- Dari halaman detail: "Halo Avral Tech, saya lihat project [nama project] dan usaha saya mirip. Saya ingin konsultasi."

## Kebutuhan teknis

Situs statis tanpa backend dan tanpa database, di-hosting di Vercel. Video dan data project ditulis langsung (hardcode) di repositori.

| Aspek | Keputusan |
| --- | --- |
| Hosting | Vercel, deploy otomatis dari GitHub setiap push ke branch utama. |
| Framework | Next.js (export statis) atau Astro. Pilih yang paling dikuasai tim. Tidak perlu CMS. |
| Data project | Satu file data (misalnya `projects.ts`) berisi nama, slug, jenis usaha, masalah, solusi, hasil, thumbnail, dan nama file video. Halaman detail dibuat otomatis dari file ini. |
| Video | File MP4 (H.264) disimpan di folder `public/videos/`. Resolusi 720p, target di bawah 15 MB per video. Setiap video punya gambar poster. |
| Pemutar | Tag `<video>` bawaan dengan `controls`, `playsinline`, `preload="metadata"`. Tidak diputar otomatis dengan suara. |
| Gambar | Thumbnail dan foto tim dikompres ke WebP. |
| Domain | Domain sendiri (misalnya avraltech.com) yang diarahkan ke Vercel, HTTPS otomatis. |
| SEO dasar | Judul dan deskripsi per halaman, gambar pratinjau (Open Graph) agar tampilan saat dibagikan di WA rapi. |

**Target performa (diukur di HP dengan jaringan 4G)**

- Beranda tampil dan bisa dipakai dalam 3 detik.
- Video tidak diunduh penuh sebelum diputar, hanya metadata.
- Tidak ada pustaka berat yang tidak dipakai.

**Catatan Vercel**

- Cek batas ukuran file dan bandwidth paket yang dipakai, terutama jika video makin banyak dan iklan membawa banyak pengunjung.
- Paket gratis (Hobby) ditujukan untuk penggunaan non-komersial. Karena website ini dipakai untuk mencari klien, periksa syarat terbaru Vercel dan pertimbangkan paket berbayar.

## Tracking dan metrik keberhasilan

Keberhasilan diukur dari jumlah chat WA berkualitas dan biayanya, bukan dari jumlah pengunjung.

**Yang dipasang**

- Meta Pixel di semua halaman (event PageView).
- Event kustom saat tombol WA ditekan, dengan keterangan asal tombol (melayang, hero, detail project, ajakan akhir) dan nama project jika ada.
- Event saat video diputar dan saat video ditonton sampai selesai.
- Parameter UTM pada link iklan agar sumber kampanye terbaca.

**Metrik**

| Metrik | Cara menghitung | Target awal |
| --- | --- | --- |
| Klik WA per kunjungan | Klik tombol WA dibagi kunjungan beranda | Ditentukan setelah 2 minggu data pertama |
| Biaya per klik WA | Biaya iklan dibagi klik WA | Dibandingkan dengan jalur iklan langsung ke WA |
| Biaya per lead berkualitas | Biaya iklan dibagi chat yang benar-benar punya usaha dan masalah | Dicatat manual di WA |
| Tontonan video | Pemutaran video dibagi kunjungan halaman detail | Pantauan, tanpa target |
| Project paling banyak memicu chat | Klik WA per halaman detail | Dipakai memilih project untuk dibuat video baru |

Tim mencatat tiap chat masuk (asal iklan, jenis usaha, lanjut ke konsultasi atau tidak) di spreadsheet sederhana, karena pelacakan lead berkualitas tidak bisa sepenuhnya otomatis.

## Konten yang harus disiapkan

Website tidak bisa diluncurkan sebelum bahan ini siap. Centang saat selesai.

- [ ] Daftar project yang akan ditampilkan (minimal 2-3) dan jenis usahanya
- [ ] Video demo per project, 1-2 menit, dengan teks atau narasi, memakai data contoh (bukan data asli klien)
- [ ] Thumbnail dan gambar poster tiap video
- [ ] Teks masalah, solusi, dan hasil per project, dalam bahasa awam
- [ ] Izin klien jika nama usahanya akan disebut
- [ ] Foto dan kalimat perkenalan dua anggota tim
- [ ] Logo Avral Tech
- [ ] Nomor WhatsApp Business dan pesan sambutan otomatis
- [ ] Teks hero: satu judul masalah dan 2-3 kalimat penjelasan
- [ ] Domain yang sudah dibeli dan akses pengaturan DNS

## Tahapan pengerjaan dan kriteria selesai

1. **Persiapan konten.** Semua daftar di bagian konten terisi. Selesai jika video dan teks untuk minimal 2 project sudah final.
2. **Desain tampilan HP.** Sketsa beranda dan halaman detail disetujui kedua anggota tim. Selesai jika tombol WA terlihat di setiap layar tanpa scroll.
3. **Pembuatan website.** Beranda, halaman detail, data project, dan tombol WA berfungsi di Vercel (alamat pratinjau). Selesai jika semua tombol membuka WhatsApp dengan pesan yang benar.
4. **Tracking.** Meta Pixel dan event klik WA terpasang. Selesai jika event terlihat di Events Manager saat diuji.
5. **Uji di perangkat nyata.** Dibuka di HP Android dan iPhone, jaringan seluler biasa. Selesai jika beranda dan video berjalan lancar, dan satu orang non-teknis bisa menemukan tombol WA tanpa dibantu.
6. **Peluncuran.** Domain terhubung, iklan Meta diarahkan ke website. Mulai dengan anggaran kecil dan bandingkan dengan jalur iklan langsung ke WA.
7. **Evaluasi 2 minggu.** Tinjau metrik, perbaiki bagian yang paling banyak ditinggalkan, tambah project baru.

## Risiko dan pertanyaan terbuka

| Risiko | Dampak | Penanganan |
| --- | --- | --- |
| Project masih sedikit atau hanya satu jenis usaha | Klinik atau koperasi merasa tidak relevan | Tampilkan yang ada dengan rapi, tambahkan ajakan "sistem disesuaikan kebutuhan usaha Anda" |
| Video terlalu besar atau lambat di jaringan seluler | Pengunjung pergi sebelum menonton | Kompres ke 720p, poster ringan, `preload="metadata"`. Cadangan: pindahkan video ke YouTube tidak terdaftar dan sematkan |
| Bandwidth atau batas paket Vercel terlampaui saat iklan ramai | Situs lambat atau terkena pembatasan | Pantau pemakaian, siapkan opsi paket berbayar atau hosting video terpisah |
| Calon klien tidak percaya pada tim baru | Chat masuk tapi tidak lanjut | Tampilkan wajah dan nama tim, testimoni jika ada, tawarkan konsultasi gratis |
| Data klien terlihat di video demo | Pelanggaran privasi | Pakai data contoh, periksa tiap video sebelum diunggah |
| Chat WA banyak tapi tidak berkualitas | Biaya per lead tinggi | Bandingkan dengan jalur iklan langsung ke WA, sempitkan target iklan |

**Pertanyaan terbuka**

- [ ] Berapa project yang siap tampil saat launch, dan dari jenis usaha apa saja?
- [ ] Apakah tim sudah punya domain, dan siapa yang memegang akses Vercel dan GitHub?
- [ ] Apakah nama klien boleh disebut di website, atau semua disamarkan?
- [ ] Kerangka kerja apa yang paling dikuasai tim (Next.js, Astro, atau lainnya)?
- [ ] Apakah akan memakai satu nomor WA untuk semua tombol atau dipisah per jenis usaha?
