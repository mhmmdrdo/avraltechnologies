import type { IconName } from '../lib/icons';

export interface ProjectVideo {
  /** File MP4 H.264 720p, di bawah 15 MB. Taruh di /public/videos/ */
  src: string;
  /** Gambar poster JPG, ringan. Taruh di /public/images/ */
  poster: string;
  /** Teks durasi yang tampil di bawah pemutar, mis. "sekitar 1,5 menit" */
  durationLabel: string;
}

export interface ProjectModule {
  /** Nama modul, mis. "Dashboard" atau "Transaksi". */
  title: string;
  /** Satu kalimat ringkas menjelaskan fungsi utama modul. */
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Jenis usaha, tampil sebagai label kecil di kartu. */
  businessType: string;
  icon: IconName;
  accent: string;
  /** Satu kalimat di bawah judul pada halaman detail. */
  tagline: string;
  /** Satu baris masalah yang diselesaikan, dipakai di kartu galeri. */
  cardLine: string;
  problem: string;
  solution: string;
  result: string;
  /**
   * Semua isi website memakai data contoh, bukan data klien sungguhan.
   * Sistem yang kami buat disesuaikan dengan kebutuhan usaha Anda.
   */
  dummyDataNote: string;
  /**
   * null berarti video demo belum tersedia. Halaman tetap tampil utuh,
   * hanya bagian videonya diganti ilustrasi dan pengingat.
   */
  video: ProjectVideo | null;
  /**
   * Modul/fitur utama yang dibangun dalam project ini.
   * Array kosong berarti bagian modul tidak akan ditampilkan.
   */
  modules: ProjectModule[];
}

export const DUMMY_DATA_NOTE =
  'Seluruh nama, nomor, dan nominal yang tampil di halaman ini adalah data fiktif (dummy) yang sengaja dibuat untuk keperluan demo. Tidak ada data klien sungguhan di dalamnya.';

export const projects: Project[] = [
  {
    slug: 'toko-bangunan',
    title: 'Sistem Kasir dan Stok untuk Toko Bangunan',
    businessType: 'Toko Bangunan',
    icon: 'storefront',
    accent: '#1E4E8C',
    tagline: 'Dari catatan buku ke satu layar yang rapi.',
    cardLine:
      'Stok sering selisih, sekarang otomatis tercatat setiap ada transaksi.',
    problem:
      'Stok barang sering selisih dan penjualan dicatat di buku. Sulit tahu barang apa yang benar-benar ada, dan berapa untung rugi setiap hari.',
    solution:
      'Satu sistem untuk kasir, stok barang, dan laporan harian yang bisa dibuka dari HP kapan saja.',
    result:
      'Stok tercatat otomatis setiap transaksi, dan laporan harian siap dilihat tanpa perlu menghitung manual.',
    dummyDataNote: DUMMY_DATA_NOTE,
    video: null,
    modules: [],
  },
  {
    slug: 'klinik',
    title: 'Sistem Pendaftaran Pasien untuk Klinik',
    businessType: 'Klinik',
    icon: 'medical',
    accent: '#1E4E8C',
    tagline: 'Antrean rapi, berkas pasien tidak hilang lagi.',
    cardLine:
      'Antrean berantakan dan berkas hilang, sekarang tertata rapi dan cepat.',
    problem:
      'Pasien datang menumpuk, nomor antrean sering lupa, dan berkas pemeriksaan hilang di tumpukan kertas.',
    solution:
      'Satu tempat untuk daftar pasien, nomor antrean, dan riwayat berobat yang bisa dibuka kasir maupun dokter.',
    result:
      'Antrean tertata, berkas pasien mudah dicari, dan laporan kunjungan harian langsung terlihat.',
    dummyDataNote: DUMMY_DATA_NOTE,
    video: null,
    modules: [],
  },
  {
    slug: 'koperasi',
    title: 'Sistem Simpan Pinjam untuk Koperasi',
    businessType: 'Koperasi',
    icon: 'users',
    accent: '#0B7D4E',
    tagline: 'Catatan anggota yang dulu bertumpuk buku, sekarang cepat dicari.',
    cardLine:
      'Catatan anggota bertumpuk di buku tebal, sekarang cepat dicari hitungan detik.',
    problem:
      'Data anggota, simpanan, dan pinjaman dicatat di buku. Sulit mencari riwayat satu anggota, dan sering tidak cocok dengan uang yang ada di tangan.',
    solution:
      'Satu sistem untuk simpanan, peminjaman, dan persetujuan, lengkap dengan buku kas serta laporan bulanan.',
    result:
      'Riwayat anggota cepat dicari, persetujuan pinjaman lebih tertata, dan laporan bulanan siap dilihat.',
    dummyDataNote: DUMMY_DATA_NOTE,
    video: {
      src: '/videos/koperasi.mp4',
      poster: '/images/poster-koperasi.jpg',
      durationLabel: 'sekitar 2,5 menit',
    },
    modules: [],
  },
  {
    slug: 'lapor-bon',
    title: 'Sistem Manajemen Lapor Bon untuk Toko',
    businessType: 'Toko dan UMKM',
    icon: 'receipt',
    accent: '#0B7D4E',
    tagline: 'Bon kertas jadi catatan otomatis, tanpa tulis ulang.',
    cardLine:
      'Bon kertas menumpuk dan dicatat manual, sekarang cukup foto lalu langsung rapi.',
    problem:
      'Pengeluaran operasional toko masih mengandalkan tumpukan kertas bon fisik yang rentan hilang, tercecer, atau tintanya memudar sebelum sempat direkap. Akibatnya, pemilik usaha harus meluangkan waktu berjam-jam untuk mencatat ulang nota secara manual setiap tutup toko, sehingga total pengeluaran harian sulit dipantau secara akurat dan real-time.',
    solution:
      'Kami mengembangkan aplikasi pelaporan kas berbasis web yang ringan dan ramah ponsel. Karyawan cukup memotret nota belanja dan memasukkan rincian pengeluaran langsung dari smartphone tanpa perlu instalasi aplikasi rumit. Data transaksi dan foto bukti fisik otomatis terarsip aman di cloud, dilengkapi panel verifikasi bagi admin untuk memvalidasi setiap bon sebelum disetujui.',
    result:
      'Semua bukti transaksi kini terdokumentasi rapi secara digital tanpa perlu proses tulis ulang manual, memangkas waktu rekapitulasi harian dari berjam-jam menjadi hitungan detik. Arus kas keluar tercatat transparan, risiko bon hilang hilang sepenuhnya, dan laporan keuangan toko siap diakses serta diekspor kapan saja.',
    dummyDataNote: DUMMY_DATA_NOTE,
    video: {
      src: '/videos/lapor-bon.mp4',
      poster: '/images/poster-lapor-bon.jpg',
      durationLabel: 'sekitar 1,5 menit',
    },
    modules: [
      {
        title: 'Pelaporan Karyawan (Mobile Portal)',
        description:
          'Akses cepat via magic link WhatsApp untuk foto struk belanja langsung dari kamera ponsel dan input rincian biaya tanpa instal aplikasi.',
      },
      {
        title: 'Verifikasi & Approval (Panel Kontrol)',
        description:
          'Pemeriksaan foto struk fisik berdampingan dengan nominal input, persetujuan satu klik, dan catatan revisi admin.',
      },
      {
        title: 'Dashboard & Analitik Kas',
        description:
          'Pemantauan akumulasi pengeluaran harian hingga bulanan secara real-time, grafik pos belanja, dan peringatan bon tertunda.',
      },
      {
        title: 'Manajemen Data & Ekspor',
        description:
          'Pengelolaan akses staf toko, penyesuaian kategori biaya, serta ekspor rekapitulasi pengeluaran ke Excel atau CSV.',
      },
    ],
  },
  {
    slug: 'keuangan-organisasi',
    title: 'Sistem Keuangan untuk Organisasi',
    businessType: 'Organisasi',
    icon: 'cash',
    accent: '#1E4E8C',
    tagline: 'Pengajuan dan persetujuan keuangan, semuanya punya jejak.',
    cardLine:
      'Pengajuan dana datang lewat pesan bercampur, sekarang rapi dan mudah ditinjau.',
    problem:
      'Pengajuan anggaran, bantuan/reimburse, dan transfer kas dari pengurus cabang masih memakai dokumen fisik atau chat manual. Kantor pusat kesulitan memvalidasi keaslian nota, proses approval berbelit-belit, dan rekap mutasi kas antar daerah sering mengalami selisih perhitungan.',
    solution:
      'Membangun web portal keuangan organisasi terpusat berbasis multi-role (Admin Pusat & Bendahara Cabang). Dilengkapi digitalisasi pengajuan dana, validasi bukti nota secara digital, approval bertingkat otomatis, serta integrasi pencairan langsung ke buku kas.',
    result:
      'Seluruh pengajuan dan pencairan kas tercatat rapi secara transparan dan real-time, bukti transaksi terarsip aman tanpa risiko hilang, serta laporan kas dan kuitansi siap diekspor ke Excel & PDF kapan saja.',
    dummyDataNote:
      'Seluruh isi video di bawah adalah data fiktif (dummy) yang dibuat khusus untuk keperluan showcase: nama orang, nama daerah, nomor rekening, dan nominal semuanya bukan data sungguhan. Sistem yang kami buat akan disesuaikan dengan kebutuhan organisasi Anda.',
    video: {
      src: '/videos/keuangan-organisasi.mp4',
      poster: '/images/poster-keuangan-organisasi.jpg',
      durationLabel: 'sekitar 1,5 menit',
    },
    modules: [
      {
        title: 'Dashboard',
        description:
          'Pemantauan saldo kas real-time, grafik arus kas bulanan, dan widget status pengajuan dalam satu layar.',
      },
      {
        title: 'Transaksi',
        description:
          'Pencatatan kas masuk & keluar dengan pencairan otomatis, serta ekspor kuitansi ke PDF dan rekap ke Excel.',
      },
      {
        title: 'Program Tahunan',
        description:
          'Pengajuan rencana anggaran cabang dengan approval bertingkat dan ekspor dokumen rincian ke PDF & Excel.',
      },
      {
        title: 'Bantuan (Reimburse)',
        description:
          'Klaim pengeluaran cabang lengkap dengan upload bukti nota digital, revisi berkas, dan pelacakan pencairan.',
      },
      {
        title: 'Transfer ke Daerah',
        description:
          'Alokasi dan pencatatan transfer kas pusat ke cabang dengan validasi rekening dan ekspor bukti transfer.',
      },
      {
        title: 'Aset (Inventaris)',
        description:
          'Pengajuan pengadaan barang, pembaruan kondisi fisik aset, dan arsip foto atau dokumen perolehan.',
      },
      {
        title: 'History Pengajuan',
        description:
          'Rekapitulasi seluruh pengajuan dalam satu tabel audit terpusat dengan filter lanjutan dan ekspor Excel.',
      },
      {
        title: 'Profil Cabang',
        description:
          'Pengaturan identitas cabang, alamat, narahubung resmi, dan informasi rekening bank untuk pencairan dana.',
      },
      {
        title: 'Master Data',
        description:
          'Manajemen data cabang/daerah dan akun pengguna dengan pembagian hak akses Admin Pusat vs Bendahara Cabang.',
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Project lain, dipakai di bagian "Project lainnya". */
export function getOtherProjects(slug: string, limit = 2): Project[] {
  return projects.filter((project) => project.slug !== slug).slice(0, limit);
}
