import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Writes dist/sitemap.xml and dist/robots.txt and injects absolute site URL
      // into index.html (canonical, OpenGraph, Twitter, JSON-LD) using the active
      // deployment domain (Vercel automatically injects VERCEL_PROJECT_PRODUCTION_URL).
      {
        name: 'generate-sitemap-and-robots',
        transformIndexHtml(html: string): string {
          const rawOrigin =
            process.env.SITE_URL ||
            process.env.VERCEL_PROJECT_PRODUCTION_URL ||
            process.env.VERCEL_URL ||
            process.env.APP_URL ||
            'http://localhost:3000';

          const normalizedOrigin = (
            rawOrigin.startsWith('http://') || rawOrigin.startsWith('https://')
              ? rawOrigin
              : `https://${rawOrigin}`
          ).replace(/\/+$/, '');

          return html.replaceAll('__SITE_URL__', normalizedOrigin);
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const rawOrigin =
            process.env.SITE_URL ||
            process.env.VERCEL_PROJECT_PRODUCTION_URL ||
            process.env.VERCEL_URL ||
            process.env.APP_URL;

          if (!rawOrigin) {
            return;
          }

          const normalizedOrigin = (
            rawOrigin.startsWith('http://') || rawOrigin.startsWith('https://')
              ? rawOrigin
              : `https://${rawOrigin}`
          ).replace(/\/+$/, '');

          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }

          const today = new Date().toISOString().split('T')[0];
          const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${normalizedOrigin}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`;
          const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${normalizedOrigin}/sitemap.xml\n`;

          fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
          fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
