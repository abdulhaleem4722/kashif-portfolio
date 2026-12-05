import { useEffect, useState } from 'react'

import { KEY } from './theme'

export default function ThemeToggle() {
  const [theme, setTheme] = useState('dark')
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'dark')
  }, [])
  const isLight = theme === 'light'

  const toggle = () => {
    const next = isLight ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    setTheme(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      /* ignore */
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'light' ? '#ffffff' : '#0f172a')
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
      title={isLight ? 'Dark mode' : 'Light mode'}
      className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border border-[color:var(--nav-border)] bg-transparent p-0 text-[color:var(--strong)] transition-colors hover:bg-[var(--nav-hover)]"
    >
      {/* Sun */}
      <svg
        viewBox="0 0 24 24"
        className={`absolute size-5 fill-none stroke-current transition-all duration-500 motion-reduce:transition-none ${
          isLight ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'
        }`}
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      {/* Moon */}
      <svg
        viewBox="0 0 24 24"
        className={`absolute size-5 fill-none stroke-current transition-all duration-500 motion-reduce:transition-none ${
          isLight ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'
        }`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
      </svg>
    </button>
  )
}
