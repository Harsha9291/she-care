import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'

// Public pages for the sitemap (private pages like /cart, /checkout are excluded)
const STATIC_ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/products', priority: '0.9', changefreq: 'weekly' },
  { path: '/flavours', priority: '0.8', changefreq: 'monthly' },
  { path: '/why-padkingoo', priority: '0.7', changefreq: 'weekly' },
  { path: '/blogs', priority: '0.8', changefreq: 'weekly' },
  { path: '/faq', priority: '0.6', changefreq: 'monthly' },
  { path: '/contact', priority: '0.5', changefreq: 'yearly' },
  { path: '/Survey', priority: '0.4', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms', priority: '0.3', changefreq: 'yearly' },
]

const slugsFromFile = (file) => {
  try {
    return [...fs.readFileSync(file, 'utf8').matchAll(/"slug":\s*"([^"]+)"/g)].map((m) => m[1])
  } catch {
    return []
  }
}

// Live product / blog slugs from the API, falling back to the bundled data
const fetchSlugs = async (apiBase, endpoint, fallbackFile) => {
  if (apiBase) {
    try {
      const res = await fetch(`${apiBase.replace(/\/?$/, '/')}${endpoint}`, { signal: AbortSignal.timeout(8000) })
      const json = await res.json()
      const slugs = (json.data || []).map((d) => d.slug).filter(Boolean)
      if (slugs.length) return slugs
    } catch {
      /* use fallback */
    }
  }
  return slugsFromFile(fallbackFile)
}

const xmlEscape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function seoPlugin(env) {
  // VITE_SITE_URL wins; Netlify provides URL (the site's main address) during builds
  const siteUrl = (env.VITE_SITE_URL || process.env.URL || '').replace(/\/$/, '')

  return {
    name: 'padkingoo-seo',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        siteUrl
          ? html.replaceAll('%SITE_URL%', siteUrl)
          : // No known domain (local dev): drop absolute-URL tags; <Seo> adds them at runtime
            html
              .replace(/\s*<link rel="canonical"[^>]*>/, '')
              .replace(/\s*<meta property="og:url"[^>]*>/, '')
              .replaceAll('%SITE_URL%', ''),
    },
    async generateBundle() {
      const robots = [
        'User-agent: *',
        'Allow: /',
        'Disallow: /cart',
        'Disallow: /checkout',
        'Disallow: /profile',
        'Disallow: /orders',
        'Disallow: /login',
        ...(siteUrl ? ['', `Sitemap: ${siteUrl}/sitemap.xml`] : []),
        '',
      ].join('\n')
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })

      if (!siteUrl) {
        this.warn('VITE_SITE_URL not set — sitemap.xml skipped (set it in .env.production).')
        return
      }

      const [products, blogs] = await Promise.all([
        fetchSlugs(env.VITE_API_BASE_URL, 'products', 'src/data/products.js'),
        fetchSlugs(env.VITE_API_BASE_URL, 'blogs', 'src/data/blogsData.js'),
      ])
      const today = new Date().toISOString().slice(0, 10)
      const urls = [
        ...STATIC_ROUTES,
        ...products.map((s) => ({ path: `/products/${s}`, priority: '0.8', changefreq: 'weekly' })),
        ...blogs.map((s) => ({ path: `/blogs/${s}`, priority: '0.7', changefreq: 'monthly' })),
      ]
      const xml =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        urls
          .map(
            (u) =>
              `  <url><loc>${xmlEscape(siteUrl + u.path)}</loc><lastmod>${today}</lastmod>` +
              `<changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
          )
          .join('\n') +
        '\n</urlset>\n'
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), tailwindcss(), seoPlugin(env)],
    build: {
      rollupOptions: {
        output: {
          // Keep big libraries in their own long-cached files
          manualChunks: (id) => {
            if (!id.includes('node_modules')) return
            if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) return 'motion'
            if (id.includes('react-router')) return 'router'
            if (id.includes('/react-dom/') || id.includes('/react/') || id.includes('scheduler')) return 'react'
          },
        },
      },
    },
  }
})
