import { Head } from 'vite-react-ssg'
import { SITE_URL } from '../lib/blogConfig'

const abs = (u) => (u.startsWith('http') ? u : SITE_URL + u)

// Har page ka title, description, canonical, share preview aur structured data
export default function Seo({ title, description, path = '/', image = '/profile.jpg', imageAlt = '', type = 'website', noindex = false, jsonLd = [], published, section }) {
  const url = SITE_URL + path
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={noindex ? 'noindex, follow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'}
      />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Kashif – SEO Specialist Portfolio" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={abs(image)} />
      {imageAlt && <meta property="og:image:alt" content={imageAlt} />}
      <meta property="og:locale" content="en_US" />
      {published && <meta property="article:published_time" content={published} />}
      {section && <meta property="article:section" content={section} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={abs(image)} />

      {jsonLd.map((o, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(o)}
        </script>
      ))}
    </Head>
  )
}
