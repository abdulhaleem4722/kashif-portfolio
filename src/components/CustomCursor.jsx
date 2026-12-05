import { useEffect, useRef } from 'react'

// Jin cheezon par cursor bara ho jata hai
const HOVER_SEL = 'a, button, summary, select, label[for], [role="tab"], [role="button"], .btn, .chip, .tab-btn'
// Jahan type karte hain wahan asli cursor (I-beam) rehta hai
const TEXT_SEL = 'input, textarea, [contenteditable="true"]'

const base = 'pointer-events-none fixed left-0 top-0 will-change-transform'

export default function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const glow = useRef(null)

  useEffect(() => {
    // Sirf mouse/trackpad wale device par (phone/tablet par nahi)
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!fine.matches) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const els = [dot.current, ring.current, glow.current]
    const root = document.documentElement
    root.classList.add('custom-cursor')

    const mouse = { x: -200, y: -200 }
    const ringPos = { x: -200, y: -200 }
    const glowPos = { x: -200, y: -200 }
    let hoverState = 'idle'
    let isDown = false
    let seen = false
    let raf = 0

    // state inner element par lagti hai (outer sirf position ke liye hai)
    const setState = (s) => els.forEach((el) => el?.firstElementChild && (el.firstElementChild.dataset.state = s))
    const current = () => (isDown && hoverState !== 'text' ? 'down' : hoverState)

    const place = (el, p) => {
      el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`
    }

    const tick = () => {
      const k = reduce ? 1 : 0.2
      ringPos.x += (mouse.x - ringPos.x) * k
      ringPos.y += (mouse.y - ringPos.y) * k
      glowPos.x += (mouse.x - glowPos.x) * (reduce ? 1 : 0.08)
      glowPos.y += (mouse.y - glowPos.y) * (reduce ? 1 : 0.08)
      place(dot.current, mouse)
      place(ring.current, ringPos)
      place(glow.current, glowPos)
      raf = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!seen) {
        seen = true
        ringPos.x = glowPos.x = mouse.x
        ringPos.y = glowPos.y = mouse.y
      }
      const t = e.target instanceof Element ? e.target : null
      hoverState = t?.closest(TEXT_SEL) ? 'text' : t?.closest(HOVER_SEL) ? 'hover' : 'idle'
      setState(current())
    }

    const onDown = (e) => {
      isDown = true
      setState(current())
      if (reduce) return
      if (e.target instanceof Element && e.target.closest(TEXT_SEL)) return
      const r = document.createElement('span')
      r.className =
        'pointer-events-none fixed z-[9998] size-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[color:var(--accent)] animate-cursor-ripple'
      r.style.left = `${e.clientX}px`
      r.style.top = `${e.clientY}px`
      r.addEventListener('animationend', () => r.remove())
      document.body.appendChild(r)
    }
    const onUp = () => {
      isDown = false
      setState(current())
    }
    const onLeave = () => setState('hidden')

    setState('hidden')
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    root.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('custom-cursor')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      root.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  const outer = `${base}`
  const center = 'absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2'
  return (
    <div aria-hidden="true">
      {/* halki roshni jo cursor ke peeche chalti hai */}
      <div ref={glow} className={`${outer} z-[9990] max-md:hidden motion-reduce:hidden`}>
        <div
          data-state="hidden"
          className={`${center} size-[420px] rounded-full opacity-0 transition-opacity duration-500 [background:radial-gradient(circle,color-mix(in_srgb,var(--accent)_16%,transparent)_0%,transparent_65%)] data-[state=idle]:opacity-100 data-[state=hover]:opacity-100 data-[state=down]:opacity-100`}
        />
      </div>
      {/* bahar ki ring (peeche se smooth follow karti hai) */}
      <div ref={ring} className={`${outer} z-[9999]`}>
        <div
          data-state="hidden"
          className={`${center} size-9 rounded-full border-2 border-[color:var(--accent)] opacity-0 shadow-[0_0_0_1.5px_rgba(255,255,255,0.75),inset_0_0_0_1px_rgba(255,255,255,0.35)] transition-[scale,opacity,background-color] duration-300 data-[state=idle]:opacity-100 data-[state=hover]:scale-[1.7] data-[state=hover]:bg-[color-mix(in_srgb,var(--accent)_20%,transparent)] data-[state=hover]:opacity-100 data-[state=down]:scale-75 data-[state=down]:opacity-100`}
        />
      </div>
      {/* beech ka chhota dot (foran follow karta hai) */}
      <div ref={dot} className={`${outer} z-[9999]`}>
        <div
          data-state="hidden"
          className={`${center} size-2 rounded-full bg-[var(--accent)] opacity-0 shadow-[0_0_0_2px_rgba(255,255,255,0.9)] transition-[scale,opacity] duration-200 data-[state=idle]:opacity-100 data-[state=hover]:scale-75 data-[state=hover]:opacity-100 data-[state=down]:scale-150 data-[state=down]:opacity-100`}
        />
      </div>
    </div>
  )
}
