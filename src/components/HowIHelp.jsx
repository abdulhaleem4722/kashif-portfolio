import { useRef, useState } from 'react'
import { howIHelp } from '../data'
import { Icon } from './Icon'
import Reveal from './Reveal'
import CaseStudies from './CaseStudies'

export default function HowIHelp() {
  const [active, setActive] = useState(0)
  const btnRefs = useRef([])
  const item = howIHelp.items[active]

  // Keyboard: upar/neeche arrow se service badalna
  const onKey = (e) => {
    const last = howIHelp.items.length - 1
    let next = null
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = active === last ? 0 : active + 1
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = active === 0 ? last : active - 1
    if (next !== null) {
      e.preventDefault()
      setActive(next)
      btnRefs.current[next]?.focus()
    }
  }

  return (
    <>
      <section id="how-i-help" className="section">
        <div className="container">
          <Reveal>
            <h2 className="section-title">{howIHelp.title}</h2>
            <p className="section-intro">{howIHelp.intro}</p>
          </Reveal>

          <Reveal className="hih-tabs" delay={0.1}>
            <div className="tab-list" role="tablist" aria-label="SEO services" onKeyDown={onKey}>
              {howIHelp.items.map((it, i) => (
                <button
                  key={it.title}
                  ref={(el) => (btnRefs.current[i] = el)}
                  role="tab"
                  id={`tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="tab-panel"
                  tabIndex={i === active ? 0 : -1}
                  className={`tab-btn ${i === active ? 'active' : ''}`}
                  onClick={() => setActive(i)}
                >
                  <span className="tab-n">{i + 1}</span>
                  <span>{it.title}</span>
                </button>
              ))}
            </div>

            <div className="tab-panel" key={item.title} id="tab-panel" role="tabpanel" aria-labelledby={`tab-${active}`}>
              <div>
                <span className="svc-icon">
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {item.points?.length > 0 && (
                  <ul className="panel-points">
                    {item.points.map((p, i) => (
                      <li key={p} style={{ '--i': i }}>
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
                <a href="#contact" className="btn btn-primary panel-cta">
                  Discuss this service →
                </a>
              </div>

              {item.tools?.length > 0 && (
                <aside className="panel-side">
                  <h4>TOOLS I USE</h4>
                  <ul>
                    {item.tools.map((t, i) => (
                      <li key={t} style={{ '--i': i }}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <CaseStudies />
    </>
  )
}
