import { useRef, useState } from 'react'
import { hero, site } from '../data'
import HeroScene from './HeroScene'

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false)
  const frameRef = useRef(null)

  // Mouse ke saath photo halka sa 3D tilt hota hai
  const onMove = (e) => {
    const el = frameRef.current
    if (!el) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`
  }
  const onLeave = () => {
    if (frameRef.current) frameRef.current.style.transform = ''
  }

  return (
    <section id="home" className="hero relative overflow-hidden">
      <HeroScene />
      <div className="container hero-inner relative z-10">
        <div className="hero-text">
          <h1 className="reveal" style={{ '--d': '0.05s' }}>
            {hero.title}
          </h1>
          <h2 className="reveal" style={{ '--d': '0.2s' }}>
            {hero.subtitle}
          </h2>
          <p className="reveal" style={{ '--d': '0.35s' }}>
            {hero.text}
          </p>
          <div className="hero-buttons reveal" style={{ '--d': '0.5s' }}>
            <a href="#contact" className="btn btn-primary btn-pulse">
              Hire Me for SEO Work
            </a>
            <a href="#how-i-help" className="btn btn-outline">
              How I Help Websites Rank
            </a>
          </div>
        </div>

        <div className="hero-photo reveal-photo" onMouseMove={onMove} onMouseLeave={onLeave}>
          <div className="photo-wrap">
            <div className="photo-frame" ref={frameRef}>
              {imgFailed ? (
                <div className="photo-fallback">{site.name.charAt(0)}</div>
              ) : (
                <img
                  src={site.photo}
                  alt={`${site.name} – ${site.role}`}
                  width="300"
                  height="300"
                  fetchPriority="high"
                  onError={() => setImgFailed(true)}
                />
              )}
            </div>
          </div>

          <div className="badges">
            {hero.badges.map((b, i) => (
              <span key={b} className="badge" style={{ '--i': i }}>
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
