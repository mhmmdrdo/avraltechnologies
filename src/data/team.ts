import type { IconName } from '../lib/icons';

/**
 * Section "Siapa kami".
 *
 * Untuk sekarang website ini memakai nama brand "Avral Tech" dan tidak
 * menampilkan nama pribadi (keputusan klien). Struktur di bawah tetap
 * siap: isi kolom `photo` dan `name` nanti, halaman langsung berubah
 * tanpa perlu menyentuh komponen.
 */
export interface TeamMember {
  /**
   * Foto anggota tim, formato WebP, sisi 1:1, sekitar 300x300.
   * Kosongkan untuk menampilkan ikon peran (situasi saat ini).
   */
  photo?: string;
  /** Nama pribadi. Kosongkan kalau website hanya menyebut nama brand. */
  name?: string;
  /** Peran, selalu tampil. */
  role: string;
  icon: IconName;
  description: string;
}

export const teamIntro =
  'Kami tim kecil yang mengerjakan sistem untuk pemilik usaha. Tidak banyak orang, tapi pekerjaannya kami selesaikan sendiri sampai Anda benar-benar memakainya.';

export const team: TeamMember[] = [
  {
    name: '',
    role: 'Pendamping Sistem & Layanan',
    icon: 'support',
    description:
      'Menyimak keluhan usaha Anda, lalu menerjemahkannya jadi sistem yang benar-benar dipakai sehari-hari.',
  },
  {
    name: '',
    role: 'Spesialis Tampilan Sederhana',
    icon: 'layout',
    description:
      'Merancang layar yang bersih dan mudah dibaca, supaya siapa pun di tim Anda bisa memakai tanpa bingung.',
  },
];
