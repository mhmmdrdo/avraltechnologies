import type { IconName } from '../lib/icons';

export interface ProjectVideo {
  /** File MP4 H.264 720p, di bawah 15 MB. Taruh di /public/videos/ */
  src: string;
  /** Gambar poster JPG, ringan. Taruh di /public/images/ */
  poster: string;
  /** Teks durasi yang tampil di bawah pemutar, mis. "sekitar 1,5 menit" */
  durationLabel: string;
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
      'Pengeluaran toko dicatat dari kertas bon yang menumpuk. Sulit tahu berapa pengeluaran sebenarnya setiap hari, dan sering ada bon yang hilang atau tidak terbaca.',
    solution:
      'Cukup foto bon dari HP, lalu sistem ikut menghitung dan menjadikannya catatan pengeluaran yang rapi.',
    result:
      'Semua pengeluaran tercatat tanpa perlu tulis ulang, dan laporan kas usaha bisa dilihat kapan saja.',
    dummyDataNote: DUMMY_DATA_NOTE,
    video: {
      src: '/videos/lapor-bon.mp4',
      poster: '/images/poster-lapor-bon.jpg',
      durationLabel: 'sekitar 1,5 menit',
    },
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
      'Pengajuan dana masuk lewat pesan dan berkas yang bertebaran. Sulit tahu mana yang sudah disetujui, siapa yang mengajukan, dan berapa sisa anggaran yang masih tersedia.',
    solution:
      'Satu sistem untuk pengajuan dana, persetujuan sesuai peran, pencatatan aset dan rekening, sampai laporan keuangan bulanan.',
    result:
      'Setiap dana punya riwayat yang jelas, anggaran mudah dipantau, dan laporan bulanan tinggal diunduh.',
    dummyDataNote:
      'Seluruh isi video di bawah adalah data fiktif (dummy) yang dibuat khusus untuk keperluan showcase: nama orang, nama daerah, nomor rekening, dan nominal semuanya bukan data sungguhan. Sistem yang kami buat akan disesuaikan dengan kebutuhan organisasi Anda.',
    video: {
      src: '/videos/keuangan-organisasi.mp4',
      poster: '/images/poster-keuangan-organisasi.jpg',
      durationLabel: 'sekitar 1,5 menit',
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Project lain, dipakai di bagian "Project lainnya". */
export function getOtherProjects(slug: string, limit = 2): Project[] {
  return projects.filter((project) => project.slug !== slug).slice(0, limit);
}
