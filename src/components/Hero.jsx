import { useState } from 'react'
import { hero, site } from '../data'

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1>{hero.title}</h1>
          <h2>{hero.subtitle}</h2>
          <p>{hero.text}</p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              Hire Me for SEO Work
            </a>
            <a href="#how-i-help" className="btn btn-outline">
              How I Help Websites Rank
            </a>
          </div>
        </div>

        <div className="hero-photo">
          <div className="photo-frame">
            {imgFailed ? (
              <div className="photo-fallback">{site.name.charAt(0)}</div>
            ) : (
              <img
                src={site.photo}
                alt={`${site.name} – ${site.role}`}
                onError={() => setImgFailed(true)}
              />
            )}
          </div>
          <div className="badges">
            {hero.badges.map((b) => (
              <span key={b} className="badge">
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}