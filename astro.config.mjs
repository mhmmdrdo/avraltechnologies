import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Alamat situs. Dipakai untuk sitemap, URL kanonik, dan gambar Open Graph.
//
// Cara mengisinya:
//   - Kalau domain sudah dibeli (mis. avraltech.com), ganti nilai di bawah
//     ATAU set variabel lingkungan SITE_URL di Vercel.
//   - Selama domain belum ada, biarkan apa adanya. Situs tetap jalan,
//     hanya sitemap-nya yang belum menunjuk ke domain akhir.
const siteUrl = process.env.SITE_URL || 'https://avraltech.com';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // CSS kecil akan di-inline supaya tidak ada request tambahan.
    inlineStylesheets: 'auto',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: true,
    },
  },
});
