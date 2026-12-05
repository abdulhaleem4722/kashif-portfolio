import { work } from '../data'

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="container">
        <h2 className="section-title">My Work – SEO Projects</h2>
        <p className="section-intro">{work.intro}</p>
        <div className="grid grid-3">
          {work.projects.map((p) => (
            <article key={p.title} className="card project-card">
              <div className="project-top">
                <span className="icon">{p.icon}</span>
                <span className="live">LIVE</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>

              {/* bullets khali hon to ye hissa nahi dikhta */}
              {p.bullets?.length > 0 && (
                <>
                  <h4>SEO Work:</h4>
                  <ul>
                    {p.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </>
              )}

              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={p.link}
                className="link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${p.title} website (opens in a new tab)`}
              >
                View Website →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
