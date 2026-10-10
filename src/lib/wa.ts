import { site } from '../config/site';

/**
 * Pesan bawaan sesuai PRD:
 * "Halo Avral Tech, saya tertarik konsultasi sistem untuk usaha saya.
 *  Usaha saya bergerak di bidang ___."
 */
export const DEFAULT_WA_MESSAGE =
  'Halo Avral Tech, saya tertarik konsultasi sistem untuk usaha saya. Usaha saya bergerak di bidang ___.';

/** Pesan dari halaman detail project, menyebut nama project. */
export function projectWaMessage(projectTitle: string): string {
  return `Halo Avral Tech, saya lihat project ${projectTitle} dan usaha saya mirip. Saya ingin konsultasi.`;
}

/** Bangun tautan wa.me dengan pesan yang sudah ter-encode. */
export function waLink(message: string = DEFAULT_WA_MESSAGE): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Tautan WA yang menyebut project tertentu. */
export function projectWaLink(projectTitle: string): string {
  return waLink(projectWaMessage(projectTitle));
}
