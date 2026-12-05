import { testimonials } from '../data'

const initials = (name) =>
  name
    .replace(/[[\]]/g, '')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <h2 className="section-title">Client Testimonials</h2>
        <p className="section-intro">
          What clients say about working with me on their SEO
        </p>
        <div className="grid grid-3">
          {testimonials.map((t, i) => (
            <article key={i} className="card testimonial">
              <div className="stars">★★★★★</div>
              <p>“{t.text}”</p>
              <div className="person">
                <span className="avatar">
                  {t.photo ? (
                    <img src={t.photo} alt={t.name} width="48" height="48" loading="lazy" />
                  ) : (
                    initials(t.name)
                  )}
                </span>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
