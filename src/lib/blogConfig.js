// Blog ki settings. Is file me koi browser-only cheez nahi hai, taake build script bhi ise use kar sake.

// Domain milne ke baad sirf yehi ek line badalni hai (sitemap, canonical, share links sab isi se bante hain)
export const SITE_URL = 'https://kashifseoexpert.com'

export const BLOG_TITLE = 'SEO Tips, Guides & Digital Marketing Insights'
export const BLOG_INTRO =
  'Welcome to my SEO blog, where I share practical SEO tips, tutorials, and strategies to help businesses and website owners improve their Google rankings, increase organic traffic, and grow their online presence.'
export const BLOG_META_DESCRIPTION =
  'Practical SEO tips, tutorials and strategies to help businesses improve Google rankings, increase organic traffic and grow their online presence.'

export const slugify = (s = '') =>
  String(s)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

// Blog ki categories (is tarteeb se dikhti hain)
export const CATEGORIES = [
  'Technical SEO',
  'Keyword Research & On-Page SEO',
  'Local SEO',
  'WordPress SEO',
  'SEO Tools & Link Building',
  'Content SEO',
].map((name) => ({ name, slug: slugify(name) }))

// Post ka URL slug: front matter ka `slug` ho to wo, warna file ka naam
export const postSlug = (attrs = {}, filename = '') =>
  attrs.slug ? slugify(attrs.slug) : String(filename).replace(/\.md$/, '')

// Robots meta ka text (noindex / nofollow ki tick boxes se)
export const robotsContent = ({ noindex = false, nofollow = false } = {}) =>
  `${noindex ? 'noindex' : 'index'}, ${nofollow ? 'nofollow' : 'follow'}` +
  (noindex ? '' : ', max-snippet:-1, max-image-preview:large, max-video-preview:-1')

// Canonical: poora link (https://...) ya sirf path (/blog/xyz) dono chalte hain; ghalat likha ho to nazarandaz
export const resolveCanonical = (value, fallbackPath) => {
  const v = String(value || '').trim()
  if (/^https?:\/\//i.test(v)) return v
  if (v.startsWith('/')) return SITE_URL + v
  return SITE_URL + fallbackPath
}

// Admin ke "Custom schema" box ka JSON; ghalat JSON ho to null (site na toote)
export const parseJson = (text) => {
  if (!text || typeof text !== 'string') return null
  try {
    const v = JSON.parse(text)
    return v && typeof v === 'object' ? v : null
  } catch {
    return null
  }
}
