// src/data/values.ts
// Data Transformasi Hasil Nyata (Bento Metrik & Perbandingan Dulu vs Sekarang)

export interface TransformationValue {
  id: string;
  idx: string;
  category: string;
  metricNumber: string;
  metricLabel: string;
  title: string;
  dulu: string;
  sekarang: string;
  impactBadge: string;
  themeColor: string;
}

export const transformations: TransformationValue[] = [
  {
    id: 'hemat-waktu',
    idx: '01',
    category: 'WAKTU REKAP',
    metricNumber: '2 Jam → 1 Mnt',
    metricLabel: 'Waktu Rekap Tutup Toko',
    title: 'Waktu rekap harian lebih singkat',
    dulu: 'Menyita waktu berjam-jam setiap malam hanya untuk menghitung ulang tumpukan nota bon memakai kalkulator.',
    sekarang: 'Rekap kas masuk, kas keluar, dan omzet harian selesai dalam hitungan detik begitu kasir ditutup.',
    impactBadge: 'Toko Cepat Tutup & Tenang',
    themeColor: 'emerald',
  },
  {
    id: 'akurasi-data',
    idx: '02',
    category: 'CATATAN KAS',
    metricNumber: '100% Rapi',
    metricLabel: 'Bebas Selisih Kas & Bon Hilang',
    title: 'Bukti transaksi dan kas tersimpan aman',
    dulu: 'Kertas nota berserakan di laci kasir, tulisan tangan sulit dibaca, dan kas sering selisih tanpa jejak.',
    sekarang: 'Seluruh pengeluaran dan pemasukan tersimpan rapi lengkap dengan foto struk aslinya.',
    impactBadge: 'Setiap Bon Ada Buktinya',
    themeColor: 'blue',
  },
  {
    id: 'pantau-hp',
    idx: '03',
    category: 'PANTAU DARI HP',
    metricNumber: 'Kapan Saja di HP',
    metricLabel: 'Pantau dari Mana Saja',
    title: 'Operasional terpantau dari mana saja',
    dulu: 'Anda harus berada di lokasi usaha seharian penuh untuk memastikan karyawan mencatat transaksi dengan benar.',
    sekarang: 'Cukup buka browser di ponsel dari rumah atau perjalanan untuk memeriksa laporan hari ini.',
    impactBadge: 'Bisa Dilihat Kapan Saja',
    themeColor: 'purple',
  },
];
