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
    category: 'EFISIENSI WAKTU',
    metricNumber: '2 Jam → 1 Mnt',
    metricLabel: 'Waktu Rekap Tutup Toko',
    title: 'Hemat waktu setiap tutup toko',
    dulu: 'Lembur malam mencatat nota manual satu per satu di buku tebal sambil pegang kalkulator.',
    sekarang: 'Tutup kasir, klik satu tombol di HP, rekap omset dan laba bersih langsung selesai otomatis.',
    impactBadge: 'Pulang Lebih Cepat & Tenang',
    themeColor: 'emerald',
  },
  {
    id: 'akurasi-data',
    idx: '02',
    category: 'KEAMANAN DATA',
    metricNumber: '100% Rapi',
    metricLabel: 'Bebas Selisih Kas & Bon Hilang',
    title: 'Data tidak salah, hilang, atau tercecer',
    dulu: 'Kertas nota tercecer, tinta pudar, uang kas sering selisih tanpa jejak siapa yang mencatat.',
    sekarang: 'Semua tercatat aman di cloud, ada foto bukti nota dan riwayat transaksi yang siap dicek kapan saja.',
    impactBadge: 'Bebas Saling Curiga',
    themeColor: 'blue',
  },
  {
    id: 'pantau-hp',
    idx: '03',
    category: 'KONTROL DARI MANA SAJA',
    metricNumber: '24/7 di HP',
    metricLabel: 'Kendali Penuh Jarak Jauh',
    title: 'Bisa dipantau langsung dari HP',
    dulu: 'Pemilik harus selalu standby di lokasi usaha seharian penuh untuk mengawasi kasir dan stok.',
    sekarang: 'Cukup buka HP dari rumah atau saat bepergian, pantau penjualan dan sisa stok secara real-time.',
    impactBadge: 'Usaha Tetap Jalan Mandiri',
    themeColor: 'purple',
  },
];
