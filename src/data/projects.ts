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
      'Seluruh mutasi kas tercatat otomatis, keterlambatan angsuran terpantau jelas, dan dana titipan anggota terpisah rapi dari kas operasional toko.',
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
          'Ringkasan kas masuk dan keluar, daftar tunggakan anggota, serta saldo kas yang aman dibelanjakan.',
      },
      {
        title: 'Keanggotaan',
        description:
          'Penomoran anggota otomatis, verifikasi dokumen KTP, serta status aktif atau keluar yang tercatat rapi.',
      },
      {
        title: 'Simpanan',
        description:
          'Pengelolaan simpanan pokok, wajib, dan sukarela dengan proteksi penarikan dana serta pencatatan otomatis ke buku kas.',
      },
      {
        title: 'Produk & Pengajuan Pinjaman',
        description:
          'Pilihan metode bunga flat atau efektif, batas maksimal pinjaman, alur persetujuan, dan jadwal angsuran.',
      },
      {
        title: 'Angsuran, Tunggakan & Denda',
        description:
          'Daftar pinjaman yang lewat jatuh tempo, hitungan denda harian otomatis, dan pembagian bayar pokok serta bunga.',
      },
      {
        title: 'Buku Kas (Arus Kas)',
        description:
          'Pencatatan mutasi kas otomatis dari simpan pinjam dan pengeluaran operasional dengan filter tanggal.',
      },
      {
        title: 'Laporan',
        description:
          'Rekapitulasi posisi kas, data anggota, transaksi simpanan, serta status kelancaran pinjaman.',
      },
      {
        title: 'Pengaturan & Keamanan Sistem',
        description:
          'Aturan tarif denda yang fleksibel, pemisahan hak akses staf dan pengurus, serta catatan riwayat setiap transaksi.',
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
      'Pengeluaran operasional toko masih mengandalkan tumpukan kertas bon fisik yang rentan hilang, tercecer, atau tintanya memudar sebelum sempat direkap. Pemilik usaha harus meluangkan waktu berjam-jam untuk mencatat ulang nota secara manual setiap tutup toko.',
    solution:
      'Kami membuat aplikasi pelaporan kas berbasis web yang ringan dan ramah ponsel. Karyawan cukup memotret nota belanja dan memasukkan rincian pengeluaran dari smartphone. Data transaksi dan foto bukti fisik otomatis tersimpan rapi, lengkap dengan verifikasi admin sebelum disetujui.',
    result:
      'Semua bukti nota tersimpan rapi tanpa perlu ditulis ulang. Waktu rekap tutup toko selesai lebih cepat, pengeluaran tercatat jelas dengan foto aslinya, dan laporan keuangan bisa diekspor ke Excel kapan saja.',
    dummyDataNote: DUMMY_DATA_NOTE,
    video: {
      src: '/videos/lapor-bon.mp4',
      poster: '/images/poster-lapor-bon.jpg',
      durationLabel: 'sekitar 3 menit',
    },
    modules: [
      {
        title: 'Pelaporan Staf Toko',
        description:
          'Akses cepat lewat tautan WhatsApp untuk memotret nota belanja langsung dari kamera ponsel dan mencatat biaya tanpa instal aplikasi rumit.',
      },
      {
        title: 'Verifikasi & Persetujuan',
        description:
          'Pemeriksaan foto struk fisik berdampingan dengan nominal input, persetujuan satu klik, dan catatan revisi admin.',
      },
      {
        title: 'Ringkasan Kas & Pengeluaran',
        description:
          'Total belanja harian dan bulanan yang terhitung otomatis, grafik pos biaya terbesar, dan pengingat bon yang belum diperiksa.',
      },
      {
        title: 'Manajemen Data & Ekspor',
        description:
          'Pengaturan akses akun staf toko, penyesuaian kategori biaya, serta ekspor rekapitulasi pengeluaran ke Excel atau CSV.',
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
      'Pengajuan anggaran, reimbursement, dan transfer kas dari cabang masih memakai dokumen fisik atau chat WhatsApp. Kantor pusat kesulitan memvalidasi keaslian nota, proses persetujuan lambat, dan rekap mutasi kas antar daerah sering selisih perhitungan.',
    solution:
      'Membangun portal keuangan organisasi terpusat untuk Admin Pusat dan Bendahara Cabang. Dilengkapi pengajuan dana online, lampiran foto nota digital, alur persetujuan bertingkat, serta pencatatan otomatis ke buku kas.',
    result:
      'Setiap pengajuan dan pencairan kas tercatat jelas dengan arsip nota digital. Laporan arus kas dan kuitansi siap dicetak atau diekspor ke Excel dan PDF.',
    dummyDataNote:
      'Seluruh isi video di bawah adalah data fiktif (dummy) yang dibuat khusus untuk keperluan demo: nama orang, nama daerah, nomor rekening, dan nominal semuanya bukan data sungguhan. Sistem yang kami buat akan disesuaikan dengan kebutuhan organisasi Anda.',
    video: {
      src: '/videos/keuangan-organisasi.mp4',
      poster: '/images/poster-keuangan-organisasi.jpg',
      durationLabel: 'sekitar 3 menit',
    },
    modules: [
      {
        title: 'Dashboard Keuangan',
        description:
          'Ringkasan saldo kas organisasi, grafik pemasukan pengeluaran bulanan, dan status pengajuan dana dalam satu layar.',
      },
      {
        title: 'Transaksi Kas',
        description:
          'Pencatatan kas masuk dan keluar dengan pencairan otomatis, cetak kuitansi PDF, dan ekspor rekap ke Excel.',
      },
      {
        title: 'Program Tahunan',
        description:
          'Pengajuan rencana anggaran cabang dengan persetujuan bertingkat dan ekspor rincian ke PDF serta Excel.',
      },
      {
        title: 'Klaim Pengeluaran (Reimburse)',
        description:
          'Klaim biaya operasional cabang dengan lampiran foto nota digital, catatan revisi, dan status pencairan.',
      },
      {
        title: 'Transfer ke Daerah',
        description:
          'Alokasi dan pencatatan transfer kas pusat ke cabang dengan validasi nomor rekening dan bukti transfer.',
      },
      {
        title: 'Inventaris Aset',
        description:
          'Pengajuan pengadaan barang, pembaruan kondisi fisik aset, dan arsip foto dokumen perolehan.',
      },
      {
        title: 'Riwayat Pengajuan',
        description:
          'Daftar seluruh pengajuan dana dengan filter tanggal, status persetujuan, dan opsi ekspor Excel.',
      },
      {
        title: 'Profil Cabang',
        description:
          'Data identitas cabang, narahubung resmi, dan informasi rekening bank untuk pencairan dana.',
      },
      {
        title: 'Pengaturan Akun & Hak Akses',
        description:
          'Pengaturan data cabang serta akun pengguna dengan pemisahan wewenang Admin Pusat dan Bendahara Cabang.',
      },
    ],
  },
  {
    slug: 'manajemen-stok-gudang',
    title: 'Sistem Manajemen Stok & Gudang',
    businessType: 'Gudang & Multi-Cabang',
    icon: 'package',
    accent: '#B45309',
    tagline: 'Perpindahan stok gudang ke cabang tercatat rapi dengan verifikasi fisik.',
    cardLine:
      'Pencatatan stok bahan baku manual dan rawan selisih, sekarang otomatis dengan verifikasi dua arah.',
    problem:
      'Pencatatan stok dan restok harian ke cabang masih manual via buku fisik dan chat WhatsApp. Akibatnya, sering terjadi selisih barang tanpa rekam jejak, outlet kehabisan bahan baku di jam sibuk, dan pemilik usaha kesulitan memantau stok riil secara akurat.',
    solution:
      'Kami membangun sistem manajemen stok multi-cabang berbasis web dengan alur verifikasi dua arah. Setiap pengiriman gudang wajib dikonfirmasi fisik oleh cabang untuk mencatat selisih otomatis, dilengkapi hak akses per peran dan persetujuan stok opname oleh pemilik.',
    result:
      'Pemilik dapat memantau sisa stok gudang dan seluruh cabang dari satu layar. Selisih barang kirim langsung terdeteksi saat diterima cabang, dan laporan stok siap diekspor ke Excel atau PDF.',
    dummyDataNote: '',
    video: {
      src: '/videos/manajemen-stok-gudang.mp4',
      poster: '/images/poster-manajemen-stok-gudang.jpg',
      durationLabel: 'sekitar 8 menit',
    },
    modules: [
      {
        title: 'Mutasi & Restok Antar Cabang',
        description:
          'Alur pengiriman barang antar cabang: pengajuan restok dari toko, surat jalan gudang, dan konfirmasi barang tiba dengan catatan selisih jika ada yang kurang.',
      },
      {
        title: 'Penerimaan & Pengeluaran Stok',
        description:
          'Pencatatan pasokan masuk dari pemasok serta bahan keluar toko dengan rincian alasan jelas seperti pemakaian, barang rusak, kedaluwarsa, atau hilang.',
      },
      {
        title: 'Pemeriksaan Stok Opname',
        description:
          'Pemeriksaan berkala antara stok fisik dan catatan sistem: penyesuaian angka stok baru bisa disimpan setelah disetujui oleh pemilik usaha.',
      },
      {
        title: 'Kartu Stok & Laporan Mutasi',
        description:
          'Peringatan saat persediaan bahan menipis, buku riwayat mutasi barang yang tidak bisa diedit sembarangan, serta laporan yang siap diekspor ke Excel dan PDF.',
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
