import { useEffect, useState } from 'react'
import { navLinks, site } from '../data'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(navLinks[0].href)

  // Scroll karte waqt dekhta hai ke abhi kaun sa section screen par hai
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))

    const update = () => {
      const offset = 140 // navbar ki height ke hisaab se
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset) current = id
      }
      // Page ke bilkul neeche pahunch jayen to aakhri link (Contact)
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = ids[ids.length - 1]
      }
      setActive('#' + current)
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
  }, [])

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="logo">
          {site.name}
        </a>
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav aria-label="Main navigation" className={`nav-links ${open ? 'open' : ''}`}>
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={active === l.href ? 'active' : ''}
              aria-current={active === l.href ? 'location' : undefined}
              onClick={() => {
                setActive(l.href)
                setOpen(false)
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}