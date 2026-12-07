import Seo from '../components/Seo'
import Hero from '../components/Hero'
import HowIHelp from '../components/HowIHelp'
import Skills from '../components/Skills'
import Work from '../components/Work'
import Experience from '../components/Experience'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'
import { SITE_URL } from '../lib/blogConfig'
import { seoPages } from '../data'

const DEFAULT_TITLE = 'Kashif – Freelance SEO Specialist | Improve Your Google Rankings'
const DEFAULT_DESC =
  'Hire Kashif, a freelance SEO specialist. Keyword research, on-page SEO, technical SEO, local SEO and content optimization to help businesses improve their Google rankings.'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Kashif',
      jobTitle: 'Freelance SEO Specialist',
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/profile.jpg`,
      knowsAbout: ['SEO', 'Keyword Research', 'On-Page SEO', 'Technical SEO', 'Content Optimization', 'Local SEO', 'SEO Audits', 'Link Building'],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#service`,
      name: 'Kashif – SEO Services',
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/profile.jpg`,
      description: 'Freelance SEO services: keyword research, on-page SEO, technical SEO, content optimization, local SEO and SEO audits.',
      areaServed: 'Worldwide',
      provider: { '@id': `${SITE_URL}/#person` },
      serviceType: ['Keyword Research', 'On-Page SEO', 'Technical SEO', 'Content Optimization', 'Local SEO', 'SEO Audits'],
    },
    { '@type': 'WebSite', name: 'Kashif – SEO Specialist Portfolio', url: `${SITE_URL}/` },
  ],
}

export default function HomePage() {
  const seo = seoPages.home
  return (
    <>
      <Seo
        title={seo.seoTitle || DEFAULT_TITLE}
        description={seo.metaDescription || DEFAULT_DESC}
        path="/"
        canonical={seo.canonical}
        image={seo.ogImage || '/profile.jpg'}
        imageAlt="Kashif – Freelance SEO Specialist"
        ogTitle={seo.ogTitle}
        ogDescription={seo.ogDescription}
        noindex={seo.noindex}
        nofollow={seo.nofollow}
        jsonLd={[jsonLd]}
      />
      <Hero />
      <HowIHelp />
      <Skills />
      <Work />
      <Experience />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  )
}
