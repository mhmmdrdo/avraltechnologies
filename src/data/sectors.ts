// src/data/sectors.ts
// Direktori Sektor Usaha yang Fleksibel & Mudah Ditambah/Dikurangi (Termasuk FnB, Toko, Klinik, Koperasi, dll.)

export interface SectorItem {
  id: string;
  idx: string;
  title: string;
  badge: string;
  description: string;
  features: string[];
  icon: 'shop' | 'coffee' | 'clinic' | 'users' | 'building';
  accentColor: string;
  badgeStyle: string;
}

export const sectors: SectorItem[] = [
  {
    id: 'toko',
    idx: '01',
    title: 'Toko & UMKM Retail',
    badge: 'Kasir & Stok Toko',
    description: 'Catat stok barang masuk dan keluar, barcode scanner, kasir cepat, dan rekap harian tanpa ribet.',
    features: ['Kasir & Cetak Struk', 'Stok Barang & Barcode', 'Rekap Penjualan Harian'],
    icon: 'shop',
    accentColor: '#1E4E8C',
    badgeStyle: 'bg-blue-50 text-blue-900 border-blue-200',
  },
  {
    id: 'fnb',
    idx: '02',
    title: 'Kafe, Resto & FnB',
    badge: 'Kasir Meja & Dapur',
    description: 'Pencatatan nomor meja, tiket pesanan dapur, stok bahan baku harian, dan pantau kasir shift tanpa selisih.',
    features: ['Pencatatan Nomor Meja', 'Tiket Pesanan Dapur', 'Pantau Stok Bahan Baku'],
    icon: 'coffee',
    accentColor: '#B45309',
    badgeStyle: 'bg-amber-50 text-amber-950 border-amber-200',
  },
  {
    id: 'klinik',
    idx: '03',
    title: 'Klinik & Praktik Dokter',
    badge: 'Antrean & Rekam Medis',
    description: 'Daftar pasien tertib, rekam medis digital, jadwal dokter, serta kasir tindakan dan obat yang rapi.',
    features: ['Nomor Antrean Pasien', 'Rekam Medis Digital', 'Kasir Tindakan & Apotek'],
    icon: 'clinic',
    accentColor: '#0F766E',
    badgeStyle: 'bg-teal-50 text-teal-950 border-teal-200',
  },
  {
    id: 'koperasi',
    idx: '04',
    title: 'Koperasi & BMT',
    badge: 'Simpan Pinjam',
    description: 'Buku kas otomatis, pencatatan simpan pinjam, perhitungan angsuran, dan saldo anggota selalu rapi.',
    features: ['Kelola Simpan Pinjam', 'Jadwal Angsuran & Denda', 'Pemisahan Kas & Simpanan'],
    icon: 'users',
    accentColor: '#0B7D4E',
    badgeStyle: 'bg-emerald-50 text-emerald-950 border-emerald-200',
  },
  {
    id: 'organisasi',
    idx: '05',
    title: 'Organisasi & Yayasan',
    badge: 'Keuangan & Pengajuan',
    description: 'Pengajuan dana cabang, kuitansi digital, persetujuan bertingkat, dan laporan kas transparan.',
    features: ['Pengajuan Kas Berjenjang', 'Arsip Digital Nota & Bukti', 'Laporan Kas Transparan'],
    icon: 'building',
    accentColor: '#4338CA',
    badgeStyle: 'bg-indigo-50 text-indigo-950 border-indigo-200',
  },
];
