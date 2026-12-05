import { caseStudies } from '../data'
import Reveal from './Reveal'
import CountUp from './CountUp'

function SiteFrame({ item }) {
  const host = item.link.replace(/^https?:\/\//, '').replace(/\/$/, '')
  return (
    <div className="frame">
      <div className="frame-bar">
        <i />
        <i />
        <i />
        <span className="frame-url">{host}</span>
      </div>
      <div className={`frame-body ${item.image ? 'has-img' : ''}`}>
        {item.image ? (
          <img src={item.image} alt={`${item.title} website homepage`} width="1000" height="465" loading="lazy" />
        ) : (
          <span className="frame-mono">{item.title.charAt(0)}</span>
        )}
      </div>
    </div>
  )
}

function Step({ label, children }) {
  return (
    <div className="cs-step">
      <h4>{label}</h4>
      <div>{children}</div>
    </div>
  )
}

export default function CaseStudies() {
  return (
    <section id="case-studies" className="section section-alt">
      <div className="container">
        <Reveal>
          <span className="cs-label">{caseStudies.label}</span>
          <h2 className="section-title">{caseStudies.title}</h2>
          <p className="section-intro">{caseStudies.intro}</p>
        </Reveal>

        {caseStudies.items.map((item, i) => (
          <Reveal key={item.title} as="article" dir={i % 2 === 0 ? 'from-left' : 'from-right'} className={`case ${i % 2 ? 'rev' : ''}`}>
            <div className="case-vis">
              <SiteFrame item={item} />
              {item.stats?.length > 0 && (
                <div className="case-stats">
                  {item.stats.map((s) => (
                    <div key={s.label} className="case-stat">
                      <CountUp value={s.value} />
                      <span>{s.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="case-body">
              <div className="tags">
                {item.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <h3>{item.title}</h3>
              <p className="case-summary">{item.summary}</p>

              {item.challenge && <Step label="CHALLENGE">{item.challenge}</Step>}
              {item.work?.length > 0 && (
                <Step label="WHAT I DID">
                  <ul>
                    {item.work.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </Step>
              )}
              {item.result && <Step label="RESULT">{item.result}</Step>}

              <a
                href={item.link}
                className="link case-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${item.title} website (opens in a new tab)`}
              >
                View Website →
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
