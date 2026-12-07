import { Head } from 'vite-react-ssg'
import { SITE_URL, robotsContent, resolveCanonical } from '../lib/blogConfig'

const abs = (u) => (/^https?:\/\//i.test(u) ? u : SITE_URL + (u.startsWith('/') ? u : '/' + u))

// Har page ka title, description, canonical, robots, share preview aur structured data
export default function Seo({
  title,
  description,
  path = '/',
  canonical,
  image = '/profile.jpg',
  imageAlt = '',
  ogTitle,
  ogDescription,
  type = 'website',
  noindex = false,
  nofollow = false,
  jsonLd = [],
  published,
  modified,
  section,
}) {
  const url = resolveCanonical(canonical, path)
  const shareTitle = ogTitle || title
  const shareDesc = ogDescription || description
  const img = abs(image || '/profile.jpg')
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robotsContent({ noindex, nofollow })} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Kashif – SEO Specialist Portfolio" />
      <meta property="og:title" content={shareTitle} />
      <meta property="og:description" content={shareDesc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      {imageAlt && <meta property="og:image:alt" content={imageAlt} />}
      <meta property="og:locale" content="en_US" />
      {published && <meta property="article:published_time" content={published} />}
      {modified && <meta property="article:modified_time" content={modified} />}
      {section && <meta property="article:section" content={section} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={shareTitle} />
      <meta name="twitter:description" content={shareDesc} />
      <meta name="twitter:image" content={img} />

      {jsonLd.map((o, i) => (
        // "<" ko escape karte hain taake JSON ke andar </script> likha ho to page na toote
        <script key={i} type="application/ld+json">
          {JSON.stringify(o).replace(/</g, '\\u003c')}
        </script>
      ))}
    </Head>
  )
}
