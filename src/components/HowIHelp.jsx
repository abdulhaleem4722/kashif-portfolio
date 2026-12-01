import { howIHelp } from '../data'

export default function HowIHelp() {
  return (
    <section id="how-i-help" className="section">
      <div className="container">
        <h2 className="section-title">How I Help Websites Rank</h2>
        <p className="section-intro">{howIHelp.intro}</p>
        <div className="grid grid-2">
          {howIHelp.items.map((item, i) => (
            <article key={item.title} className="card">
              <span className="step">{i + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}