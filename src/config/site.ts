/**
 * Konfigurasi satu-satunya yang perlu diubah saat launching.
 * Semua nomor telepon, email, dan Pixel ID dibaca dari file ini.
 */
export const site = {
  brand: 'Avral Technologies',
  tagline: 'Web • Mobile • Data Management',
  address: 'Jl. Bata No.91 Taman Karya, Kecamatan Tampan, Pekanbaru, Riau',
  city: 'Pekanbaru, Riau',

  /**
   * Nomor WhatsApp Business dalam format INTERNASIONAL:
   * tanpa "+", tanpa spasi, tanpa tanda hubung.
   * Contoh: 628xxxxxxxxx
   * Memakai wa.me, jadi nomor tidak boleh diawali 0.
   */
  whatsapp: '628218456129',

  /** Bentuk yang enak dibaca manusia, dipakai di footer. */
  whatsappDisplay: '0821-8456-129',

  /**
   * Email sengaja dikosongkan: Avral Tech belum punya alamat email resmi,
   * dan menampilkan email yang tidak aktif hanya membuat calon klien
   * hesitate menghubungi.
   *
   * Kalau nanti sudah ada email, isi di sini, bagian "Hubungi Kami"
   * di footer akan muncul otomatis dengan sendirinya.
   */
  email: '',

  hours: 'Senin - Jumat, 08.00 - 20.00 WIB',
  weekendHours: 'Sabtu, 09.00 - 17.00 WIB',
  replyTime: 'Gratis, tanpa kewajiban. Biasanya kami balas dalam hitungan menit.',

  /**
   * Meta Pixel ID (angka 15-16 digit dari Meta Business Suite > Events Manager).
   *
   * KOSONGKAN = seluruh tracking otomatis tidak aktif dan tidak memanggil
   * script pihak ketiga sama sekali. Tidak ada error di console.
   *
   * Cara mengaktifkan:
   * 1. Buka https://business.facebook.com/events_manager
   * 2. Pilih data source Pixel -> "Settings" -> salin "Pixel ID"
   * 3. Tempel di sini, lalu deploy ulang.
   */
  metaPixelId: '',
} as const;
