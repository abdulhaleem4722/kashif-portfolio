// Build ke baad sitemap.xml aur rss.xml khud banata hai.
// Posts src/content/blog/*.md se aur page settings src/content/seo.json se aati hain.
// Sitemap me sirf wo pages jate hain jo Google ko dikhane hain: draft, noindex aur
// "canonical kisi aur page ka" wale pages shamil nahi hote.
import fs from 'node:fs'
import path from 'node:path'
import fm from 'front-matter'
import { SITE_URL, BLOG_TITLE, BLOG_META_DESCRIPTION, CATEGORIES, slugify, postSlug } from '../src/lib/blogConfig.js'

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const iso = (d) => (d instanceof Date ? d : new Date(d)).toISOString().slice(0, 10)

const readJson = (file) => {
  try {
    return JSON.parse(fs.readFileSync(path.resolve(file), 'utf8'))
  } catch {
    return {}
  }
}

// Page ka canonical apna hi URL hai (ya khali)? Tab hi sitemap me jata hai
const isSelfCanonical = (canonical, ownPath) => {
  const c = String(canonical || '').trim()
  if (!c) return true
  const full = c.startsWith('/') ? SITE_URL + c : c
  return full.replace(/\/$/, '') === (SITE_URL + ownPath).replace(/\/$/, '')
}

export function writeSeoFiles(outDir) {
  const dir = path.resolve('src/content/blog')
  const all = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { attributes: a } = fm(fs.readFileSync(path.join(dir, f), 'utf8'))
      return { ...a, slug: postSlug(a, f) }
    })
    .filter((p) => p.draft !== true && p.title && p.date)
    .sort((x, y) => new Date(y.date) - new Date(x.date))

  // Ek jaisa slug do posts ka ho to sirf pehli
  const seen = new Set()
  const posts = all.filter((p) => {
    if (seen.has(p.slug)) {
      console.warn(`[seo] Duplicate slug "${p.slug}" – "${p.title}" skipped in sitemap`)
      return false
    }
    seen.add(p.slug)
    return true
  })

  const seo = readJson('src/content/seo.json')
  const today = iso(new Date())
  const inSitemap = (p) => p.noindex !== true && isSelfCanonical(p.canonical, `/blog/${p.slug}`)
  const indexable = posts.filter(inSitemap)

  const cats = new Map(CATEGORIES.map((c) => [c.slug, c.name]))
  posts.forEach((p) => p.category && cats.set(slugify(p.category), p.category))
  const liveCats = [...cats.keys()].filter((s) => indexable.some((p) => slugify(p.category) === s))

  const url = (loc, lastmod, freq, prio) =>
    `  <url>\n    <loc>${SITE_URL}${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${prio}</priority>\n  </url>`

  const urls = []
  if (seo.home?.noindex !== true && isSelfCanonical(seo.home?.canonical, '/')) urls.push(url('/', today, 'monthly', '1.0'))
  if (seo.blog?.noindex !== true && isSelfCanonical(seo.blog?.canonical, '/blog'))
    urls.push(url('/blog', indexable[0] ? iso(indexable[0].updated || indexable[0].date) : today, 'weekly', '0.8'))
  liveCats.forEach((s) => urls.push(url(`/blog/category/${s}`, today, 'weekly', '0.5')))
  indexable.forEach((p) => urls.push(url(`/blog/${p.slug}`, iso(p.updated || p.date), 'monthly', '0.7')))

  fs.writeFileSync(
    path.join(outDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  )

  const items = indexable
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
