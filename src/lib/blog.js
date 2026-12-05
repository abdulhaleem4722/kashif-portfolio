import fm from 'front-matter'
import { CATEGORIES, slugify } from './blogConfig'

// src/content/blog/*.md ki har file ek post hai
const files = import.meta.glob('../content/blog/*.md', { query: '?raw', import: 'default', eager: true })

const dateStr = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v || '').slice(0, 10))

// Markdown formatting hata kar sada text (headings/TOC aur description ke liye)
export const plain = (s = '') =>
  s
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`~>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

export function headingsOf(body = '') {
  const out = []
  let fence = false
  for (const line of body.split('\n')) {
    if (line.trim().startsWith('```')) fence = !fence
    if (fence) continue
    const m = /^(#{2,3})\s+(.+?)\s*#*$/.exec(line)
    if (m) {
      const text = plain(m[2])
      out.push({ level: m[1].length, text, id: slugify(text) })
    }
  }
  return out
}

export const posts = Object.entries(files)
  .map(([path, text]) => {
    const { attributes: a, body } = fm(text)
    const slug = a.slug ? slugify(a.slug) : path.split('/').pop().replace(/\.md$/, '')
    const firstPara = plain((body.split(/\n\s*\n/).find((p) => p.trim() && !p.trim().startsWith('#')) || '').slice(0, 400))
    const words = body.split(/\s+/).filter(Boolean).length
    const category = a.category || 'Uncategorized'
    return {
      slug,
      title: a.title || slug,
      description: a.description || (firstPara.length > 160 ? firstPara.slice(0, 157) + '…' : firstPara),
      seoTitle: a.seoTitle || '',
      metaDescription: a.metaDescription || '',
      category,
      categorySlug: slugify(category),
      date: dateStr(a.date),
      updated: dateStr(a.updated),
      image: a.image || '',
      imageAlt: a.imageAlt || a.title || '',
      author: a.author || '',
      draft: a.draft === true,
      readingTime: Math.max(1, Math.round(words / 200)),
      body,
      headings: headingsOf(body),
    }
  })
  .filter((p) => !p.draft)
  .sort((x, y) => y.date.localeCompare(x.date))

// Fixed categories + (agar kisi post me nayi category likhi ho to wo bhi)
export const categories = (() => {
  const list = [...CATEGORIES]
  for (const p of posts) {
    if (!list.some((c) => c.slug === p.categorySlug)) list.push({ name: p.category, slug: p.categorySlug })
  }
  return list.map((c) => ({ ...c, count: posts.filter((p) => p.categorySlug === c.slug).length }))
})()

export const getPost = (slug) => posts.find((p) => p.slug === slug)

// "March 5, 2026" (UTC par, taake server aur browser dono par ek jaisa aaye)
export const formatDate = (d) =>
  d
    ? new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
    : ''
