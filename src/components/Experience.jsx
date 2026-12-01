import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <h2 className="section-title">SEO Projects &amp; Practice</h2>
        <div className="timeline">
          {experience.map((e) => (
            <article key={e.title} className="card timeline-item">
              <h3>{e.title}</h3>
              <h4>{e.sub}</h4>
              <p>{e.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}