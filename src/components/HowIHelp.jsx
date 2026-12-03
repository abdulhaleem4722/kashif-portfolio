import { howIHelp } from '../data'
import { Icon } from './Icon'

export default function HowIHelp() {
  return (
    <section id="how-i-help" className="section">
      <div className="container">
        <h2 className="section-title">{howIHelp.title}</h2>
        <p className="section-intro">{howIHelp.intro}</p>
        <div className="grid grid-2">
          {howIHelp.items.map((item) => (
            <article key={item.title} className="card svc-card">
              <span className="svc-icon">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}