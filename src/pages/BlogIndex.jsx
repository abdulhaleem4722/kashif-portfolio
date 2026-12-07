import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import BlogCard from '../components/BlogCard'
import NotFound from './NotFound'
import { posts, categories } from '../lib/blog'
import { seoPages } from '../data'
import { BLOG_TITLE, BLOG_INTRO, BLOG_META_DESCRIPTION, SITE_URL } from '../lib/blogConfig'

const chip =
  'whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200'
const chipOff =
  'border-[color:var(--card-border)] bg-[var(--card)] text-[color:var(--muted)] hover:border-[color:var(--accent)] hover:text-[color:var(--strong)]'
const chipOn = 'border-transparent bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-[0_6px_18px_rgba(59,130,246,0.4)]'

export default function BlogIndex() {
  const { category: catSlug } = useParams()
  const [q, setQ] = useState('')

  const cat = catSlug ? categories.find((c) => c.slug === catSlug) : null
  if (catSlug && !cat) return <NotFound />

  const base = cat ? posts.filter((p) => p.categorySlug === cat.slug) : posts
  const term = q.trim().toLowerCase()
  const list = term
    ? base.filter((p) => `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(term))
    : base

  const path = cat ? `/blog/category/${cat.slug}` : '/blog'
  const seo = seoPages.blog
  const title = cat ? `${cat.name} Articles & Guides | Kashif’s SEO Blog` : seo.seoTitle || `${BLOG_TITLE} | Kashif`
  const description = cat
    ? `Practical ${cat.name} tips, tutorials and guides by Kashif, a freelance SEO specialist.`
    : seo.metaDescription || BLOG_META_DESCRIPTION

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: cat ? `${cat.name} – Kashif’s SEO Blog` : 'Kashif’s SEO Blog',
      url: SITE_URL + path,
      description,
      blogPost: base.slice(0, 20).map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: `${SITE_URL}/blog/${p.slug}`,
        datePublished: p.date,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE_URL + '/blog' },
        ...(cat ? [{ '@type': 'ListItem', position: 3, name: cat.name, item: SITE_URL + path }] : []),
      ],
    },
  ]

  return (
    <>
      <Seo
        title={title}
        description={description}
        path={path}
        // Blog ki main page ki SEO settings admin se; category pages ke liye automatic
        canonical={cat ? undefined : seo.canonical}
        image={(!cat && seo.ogImage) || '/profile.jpg'}
        ogTitle={cat ? undefined : seo.ogTitle}
        ogDescription={cat ? undefined : seo.ogDescription}
        noindex={cat ? false : seo.noindex}
        nofollow={cat ? false : seo.nofollow}
        jsonLd={jsonLd}
      />

      <section className="section pb-10">
        <div className="container">
          <Reveal className="text-center">
            <span className="mb-4 inline-block rounded-full border border-[color:var(--card-border)] bg-[var(--tint)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[color:var(--accent-text)]">
              SEO Blog
            </span>
            <h1 className="section-title">{cat ? cat.name : BLOG_TITLE}</h1>
            <p className="section-intro mb-8">
              {cat ? `Articles, guides and tips about ${cat.name}.` : BLOG_INTRO}
            </p>
          </Reveal>

          {/* Search */}
          <Reveal delay={0.08} className="mx-auto mb-6 max-w-xl">
            <label className="relative block">
              <span className="sr-only">Search articles</span>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 fill-none stroke-[color:var(--subtle)]"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search articles…"
                className="w-full rounded-full border border-[color:var(--card-border)] bg-[var(--card)] py-3.5 pl-12 pr-5 text-base text-[color:var(--text)] shadow-sm outline-none transition focus:border-[color:var(--accent)] focus:ring-4 focus:ring-[color:var(--accent)]/20"
              />
            </label>
          </Reveal>

          {/* Categories */}
          <Reveal delay={0.14}>
            <nav
              aria-label="Blog categories"
              className="-mx-5 flex gap-2.5 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0"
            >
              <Link to="/blog" className={`${chip} ${!cat ? chipOn : chipOff}`} aria-current={!cat ? 'page' : undefined}>
                All ({posts.length})
              </Link>
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  to={`/blog/category/${c.slug}`}
                  className={`${chip} ${cat?.slug === c.slug ? chipOn : chipOff}`}
                  aria-current={cat?.slug === c.slug ? 'page' : undefined}
                >
                  {c.name} ({c.count})
                </Link>
              ))}
            </nav>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container">
          <p className="sr-only" aria-live="polite">
            {list.length} {list.length === 1 ? 'article' : 'articles'} found
          </p>
          {list.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p, i) => (
                <BlogCard key={p.slug} post={p} index={i} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-md rounded-2xl border border-dashed border-[color:var(--card-border)] p-10 text-center">
              <p className="mb-1 text-lg font-semibold text-[color:var(--text)]">No articles found</p>
              <p className="mb-5 text-[color:var(--muted)]">
                {term ? 'Try a different keyword or category.' : 'New articles are coming soon.'}
              </p>
              {term && (
                <button type="button" className="btn btn-outline" onClick={() => setQ('')}>
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
