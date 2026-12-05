// Build ke baad sitemap.xml aur rss.xml khud banata hai (posts src/content/blog/*.md se)
import fs from 'node:fs'
import path from 'node:path'
import fm from 'front-matter'
import { SITE_URL, BLOG_TITLE, BLOG_META_DESCRIPTION, CATEGORIES, slugify } from '../src/lib/blogConfig.js'

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const iso = (d) => (d instanceof Date ? d : new Date(d)).toISOString().slice(0, 10)

export function writeSeoFiles(outDir) {
  const dir = path.resolve('src/content/blog')
  const posts = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { attributes: a } = fm(fs.readFileSync(path.join(dir, f), 'utf8'))
      return { ...a, slug: a.slug || slugify(f.replace(/\.md$/, '')) }
    })
    .filter((p) => !p.draft && p.title && p.date)
    .sort((x, y) => new Date(y.date) - new Date(x.date))

  const cats = new Map(CATEGORIES.map((c) => [c.slug, c.name]))
  posts.forEach((p) => p.category && cats.set(slugify(p.category), p.category))
  const today = iso(new Date())
  const url = (loc, lastmod, freq, prio) =>
    `  <url>\n    <loc>${SITE_URL}${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${prio}</priority>\n  </url>`
  const urls = [
    url('/', today, 'monthly', '1.0'),
    url('/blog', posts[0] ? iso(posts[0].date) : today, 'weekly', '0.8'),
    ...[...cats.keys()].map((s) => url(`/blog/category/${s}`, today, 'weekly', '0.5')),
    ...posts.map((p) => url(`/blog/${p.slug}`, iso(p.updated || p.date), 'monthly', '0.7')),
  ]
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)

  const items = posts
    .slice(0, 20)
    .map(
      (p) =>
        `    <item>\n      <title>${esc(p.title)}</title>\n      <link>${SITE_URL}/blog/${p.slug}</link>\n      <guid isPermaLink="true">${SITE_URL}/blog/${p.slug}</guid>\n      <pubDate>${new Date(p.date).toUTCString()}</pubDate>\n      <category>${esc(p.category)}</category>\n      <description>${esc(p.metaDescription || p.description)}</description>\n    </item>`,
    )
    .join('\n')
  fs.writeFileSync(
    path.join(outDir, 'rss.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>${esc(BLOG_TITLE)}</title>\n    <link>${SITE_URL}/blog</link>\n    <description>${esc(BLOG_META_DESCRIPTION)}</description>\n    <language>en</language>\n${items}\n  </channel>\n</rss>\n`,
  )

  // 404 page: hosting ko ek flat 404.html chahiye
  const nf = path.join(outDir, '404', 'index.html')
  if (fs.existsSync(nf)) fs.copyFileSync(nf, path.join(outDir, '404.html'))
}
