import { skills } from '../data'

function SkillGrid({ items }) {
  return (
    <div className="grid grid-4">
      {items.map((s) => (
        <article key={s.title} className="card skill-card">
          <div className="icon">{s.icon}</div>
          <h4>{s.title}</h4>
          <p>{s.text}</p>
        </article>
      ))}
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <h2 className="section-title">SEO Skills &amp; Expertise</h2>
        <h3 className="sub-title">Primary SEO Skills</h3>
        <SkillGrid items={skills.primary} />
        <h3 className="sub-title">Supporting SEO &amp; Web Skills</h3>
        <SkillGrid items={skills.supporting} />
      </div>
    </section>
  )
}