import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

// Alamat situs. Dipakai untuk sitemap, URL kanonik, dan gambar Open Graph.
const siteUrl = process.env.SITE_URL || 'https://avraltech.com';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // CSS kecil akan di-inline supaya tidak ada request tambahan.
    inlineStylesheets: 'auto',
  },
  integrations: [sitemap(), react()],
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: true,
    },
  },
});
