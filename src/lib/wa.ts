import { site } from '../config/site';

/**
 * Pesan bawaan umum (sesuai PRD):
 */
export const DEFAULT_WA_MESSAGE =
  'Halo Avral Technologies, saya tertarik konsultasi sistem untuk usaha saya. Usaha saya bergerak di bidang ___.';

/** Pesan dari tombol utama Hero */
export const HERO_WA_MESSAGE =
  'Halo Avral Technologies, saya tertarik merapikan pencatatan usaha saya. Mau tanya-tanya dulu tentang sistemnya.';

/** Pesan dari kartu Sektor Kustom / Usaha Lainnya */
export const CUSTOM_SECTOR_WA_MESSAGE =
  'Halo Avral Technologies, saya punya jenis usaha khusus dan ingin tanya apakah bisa dibuatkan sistem yang sesuai dengan alur kerja usaha saya?';

/** Pesan dari ajakan konsultasi pre-footer */
export const PREFOOTER_WA_MESSAGE =
  'Halo Avral Technologies, saya ingin konsultasi sistem khusus untuk kebutuhan usaha saya. Mau tahu alur dan perkiraan biayanya.';

/** Pesan dari halaman detail project, menyebut nama project. */
export function projectWaMessage(projectTitle: string): string {
  return `Halo Avral Technologies, saya lihat project ${projectTitle} dan usaha saya mirip. Saya ingin konsultasi.`;
}

/** Bangun tautan wa.me dengan pesan yang sudah ter-encode. */
export function waLink(message: string = DEFAULT_WA_MESSAGE): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Tautan WA yang menyebut project tertentu. */
export function projectWaLink(projectTitle: string): string {
  return waLink(projectWaMessage(projectTitle));
}
