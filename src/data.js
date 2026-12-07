// ============================================================
//  SITE KA CONTENT
//  Asal text/images ab src/content/*.json files mein hain, jo Admin Panel
//  (website.com/admin) se badalte hain. Is file ko badalne ki zaroorat nahi.
//  Ye file sirf JSON files ko parh kar components ko deti hai.
// ============================================================

import siteJson from './content/site.json'
import heroJson from './content/hero.json'
import howIHelpJson from './content/how-i-help.json'
import skillsJson from './content/skills.json'
import toolsJson from './content/tools.json'
import caseStudiesJson from './content/case-studies.json'
import workJson from './content/work.json'
import experienceJson from './content/experience.json'
import testimonialsJson from './content/testimonials.json'
import faqsJson from './content/faqs.json'
import seoJson from './content/seo.json'

// Admin panel kabhi koi khali field chhor de to site na toote, is liye defaults
const list = (v) => (Array.isArray(v) ? v : [])

export const site = {
  name: '',
  role: '',
  email: '',
  phone: '',
  location: '',
  photo: '',
  formKey: '',
  ...siteJson,
}

// Menu ke links code mein hi rehte hain (ye sections ki IDs se jure hain)
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'How I Help', href: '#how-i-help' },
  { label: 'Skills', href: '#skills' },
  { label: 'My Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  title: '',
  subtitle: '',
  text: '',
  ...heroJson,
  badges: list(heroJson.badges),
}

export const howIHelp = {
  title: '',
  intro: '',
  ...howIHelpJson,
  items: list(howIHelpJson.items).map((it) => ({
    icon: 'search',
    title: '',
    text: '',
    ...it,
    points: list(it.points),
    tools: list(it.tools),
  })),
}

export const skills = list(skillsJson.items).map((s) => ({
  icon: 'search',
  title: '',
  ...s,
  points: list(s.points),
}))

export const toolsIntro = toolsJson.intro || ''
export const toolCategories = toolsJson.categories || {}
export const tools = list(toolsJson.items)

export const caseStudies = {
  label: '',
  title: '',
  intro: '',
  ...caseStudiesJson,
  items: list(caseStudiesJson.items).map((c) => ({
    title: '',
    summary: '',
    image: '',
    challenge: '',
    result: '',
    link: '',
    ...c,
    tags: list(c.tags),
    stats: list(c.stats),
    work: list(c.work),
  })),
}

export const work = {
  intro: '',
  ...workJson,
  projects: list(workJson.projects).map((p) => ({
    icon: '',
    title: '',
    text: '',
    link: '',
    ...p,
    bullets: list(p.bullets),
    tags: list(p.tags),
  })),
}

export const experience = {
  title: '',
  intro: '',
  ...experienceJson,
  stats: list(experienceJson.stats),
  certifications: list(experienceJson.certifications),
  items: list(experienceJson.items).map((it) => ({
    label: '',
    period: '',
    title: '',
    place: '',
    text: '',
    ...it,
    tags: list(it.tags),
  })),
}

export const testimonials = list(testimonialsJson.items).map((t) => ({
  name: '',
  photo: '',
  role: '',
  text: '',
  ...t,
}))

export const faqs = list(faqsJson.items).map((f) => ({ q: '', a: '', ...f }))

// Har page ki SEO settings (admin: "SEO Settings (Pages)"). Khali field ho to code ke default use hote hain.
const seoDefaults = {
  focusKeyword: '',
  seoTitle: '',
  metaDescription: '',
  canonical: '',
  ogTitle: '',
  ogDescription: '',
  ogImage: '',
  noindex: false,
  nofollow: false,
}
export const seoPages = {
  home: { ...seoDefaults, ...(seoJson.home || {}) },
  blog: { ...seoDefaults, ...(seoJson.blog || {}) },
}
