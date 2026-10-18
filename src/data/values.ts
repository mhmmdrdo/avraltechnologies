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
    title: 'Hemat waktu setiap tutup toko',
    dulu: 'Lembur malam mencatat nota manual satu per satu di buku tebal sambil pegang kalkulator.',
    sekarang: 'Tutup kasir, klik satu tombol di HP, rekap omzet dan laba bersih langsung keluar otomatis.',
    impactBadge: 'Toko Cepat Tutup & Tenang',
    themeColor: 'emerald',
  },
  {
    id: 'akurasi-data',
    idx: '02',
    category: 'CATATAN KAS',
    metricNumber: '100% Rapi',
    metricLabel: 'Bebas Selisih Kas & Bon Hilang',
    title: 'Nota dan angka kas tidak tercecer',
    dulu: 'Kertas nota tercecer, tinta memudar, dan uang kas sering selisih tanpa jejak siapa yang mencatat.',
    sekarang: 'Semua tersimpan rapi dengan foto bukti nota dan catatan transaksi yang jelas.',
    impactBadge: 'Setiap Bon Ada Buktinya',
    themeColor: 'blue',
  },
  {
    id: 'pantau-hp',
    idx: '03',
    category: 'PANTAU DARI HP',
    metricNumber: 'Kapan Saja di HP',
    metricLabel: 'Pantau dari Mana Saja',
    title: 'Bisa dipantau langsung dari HP',
    dulu: 'Pemilik harus berada di lokasi toko seharian hanya untuk memeriksa kasir dan sisa barang.',
    sekarang: 'Cukup buka HP dari rumah atau perjalanan, data penjualan dan sisa stok langsung terlihat.',
    impactBadge: 'Bisa Dilihat Kapan Saja',
    themeColor: 'purple',
  },
];
