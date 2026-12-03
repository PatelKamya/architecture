import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Absolute-URL SEO bits need the real domain. Set SITE_URL in .env (or the build env):
//   SITE_URL=https://www.example.com
// Adds canonical / og:url / og:image and emits sitemap.xml + robots.txt.
function siteMeta(siteUrl) {
  const url = siteUrl?.replace(/\/$/, '');
  return {
    name: 'site-meta',
    transformIndexHtml() {
      if (!url) return [];
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: `${url}/` }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: `${url}/` }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image', content: `${url}/images/og-image.jpg` }, injectTo: 'head' },
      ];
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${url ? `\nSitemap: ${url}/sitemap.xml\n` : ''}`,
      });
      if (url) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>\n</urlset>\n`,
        });
      } else {
        this.warn('SITE_URL not set — skipping canonical/og:url/og:image and sitemap.xml');
      }
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), siteMeta(loadEnv(mode, process.cwd(), '').SITE_URL)],
}));
