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
    slug: 'koperasi',
    title: 'Sistem Koperasi Simpan Pinjam',
    businessType: 'Koperasi',
    icon: 'users',
    accent: '#0B7D4E',
    tagline: 'Catatan anggota yang dulu bertumpuk buku, sekarang cepat dicari.',
    cardLine:
      'Catatan anggota bertumpuk di buku tebal, sekarang cepat dicari hitungan detik.',
    problem:
      'Pencatatan simpan pinjam masih manual di buku besar atau Excel. Pengurus kesulitan melacak tunggakan, perhitungan bunga dan denda rawan salah, serta uang titipan anggota sering tercampur dengan kas operasional.',
    solution:
      'Membangun sistem koperasi web terpadu yang otomatis mengelola simpanan, pengajuan kredit, jadwal angsuran, denda keterlambatan, hingga pemisahan kas riil dengan dana titipan anggota.',
    result:
      'Seluruh transaksi kas sinkron otomatis, tunggakan dan denda terpantau akurat secara real-time, serta posisi "Kas Tersedia" yang aman dibelanjakan dapat diketahui langsung tanpa risiko salah hitung.',
    dummyDataNote: DUMMY_DATA_NOTE,
    video: {
      src: '/videos/koperasi.mp4',
      poster: '/images/poster-koperasi.jpg',
      durationLabel: 'sekitar 7,5 menit',
    },
    modules: [
      {
        title: 'Dashboard & Ringkasan Keuangan',
        description:
          'KPI finansial real-time, pemantauan tunggakan, dan indikator pemisahan kas fisik dengan dana bebas belanja.',
      },
      {
        title: 'Keanggotaan',
        description:
          'Penomoran anggota otomatis, verifikasi dokumen KTP, serta pengelolaan status aktif/keluar yang aman untuk audit.',
      },
      {
        title: 'Simpanan',
        description:
          'Pengelolaan simpanan pokok, wajib, dan sukarela dengan proteksi penarikan dana dan sinkronisasi otomatis ke buku kas.',
      },
      {
        title: 'Produk & Pengajuan Pinjaman',
        description:
          'Konfigurasi metode bunga (flat/efektif), validasi plafon & tenor kredit, alur persetujuan bertingkat, dan pembuatan jadwal angsuran.',
      },
      {
        title: 'Angsuran, Tunggakan & Denda',
        description:
          'Klasifikasi umur tunggakan (aging), kalkulasi denda harian otomatis, serta alokasi prioritas bayar (denda → bunga → pokok).',
      },
      {
        title: 'Buku Kas (Arus Kas)',
        description:
          'Pencatatan mutasi kas otomatis dari simpan pinjam dan input pengeluaran operasional manual dengan filter periode.',
      },
      {
        title: 'Laporan',
        description:
          'Rekapitulasi lengkap posisi kas, data anggota, transaksi simpanan, serta kolektibilitas kredit pinjaman yang siap audit.',
      },
      {
        title: 'Pengaturan & Keamanan Sistem',
        description:
          'Parameter tarif denda fleksibel, pembagian hak akses pengguna (RBAC), dan rekam jejak aktivitas (audit trail).',
      },
    ],
  },
  {
    slug: 'lapor-bon',
    title: 'Sistem Manajemen Lapor Bon',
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
      durationLabel: 'sekitar 3 menit',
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
    title: 'Sistem Keuangan & Alokasi Dana',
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
      durationLabel: 'sekitar 3 menit',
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
  {
    slug: 'manajemen-stok-gudang',
    title: 'Sistem Manajemen Stok & Gudang',
    businessType: 'Gudang & Multi-Cabang',
    icon: 'package',
    accent: '#B45309',
    tagline: 'Perpindahan stok gudang ke cabang kini transparan, rapi, dan terpantau real-time.',
    cardLine:
      'Pencatatan stok bahan baku manual dan rawan selisih, sekarang otomatis dengan verifikasi dua arah.',
    problem:
      'Pencatatan stok dan restok harian ke cabang masih manual via buku fisik dan chat WhatsApp. Akibatnya, sering terjadi selisih barang tanpa rekam jejak, outlet kehabisan bahan baku di jam sibuk, dan pemilik usaha kesulitan memantau stok riil secara akurat.',
    solution:
      'Kami membangun sistem manajemen stok multi-cabang berbasis web dengan alur verifikasi dua arah. Setiap pengiriman gudang wajib dikonfirmasi fisik oleh cabang untuk mencatat selisih otomatis, dilengkapi hak akses terisolasi per peran dan persetujuan stok opname terpusat oleh pemilik.',
    result:
      'Pemilik dapat memantau stok gudang dan seluruh cabang secara real-time dari satu dashboard. Selisih pengiriman terdeteksi transparan, waktu koordinasi restok harian terpangkas drastis, dan laporan operasional siap diekspor ke Excel maupun PDF kapan saja.',
    dummyDataNote: '',
    video: {
      src: '/videos/manajemen-stok-gudang.mp4',
      poster: '/images/poster-manajemen-stok-gudang.jpg',
      durationLabel: 'sekitar 8 menit',
    },
    modules: [
      {
        title: 'Manajemen Mutasi & Restok Cabang',
        description:
          'Pengelolaan siklus transfer barang antar gudang dan cabang: pengajuan restok dari toko, surat jalan pengiriman gudang, serta konfirmasi fisik dengan pencatatan selisih (variance tracking).',
      },
      {
        title: 'Penerimaan & Pengeluaran Stok',
        description:
          'Pencatatan pasokan masuk dari supplier (inbound) dan pencatatan bahan keluar toko (outbound) dengan klasifikasi alasan terstandar (pemakaian, barang rusak, kedaluwarsa, atau hilang).',
      },
      {
        title: 'Audit & Stok Opname Terpusat',
        description:
          'Validasi periodik antara stok fisik dan stok sistem dengan sistem kunci otorisasi: penyesuaian saldo hanya dapat diterapkan setelah disetujui langsung oleh pemilik (owner approval).',
      },
      {
        title: 'Kartu Stok & Laporan Analitik',
        description:
          'Monitoring stok menipis (low-stock alert), buku besar mutasi barang berjalan yang tidak dapat dimanipulasi (immutable ledger/audit trail), serta ekspor laporan ke Excel dan PDF.',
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
