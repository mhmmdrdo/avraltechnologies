"use client";
import React from "react";
import { HeroParallax } from "@/components/ui/hero-parallax";

/**
 * Data produk/sistem untuk tampilan HeroParallax pada section
 * "Sistem yang sudah kami kerjakan".
 *
 * Menggunakan gambar poster dan thumbnail asli dari proyek portofolio
 * yang tersedia di /public/images/.
 */
export const products = [
  {
    title: "Sistem Koperasi Simpan Pinjam",
    link: "/project/koperasi",
    thumbnail: "/images/poster-koperasi.jpg",
  },
  {
    title: "Sistem Manajemen Lapor Bon",
    link: "/project/lapor-bon",
    thumbnail: "/images/poster-lapor-bon.jpg",
  },
  {
    title: "Sistem Keuangan & Alokasi Dana",
    link: "/project/keuangan-organisasi",
    thumbnail: "/images/poster-keuangan-organisasi.jpg",
  },
  {
    title: "Sistem Manajemen Stok & Gudang",
    link: "/project/manajemen-stok-gudang",
    thumbnail: "/images/poster-manajemen-stok-gudang.jpg",
  },
  {
    title: "Dashboard Koperasi",
    link: "/project/koperasi",
    thumbnail: "/images/thumb-koperasi.webp",
  },
  {
    title: "Catatan Bon Digital",
    link: "/project/lapor-bon",
    thumbnail: "/images/thumb-lapor-bon.webp",
  },
  {
    title: "Keuangan Organisasi",
    link: "/project/keuangan-organisasi",
    thumbnail: "/images/thumb-keuangan-organisasi.webp",
  },
  {
    title: "Stok Gudang Multi-Cabang",
    link: "/project/manajemen-stok-gudang",
    thumbnail: "/images/thumb-manajemen-stok-gudang.webp",
  },
  {
    title: "Angsuran & Tunggakan",
    link: "/project/koperasi",
    thumbnail: "/images/poster-koperasi.jpg",
  },
  {
    title: "Verifikasi Nota",
    link: "/project/lapor-bon",
    thumbnail: "/images/poster-lapor-bon.jpg",
  },
  {
    title: "Transfer Dana Daerah",
    link: "/project/keuangan-organisasi",
    thumbnail: "/images/poster-keuangan-organisasi.jpg",
  },
  {
    title: "Restok Antar Cabang",
    link: "/project/manajemen-stok-gudang",
    thumbnail: "/images/poster-manajemen-stok-gudang.jpg",
  },
  {
    title: "Laporan Koperasi",
    link: "/project/koperasi",
    thumbnail: "/images/thumb-koperasi.webp",
  },
  {
    title: "Rekap Pengeluaran",
    link: "/project/lapor-bon",
    thumbnail: "/images/thumb-lapor-bon.webp",
  },
  {
    title: "Inventaris Aset",
    link: "/project/keuangan-organisasi",
    thumbnail: "/images/thumb-keuangan-organisasi.webp",
  },
];

export function HeroParallaxDemo() {
  return <HeroParallax products={products} />;
}
