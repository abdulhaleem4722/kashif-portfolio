// Blog ki settings. Is file me koi browser-only cheez nahi hai, taake build script bhi ise use kar sake.

// Domain milne ke baad sirf yehi ek line badalni hai (sitemap, canonical, share links sab isi se bante hain)
export const SITE_URL = 'https://kashif-portfolio-orpin.vercel.app'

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
