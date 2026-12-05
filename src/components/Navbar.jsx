import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navLinks as baseLinks, site } from '../data'
import ThemeToggle from './ThemeToggle'

// Blog ka link Contact se pehle
const navLinks = [
  ...baseLinks.filter((l) => l.href !== '#contact'),
  { label: 'Blog', href: '/blog' },
  ...baseLinks.filter((l) => l.href === '#contact'),
]

export default function Navbar() {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const onBlog = pathname === '/blog' || pathname.startsWith('/blog/')
  const [open, setOpen] = useState(false)
  const [homeActive, setActive] = useState('#home')
  const active = onBlog ? '/blog' : onHome ? homeActive : ''
  const [scrolled, setScrolled] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false })
  const linkRefs = useRef({})

  // Scroll karte waqt dekhta hai ke abhi kaun sa section screen par hai
  useEffect(() => {
    if (!onHome) {
      const f = requestAnimationFrame(() => setScrolled(window.scrollY > 20))
      const onS = () => setScrolled(window.scrollY > 20)
      window.addEventListener('scroll', onS, { passive: true })
      return () => {
        cancelAnimationFrame(f)
        window.removeEventListener('scroll', onS)
      }
    }
    const ids = navLinks.filter((l) => l.href.startsWith('#')).map((l) => l.href.slice(1))

    const update = () => {
      const offset = 140
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset) current = id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = 'contact'
      }
      setActive('#' + current)
      setScrolled(window.scrollY > 20)
    }

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        update()
        ticking = false
      })
    }

    const first = requestAnimationFrame(update)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(first)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [onHome])

  // Neela "sliding pill" active link ke peeche: position naap kar set hoti hai
  useEffect(() => {
    const measure = () => {
      const el = linkRefs.current[active]
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true })
    }
    measure()
    if (!active) setPill((p) => ({ ...p, ready: false }))
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [active])

  return (
    <header className="sticky top-3 z-50 px-3">
      <div
        className={`relative mx-auto flex max-w-[1120px] items-center justify-between rounded-full border border-[color:var(--nav-border)] px-3 py-2 pl-5 backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--nav-bg-scrolled)] shadow-[0_12px_32px_var(--nav-shadow)]'
            : 'bg-[var(--nav-bg)] shadow-[0_6px_20px_var(--nav-shadow)]'
        }`}
      >
        <Link to="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-[color:var(--strong)]">
          {/* Logo: hero wali hi photo (face par zoom). Photo na mile to naam ka pehla harf */}
          <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 text-sm ring-2 ring-blue-500/70">
            {imgFailed ? (
              site.name.charAt(0)
            ) : (
              <img
                src={site.photo}
                alt={site.name}
                width="36"
                height="36"
                className="size-full origin-top scale-[1.9] object-cover object-top"
                onError={() => setImgFailed(true)}
              />
            )}
          </span>
          {site.name}
        </Link>

        <div className="order-3 flex items-center gap-2">
          <button
            className="grid size-10 place-items-center gap-1 rounded-full border border-[color:var(--nav-border)] bg-transparent p-0 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span className="block h-0.5 w-5 rounded bg-[var(--strong)]" />
            <span className="block h-0.5 w-5 rounded bg-[var(--strong)]" />
            <span className="block h-0.5 w-5 rounded bg-[var(--strong)]" />
          </button>
          <ThemeToggle />
        </div>

        <nav
          aria-label="Main navigation"
          className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full mt-2 flex-col gap-1 rounded-3xl border border-[color:var(--nav-border)] bg-[var(--nav-menu-bg)] p-2 backdrop-blur-xl lg:relative lg:top-auto lg:mt-0 lg:flex lg:flex-row lg:items-center lg:gap-0.5 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none`}
        >
          {/* sliding highlight (sirf desktop) */}
          <span
            aria-hidden="true"
            className={`absolute inset-y-0 my-auto hidden h-9 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 shadow-[0_0_22px_rgba(59,130,246,0.55)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:block ${
              pill.ready ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ left: pill.left, width: pill.width }}
          />
          {navLinks.map((l) => {
            const on = active === l.href
            const cls = `relative z-10 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 max-lg:rounded-2xl max-lg:py-3 ${
              on
                ? 'text-white max-lg:bg-blue-500/20 max-lg:text-[color:var(--strong)] max-lg:shadow-[inset_3px_0_0_#3b82f6]'
                : 'text-[color:var(--nav-text)] hover:text-[color:var(--strong)] max-lg:hover:bg-[var(--nav-hover)]'
            }`
            const common = {
              ref: (el) => (linkRefs.current[l.href] = el),
              'aria-current': on ? (l.href.startsWith('/') ? 'page' : 'location') : undefined,
              className: cls,
              onClick: () => {
                if (onHome && l.href.startsWith('#')) setActive(l.href)
                setOpen(false)
              },
            }
            if (l.href.startsWith('/')) {
              return (
                <Link key={l.href} to={l.href} {...common}>
                  {l.label}
                </Link>
              )
            }
            return onHome ? (
              <a key={l.href} href={l.href} {...common}>
                {l.label}
              </a>
            ) : (
              <Link key={l.href} to={{ pathname: '/', hash: l.href }} {...common}>
                {l.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
