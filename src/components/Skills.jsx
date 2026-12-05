import { skills, tools, toolCategories, toolsIntro } from '../data'
import { Icon } from './Icon'

// Tool ke naam se chhota monogram (jaise "Search Console" -> "SC")
const abbr = (name) => {
  const words = name.replace(/\(.*?\)/g, '').trim().split(/\s+/)
  const letters = words.length > 1 ? words[0][0] + words[1][0] : words[0].slice(0, 2)
  return letters.toUpperCase()
}

// Tools ko 3 rows mein bantna (har row mein alag alag category ke tools aate hain)
const ROWS = [0, 1, 2].map((r) => tools.filter((_, i) => i % 3 === r))
const SPEEDS = ['55s', '62s', '58s'] // har row ki alag raftaar

function Chip({ tool }) {
  return (
    <span className="chip">
      <span className="chip-badge" style={{ background: toolCategories[tool.cat] }}>
        {abbr(tool.name)}
      </span>
      {tool.name}
    </span>
  )
}

function MarqueeRow({ items, speed, reverse }) {
  // Do copies taake patti beech mein ruke baghair musalsal chalti rahe
  return (
    <div className="marquee-row" style={{ '--dur': speed, '--dir': reverse ? 'reverse' : 'normal' }}>
      <div className="marquee-track">
        {items.map((t) => (
          <Chip key={t.name} tool={t} />
        ))}
      </div>
      <div className="marquee-track" aria-hidden="true">
        {items.map((t) => (
          <Chip key={t.name} tool={t} />
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <h2 className="section-title">SEO Skills &amp; Expertise</h2>

        <div className="grid grid-4 skills-grid">
          {skills.map((s) => (
            <article key={s.title} className="card skill-box">
              <span className="svc-icon">
                <Icon name={s.icon} />
              </span>
              <h3>{s.title}</h3>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="tools">
          <h3 className="tools-title">Tools &amp; Software I Use</h3>
          <p className="tools-intro">{toolsIntro}</p>
          <div className="marquee">
            {ROWS.map((items, i) => (
              <MarqueeRow key={i} items={items} speed={SPEEDS[i]} reverse={i === 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
