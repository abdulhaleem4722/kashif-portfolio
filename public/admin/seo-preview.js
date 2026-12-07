// ADMIN: SEO preview (Google search result + social share card) aur SEO checks.
// Ye sirf admin panel (/admin) mein chalta hai, website ke visitors ko nahi milta.
// Isme koi build step nahi; Sveltia CMS ka `h` (createElement) istemal hota hai.
;(function () {
  var SITE = 'https://kashifseoexpert.com'
  var HOST = 'kashifseoexpert.com'

  var slugify = function (s) {
    return String(s || '')
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  }
  var str = function (v) {
    return v === undefined || v === null ? '' : String(v)
  }
  var clip = function (s, n) {
    return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s
  }
  var words = function (s) {
    return str(s).split(/\s+/).filter(Boolean)
  }

  // entry.getIn(['data', ...]) (Immutable jaisa) ya seedha object, dono par chalta hai
  function dataOf(entry) {
    var d = entry && entry.getIn ? entry.getIn(['data']) : entry && entry.data
    if (d && typeof d.toJS === 'function') d = d.toJS()
    return d || {}
  }

  var C = {
    ok: '#16a34a',
    warn: '#d97706',
    bad: '#dc2626',
    muted: '#6b7280',
    line: '#e5e7eb',
  }

  function Check(props) {
    var color = props.level === 'ok' ? C.ok : props.level === 'warn' ? C.warn : C.bad
    var icon = props.level === 'ok' ? '✔' : props.level === 'warn' ? '!' : '✖'
    return h(
      'li',
      { style: { display: 'flex', gap: '8px', alignItems: 'flex-start', margin: '6px 0', fontSize: '13px', lineHeight: '1.4' } },
      h('span', { style: { color: color, fontWeight: 700, minWidth: '14px' } }, icon),
      h('span', null, props.text),
    )
  }

  function Counter(props) {
    var n = props.value.length
    var ok = n >= props.min && n <= props.max
    return h(
      'span',
      { style: { fontSize: '12px', color: ok ? C.ok : n === 0 ? C.bad : C.warn, marginLeft: '8px' } },
      n + ' / ' + props.max + ' characters',
    )
  }

  // Google result jaisa dikhne wala card
  function Serp(props) {
    var shownTitle = clip(props.title || '(no SEO title)', 60)
    var shownDesc = clip(props.description || '(no meta description)', 160)
    var crumbs = props.path.replace(/^\//, '').split('/').filter(Boolean)
    return h(
      'div',
      { style: { background: '#fff', border: '1px solid ' + C.line, borderRadius: '12px', padding: '16px 18px', maxWidth: '640px', fontFamily: 'Arial, sans-serif' } },
      h(
        'div',
        { style: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' } },
        h('div', { style: { width: '28px', height: '28px', borderRadius: '50%', background: '#e8f0fe', color: '#1a73e8', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '13px' } }, 'K'),
        h(
          'div',
          null,
          h('div', { style: { fontSize: '14px', color: '#202124', lineHeight: '1.2' } }, 'Kashif – SEO Specialist'),
          h('div', { style: { fontSize: '12px', color: '#4d5156', lineHeight: '1.3' } }, [HOST].concat(crumbs).join(' › ')),
        ),
      ),
      h('div', { style: { fontSize: '20px', color: '#1a0dab', lineHeight: '1.3', marginBottom: '3px' } }, shownTitle),
      h('div', { style: { fontSize: '14px', color: '#4d5156', lineHeight: '1.58' } }, shownDesc),
    )
  }

  // WhatsApp / Facebook / LinkedIn jaisa share card
  function Social(props) {
    return h(
      'div',
      { style: { background: '#fff', border: '1px solid ' + C.line, borderRadius: '12px', overflow: 'hidden', maxWidth: '420px', fontFamily: 'Arial, sans-serif' } },
      props.image
        ? h('img', { src: props.image, alt: '', style: { display: 'block', width: '100%', aspectRatio: '1200 / 630', objectFit: 'cover', background: '#f3f4f6' } })
        : h('div', { style: { aspectRatio: '1200 / 630', background: '#f3f4f6', display: 'grid', placeItems: 'center', color: C.muted, fontSize: '13px' } }, 'No image'),
      h(
        'div',
        { style: { padding: '10px 14px 12px' } },
        h('div', { style: { fontSize: '12px', color: C.muted, textTransform: 'uppercase', letterSpacing: '.04em' } }, HOST),
        h('div', { style: { fontSize: '15px', fontWeight: 700, color: '#111827', margin: '2px 0' } }, clip(props.title || '(no title)', 70)),
        h('div', { style: { fontSize: '13px', color: '#4b5563', lineHeight: '1.4' } }, clip(props.description || '', 120)),
      ),
    )
  }

  function Box(props) {
    return h(
      'section',
      { style: { margin: '0 0 22px' } },
      h('h3', { style: { fontSize: '13px', textTransform: 'uppercase', letterSpacing: '.06em', color: C.muted, margin: '0 0 8px' } }, props.title),
      props.children,
    )
  }

  // Ek page/post ke SEO ke checks (Rank Math jaisa chhota score)
  function runChecks(o) {
    var out = []
    var kw = str(o.focusKeyword).trim().toLowerCase()
    var title = str(o.seoTitle || o.title)
    var desc = str(o.metaDescription || o.description)
    var add = function (level, text) {
      out.push({ level: level, text: text })
    }

    if (!kw) add('warn', 'Focus keyword set nahi hai. Pehle apna main keyword likho.')
    else {
      add('ok', 'Focus keyword: "' + kw + '"')
      add(title.toLowerCase().indexOf(kw) !== -1 ? 'ok' : 'bad', 'Keyword SEO title mein ' + (title.toLowerCase().indexOf(kw) !== -1 ? 'hai.' : 'nahi hai.'))
      add(desc.toLowerCase().indexOf(kw) !== -1 ? 'ok' : 'warn', 'Keyword meta description mein ' + (desc.toLowerCase().indexOf(kw) !== -1 ? 'hai.' : 'nahi hai.'))
      if (o.slug !== undefined) {
        var inUrl = str(o.slug).indexOf(slugify(kw)) !== -1
        add(inUrl ? 'ok' : 'warn', 'Keyword URL mein ' + (inUrl ? 'hai.' : 'nahi hai (URL slug mein shamil karna behtar hai).'))
      }
      if (o.body !== undefined) {
        var first = words(o.body).slice(0, 100).join(' ').toLowerCase()
        add(first.indexOf(kw) !== -1 ? 'ok' : 'warn', 'Keyword article ke pehle 100 lafzon mein ' + (first.indexOf(kw) !== -1 ? 'hai.' : 'nahi hai.'))
      }
    }

    if (title.length === 0) add('bad', 'SEO title khali hai.')
    else if (title.length < 30) add('warn', 'SEO title chhota hai (' + title.length + '). 50 se 60 harf behtar.')
    else if (title.length > 60) add('warn', 'SEO title lamba hai (' + title.length + '), Google isay kaat dega.')
    else add('ok', 'SEO title ki lambai theek hai (' + title.length + ').')

    if (desc.length === 0) add('bad', 'Meta description khali hai.')
    else if (desc.length < 70) add('warn', 'Meta description chhoti hai (' + desc.length + '). 120 se 160 harf behtar.')
    else if (desc.length > 160) add('warn', 'Meta description lambi hai (' + desc.length + '), Google isay kaat dega.')
    else add('ok', 'Meta description ki lambai theek hai (' + desc.length + ').')

    if (o.body !== undefined) {
      var n = words(o.body).length
      add(n >= 600 ? 'ok' : n >= 300 ? 'warn' : 'bad', 'Article ke ' + n + ' lafz hain' + (n >= 600 ? '.' : ' (600+ behtar hota hai).'))
      add(o.image ? 'ok' : 'warn', o.image ? 'Featured image maujood hai.' : 'Featured image nahi lagayi.')
      if (o.image) add(str(o.imageAlt).trim() ? 'ok' : 'warn', str(o.imageAlt).trim() ? 'Image alt text maujood hai.' : 'Image alt text khali hai.')
    }

    if (o.noindex) add('bad', 'NOINDEX on hai: Google is page ko search mein nahi dikhayega aur sitemap se bhi hat jayega.')
    if (o.nofollow) add('warn', 'Nofollow on hai: Google is page ke links follow nahi karega.')
    if (str(o.canonical).trim()) {
      var c = str(o.canonical).trim()
      add('warn', 'Custom canonical lagaya hai (' + c + '). Ye page sitemap mein nahi jayega jab tak canonical iska apna link na ho.')
    }
    if (str(o.schemaCustom).trim()) {
      var okJson = true
      try {
        JSON.parse(o.schemaCustom)
      } catch (e) {
        okJson = false
      }
      add(okJson ? 'ok' : 'bad', okJson ? 'Custom schema ka JSON theek hai.' : 'Custom schema ka JSON ghalat hai, isay website ignore kar degi.')
    }
    return out
  }

  function Checks(props) {
    var list = runChecks(props.data)
    var bad = list.filter(function (c) {
      return c.level === 'bad'
    }).length
    var warn = list.filter(function (c) {
      return c.level === 'warn'
    }).length
    return h(
      'div',
      { style: { background: '#fff', border: '1px solid ' + C.line, borderRadius: '12px', padding: '10px 16px', maxWidth: '640px' } },
      h('div', { style: { fontSize: '13px', color: C.muted, margin: '4px 0' } }, bad + ' problem, ' + warn + ' suggestion'),
      h(
        'ul',
        { style: { listStyle: 'none', margin: 0, padding: 0 } },
        list.map(function (c, i) {
          return h(Check, { key: i, level: c.level, text: c.text })
        }),
      ),
    )
  }

  function assetUrl(getAsset, path) {
    if (!path) return ''
    try {
      var a = getAsset ? getAsset(path) : null
      var u = a ? (typeof a === 'string' ? a : a.url || String(a)) : ''
      return u && u !== '[object Object]' ? u : /^https?:/.test(path) ? path : ''
    } catch (e) {
      return ''
    }
  }

  // ---- Blog post ----
  function BlogPreview(props) {
    var d = dataOf(props.entry)
    var slug = str(d.slug) || slugify(d.title)
    var path = '/blog/' + slug
    var seoTitle = str(d.seoTitle) || (d.title ? d.title + ' | Kashif' : '')
    var seoDesc = str(d.metaDescription) || str(d.description)
    var shareImg = assetUrl(props.getAsset, d.ogImage || d.image)
    var data = {
      focusKeyword: d.focusKeyword,
      seoTitle: seoTitle,
      title: d.title,
      metaDescription: seoDesc,
      description: d.description,
      slug: slug,
      body: str(d.body),
      image: d.image,
      imageAlt: d.imageAlt,
      noindex: d.noindex,
      nofollow: d.nofollow,
      canonical: d.canonical,
      schemaCustom: d.schemaCustom,
    }
    return h(
      'div',
      { style: { padding: '4px 2px 40px', fontFamily: 'system-ui, sans-serif' } },
      h(
        Box,
        { title: 'Google search preview' },
        h(Serp, { title: seoTitle, description: seoDesc, path: path }),
        h(
          'div',
          { style: { marginTop: '8px', fontSize: '12px', color: C.muted } },
          'SEO title',
          h(Counter, { value: seoTitle, min: 30, max: 60 }),
          h('span', { style: { margin: '0 10px' } }, '|'),
          'Meta description',
          h(Counter, { value: seoDesc, min: 70, max: 160 }),
        ),
        h('div', { style: { marginTop: '6px', fontSize: '12px', color: C.muted } }, 'Link: ' + SITE + path),
      ),
      h(Box, { title: 'Social share preview (WhatsApp, Facebook, LinkedIn)' }, h(Social, { image: shareImg, title: str(d.ogTitle) || seoTitle, description: str(d.ogDescription) || seoDesc })),
      h(Box, { title: 'SEO checks' }, h(Checks, { data: data })),
      h(
        Box,
        { title: 'Article preview' },
        h('h1', { style: { fontSize: '26px', lineHeight: '1.25', margin: '0 0 12px' } }, str(d.title)),
        props.widgetFor('body'),
      ),
    )
  }

  // ---- Pages (Home / Blog) ----
  function PagesPreview(props) {
    var d = dataOf(props.entry)
    var pages = [
      ['home', 'Home page', '/'],
      ['blog', 'Blog page', '/blog'],
    ]
    return h(
      'div',
      { style: { padding: '4px 2px 40px', fontFamily: 'system-ui, sans-serif' } },
      pages.map(function (p) {
        var o = d[p[0]] || {}
        var title = str(o.seoTitle)
        var desc = str(o.metaDescription)
        var data = { focusKeyword: o.focusKeyword, seoTitle: title, metaDescription: desc, noindex: o.noindex, nofollow: o.nofollow, canonical: o.canonical }
        return h(
          'div',
          { key: p[0], style: { marginBottom: '34px' } },
          h('h2', { style: { fontSize: '18px', margin: '0 0 14px' } }, p[1]),
          h(Box, { title: 'Google search preview' }, h(Serp, { title: title, description: desc, path: p[2] }), h('div', { style: { marginTop: '8px', fontSize: '12px', color: C.muted } }, 'SEO title', h(Counter, { value: title, min: 30, max: 60 }), h('span', { style: { margin: '0 10px' } }, '|'), 'Meta description', h(Counter, { value: desc, min: 70, max: 160 }))),
          h(Box, { title: 'Social share preview' }, h(Social, { image: assetUrl(props.getAsset, o.ogImage || '/profile.jpg'), title: str(o.ogTitle) || title, description: str(o.ogDescription) || desc })),
          h(Box, { title: 'SEO checks' }, h(Checks, { data: data })),
        )
      }),
    )
  }

  function register() {
    if (!window.CMS || !window.h || !CMS.registerPreviewTemplate) return false
    CMS.registerPreviewTemplate('blog', BlogPreview)
    CMS.registerPreviewTemplate('seo', PagesPreview)
    return true
  }
  if (!register()) window.addEventListener('load', register)
})()
