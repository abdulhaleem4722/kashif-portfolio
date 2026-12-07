import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo'
import Markdown from '../components/Markdown'
import BlogCard from '../components/BlogCard'
import NotFound from './NotFound'
import { getPost, posts, formatDate } from '../lib/blog'
import { SITE_URL, parseJson, resolveCanonical } from '../lib/blogConfig'
import { waLink } from '../lib/whatsapp'
import { site } from '../data'
import '../blog.css'

function ShareRow({ url, title }) {
  const [copied, setCopied] = useState(false)
  const enc = encodeURIComponent
  const links = [
    ['WhatsApp', `https://wa.me/?text=${enc(`${title} ${url}`)}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`],
    ['X', `https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`],
  ]
  const pill =
    'rounded-full border border-[color:var(--card-border)] bg-[var(--card)] px-3.5 py-1.5 text-[0.82rem] font-medium text-[color:var(--muted)] transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--strong)]'

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.prompt('Copy this link:', url)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {links.map(([name, href]) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" className={pill} aria-label={`Share on ${name}`}>
          {name}
        </a>
      ))}
      <button type="button" onClick={copy} className={pill}>
        {copied ? 'Copied ✓' : 'Copy link'}
      </button>
    </div>
  )
}

function Toc({ headings, activeId }) {
  if (headings.length < 2) return null
  return (
    <ul className="m-0 list-none space-y-1 p-0 text-[0.9rem]">
      {headings.map((h) => (
        <li key={h.id} className={h.level === 3 ? 'pl-4' : ''}>
          <a
            href={`#${h.id}`}
            className={`block rounded-md border-l-2 py-1 pl-3 leading-snug transition-colors ${
              activeId === h.id
                ? 'border-[color:var(--accent)] font-semibold text-[color:var(--strong)]'
                : 'border-transparent text-[color:var(--muted)] hover:text-[color:var(--strong)]'
            }`}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)
  const [progress, setProgress] = useState(0)
  const [activeId, setActiveId] = useState('')

  // Upar ki patli progress line
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setProgress(h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [slug])

  // Table of contents me abhi parha ja raha heading highlight
  useEffect(() => {
    const els = [...document.querySelectorAll('.prose-blog h2[id], .prose-blog h3[id]')]
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActiveId(vis[0].target.id)
      },
      { rootMargin: '-110px 0px -65% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [slug])

  if (!post) return <NotFound />

  const path = `/blog/${post.slug}`
  const url = resolveCanonical(post.canonical, path)
  const title = post.seoTitle || `${post.title} | Kashif`
  const description = post.metaDescription || post.description
  const author = post.author || site.name
  const shareImage = post.ogImage || post.image || '/profile.jpg'
  const related = [
    ...posts.filter((p) => p.slug !== post.slug && p.categorySlug === post.categorySlug),
    ...posts.filter((p) => p.slug !== post.slug && p.categorySlug !== post.categorySlug),
  ].slice(0, 3)

  const mainSchema = {
    '@context': 'https://schema.org',
    '@type': post.schemaType,
    headline: post.title,
    description,
    image: [shareImage.startsWith('http') ? shareImage : SITE_URL + shareImage],
    datePublished: post.date,
    dateModified: post.updated || post.date,
    articleSection: post.category,
    keywords: post.focusKeyword || undefined,
    inLanguage: 'en',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: { '@type': 'Person', name: author, url: SITE_URL + '/' },
    publisher: { '@type': 'Person', name: site.name, url: SITE_URL + '/' },
  }

  // Admin ke "Custom schema" box ka JSON: usi type ka ho to main schema me merge, warna alag schema (jaise FAQPage) ke taur par
  const custom = parseJson(post.schemaCustom)
  const customList = Array.isArray(custom) ? custom : custom ? [custom] : []
  const extraSchemas = []
  for (const c of customList) {
    if (!c || typeof c !== 'object') continue
    const t = c['@type']
    if (!t || t === post.schemaType || t === 'BlogPosting' || t === 'Article') Object.assign(mainSchema, c, { '@type': t || post.schemaType })
    else extraSchemas.push({ '@context': 'https://schema.org', ...c })
  }

  const jsonLd = [
    mainSchema,
    ...extraSchemas,
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE_URL + '/blog' },
        { '@type': 'ListItem', position: 3, name: post.category, item: `${SITE_URL}/blog/category/${post.categorySlug}` },
        { '@type': 'ListItem', position: 4, name: post.title, item: url },
      ],
    },
  ]

  return (
    <>
      <Seo
        title={title}
        description={description}
        path={path}
        canonical={post.canonical}
        image={shareImage}
        imageAlt={post.imageAlt}
        ogTitle={post.ogTitle}
        ogDescription={post.ogDescription}
        noindex={post.noindex}
        nofollow={post.nofollow}
        type="article"
        published={post.date}
        modified={post.updated || post.date}
        section={post.category}
        jsonLd={jsonLd}
      />

      <div className="fixed left-0 top-0 z-[60] h-1 bg-gradient-to-r from-blue-500 to-indigo-500" style={{ width: `${progress}%` }} aria-hidden="true" />

      <article className="container pb-24 pt-10 md:pt-14">
        <nav aria-label="Breadcrumb" className="mx-auto mb-7 flex max-w-[1040px] flex-wrap items-center gap-x-2 gap-y-1 text-[0.85rem] text-[color:var(--subtle)]">
          <Link to="/" className="hover:text-[color:var(--accent)]">Home</Link>
          <span aria-hidden="true">›</span>
          <Link to="/blog" className="hover:text-[color:var(--accent)]">Blog</Link>
          <span aria-hidden="true">›</span>
          <Link to={`/blog/category/${post.categorySlug}`} className="hover:text-[color:var(--accent)]">{post.category}</Link>
        </nav>

        <header className="mx-auto max-w-[800px] text-center">
          <Link
            to={`/blog/category/${post.categorySlug}`}
            className="mb-4 inline-block rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[color:var(--accent-text)]"
          >
            {post.category}
          </Link>
          <h1 className="mb-5 text-[clamp(1.8rem,4.2vw,2.8rem)] font-extrabold leading-[1.2] text-[color:var(--text)]">{post.title}</h1>
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[0.92rem] text-[color:var(--subtle)]">
            <span>By {author}</span>
            <span aria-hidden="true">•</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">•</span>
            <span>{post.readingTime} min read</span>
          </p>
        </header>

        {post.image && (
          <figure className="mx-auto mt-9 max-w-[980px] overflow-hidden rounded-3xl border border-[color:var(--card-border)] bg-[var(--tint)] shadow-[0_24px_60px_-30px_var(--nav-shadow)]">
            <img src={post.image} alt={post.imageAlt} width="1200" height="630" decoding="async" className="aspect-[1200/630] h-auto w-full object-cover" />
          </figure>
        )}

        <div className="mx-auto mt-12 grid max-w-[1040px] gap-12 lg:grid-cols-[minmax(0,1fr)_250px]">
          <div className="min-w-0">
            {post.headings.length > 1 && (
              <details className="mb-8 rounded-2xl border border-[color:var(--card-border)] bg-[var(--card)] p-4 lg:hidden">
                <summary className="cursor-pointer font-semibold text-[color:var(--text)]">In this article</summary>
                <div className="mt-3">
                  <Toc headings={post.headings} activeId={activeId} />
                </div>
              </details>
            )}

            <div className="prose-blog">
              <Markdown>{post.body}</Markdown>
            </div>

            <div className="mt-12 border-t border-[color:var(--card-border)] pt-6">
              <p className="mb-3 text-sm font-semibold text-[color:var(--text)]">Share this article</p>
              <ShareRow url={SITE_URL + path} title={post.title} />
            </div>

            {/* Author + CTA */}
            <aside className="mt-10 flex flex-col gap-5 rounded-3xl border border-[color:var(--card-border)] bg-[var(--card)] p-6 sm:flex-row sm:items-center">
              <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 text-xl font-bold text-white ring-2 ring-[color:var(--accent)]/60">
                {site.photo ? (
                  <img src={site.photo} alt={site.name} width="64" height="64" loading="lazy" className="size-full origin-top scale-[1.9] object-cover object-top" />
                ) : (
                  site.name.charAt(0)
                )}
              </div>
              <div className="min-w-0">
                <p className="font-bold text-[color:var(--text)]">{site.name}</p>
                <p className="mb-3 text-[0.92rem] leading-relaxed text-[color:var(--muted)]">
                  {site.role}. I help businesses improve their Google rankings through keyword research, on-page SEO, technical SEO and content optimization.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <Link to={{ pathname: '/', hash: '#contact' }} className="btn btn-primary !px-5 !py-2.5 text-sm">
                    Hire me for SEO
                  </Link>
                  <a
                    href={waLink(`Hi Kashif, I read "${post.title}" on your blog and I'd like to talk about SEO.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline !px-5 !py-2.5 text-sm"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </aside>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-2xl border border-[color:var(--card-border)] bg-[var(--card)] p-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[color:var(--accent-text)]">In this article</p>
              {post.headings.length > 1 ? <Toc headings={post.headings} activeId={activeId} /> : <p className="text-sm text-[color:var(--muted)]">Quick read</p>}
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mx-auto mt-20 max-w-[1140px]" aria-labelledby="related-title">
            <h2 id="related-title" className="mb-6 text-center text-2xl font-bold text-[color:var(--text)]">
              Keep reading
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <BlogCard key={p.slug} post={p} index={i} />
              ))}
            </div>
            <p className="mt-8 text-center">
              <Link to="/blog" className="btn btn-outline">
                View all articles
              </Link>
            </p>
          </section>
        )}
      </article>
    </>
  )
}
