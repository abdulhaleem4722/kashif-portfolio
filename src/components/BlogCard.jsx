import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { formatDate } from '../lib/blog'

// Blog list ka ek card: featured image, category, date, title, short description, Read More
export default function BlogCard({ post, index = 0 }) {
  const url = `/blog/${post.slug}`
  return (
    <Reveal as="div" delay={Math.min(index % 6, 5) * 0.06}>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[color:var(--card-border)] bg-[var(--card)] transition duration-300 hover:-translate-y-1 hover:border-[color:var(--accent)] hover:shadow-[0_22px_44px_-22px_var(--nav-shadow)]">
        <div className="relative aspect-[1200/630] overflow-hidden bg-[var(--tint)]">
          {post.image ? (
            <img
              src={post.image}
              alt={post.imageAlt}
              width="1200"
              height="630"
              loading="lazy"
              decoding="async"
              className="size-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="grid size-full place-items-center bg-gradient-to-br from-blue-600 to-indigo-600 text-4xl font-bold text-white">
              SEO
            </div>
          )}
          <Link
            to={`/blog/category/${post.categorySlug}`}
            className="absolute left-3 top-3 z-10 rounded-full bg-[var(--nav-menu-bg)] px-3 py-1 text-xs font-semibold text-[color:var(--accent-text)] shadow ring-1 ring-[color:var(--card-border)] backdrop-blur transition hover:bg-[var(--accent)] hover:text-white"
          >
            {post.category}
          </Link>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="mb-2 flex flex-wrap items-center gap-x-2 text-[0.8rem] text-[color:var(--subtle)]">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">•</span>
            <span>{post.readingTime} min read</span>
          </p>
          <h2 className="mb-2 text-[1.12rem] font-bold leading-snug text-[color:var(--text)]">
            <Link to={url} className="transition-colors hover:text-[color:var(--accent)]">
              {post.title}
            </Link>
          </h2>
          <p className="mb-4 line-clamp-3 text-[0.94rem] leading-relaxed text-[color:var(--muted)]">{post.description}</p>
          <Link
            to={url}
            aria-label={`Read more: ${post.title}`}
            className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--accent)] after:absolute after:inset-0 after:content-['']"
          >
            Read More
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </article>
    </Reveal>
  )
}
