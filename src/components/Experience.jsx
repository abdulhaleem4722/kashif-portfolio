import { experience } from '../data'
import Reveal from './Reveal'
import CountUp from './CountUp'
import { useInView } from './useInView'

export default function Experience() {
  const [ref, seen] = useInView()

  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <Reveal>
          <h2 className="section-title">{experience.title}</h2>
          <p className="section-intro">{experience.intro}</p>
        </Reveal>

        {/* Asli numbers hon tabhi ye patti dikhti hai */}
        {experience.stats?.length > 0 && (
          <Reveal className="xp-stats">
            {experience.stats.map((s) => (
              <div key={s.label} className="xp-stat">
                <CountUp value={s.value} />
                <span>{s.label}</span>
              </div>
            ))}
          </Reveal>
        )}

        <div ref={ref} className={`tl ${seen ? 'is-visible' : ''}`}>
          {experience.items.map((it, i) => (
            <Reveal
              key={it.title}
              dir={i % 2 === 0 ? 'from-left' : 'from-right'}
              delay={0.12 * i}
              className={`tl-item ${i % 2 === 0 ? 'left' : 'right'}`}
            >
              <span className="tl-dot" style={{ '--i': i }} />
              <article className="tl-card">
                <div className="tl-meta">
                  <span className="tl-label">{it.label}</span>
                  {it.period && <span className="tl-period">{it.period}</span>}
                </div>
                <h3>{it.title}</h3>
                {it.place && <h4>{it.place}</h4>}
                <p>{it.text}</p>
                {it.tags?.length > 0 && (
                  <div className="tags">
                    {it.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        {experience.certifications?.length > 0 && (
          <Reveal className="xp-certs">
            <h3>Certifications &amp; Learning</h3>
            <ul>
              {experience.certifications.map((c, i) => (
                <li key={c} style={{ '--i': i }}>
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  )
}
