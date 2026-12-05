import { useState } from 'react'
import { site } from '../data'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // Backend nahi hai, isliye submit par email app khulti hai.
  // Baad mein Formspree / EmailJS laga sakte hain.
  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`SEO inquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  const info = [
    { icon: '📧', title: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: '📱', title: 'Phone', value: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` },
    { icon: '📍', title: 'Location', value: site.location },
    {
      icon: '💼',
      title: 'Availability',
      value: 'Available for freelance SEO projects worldwide — keyword research, on-page optimization, and content strategy',
    },
  ]

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-grid">
          <div className="contact-info">
            {info.map((i) => (
              <div key={i.title} className="card info-card">
                <span className="icon">{i.icon}</span>
                <div>
                  <h3>{i.title}</h3>
                  {i.href ? <a href={i.href}>{i.value}</a> : <p>{i.value}</p>}
                </div>
              </div>
            ))}
          </div>

          <form className="card contact-form" onSubmit={onSubmit}>
            <label>
              Your Name
              <input name="name" value={form.name} onChange={update} required />
            </label>
            <label>
              Your Email
              <input type="email" name="email" value={form.email} onChange={update} required />
            </label>
            <label>
              Message
              <textarea name="message" rows="5" value={form.message} onChange={update} required />
            </label>
            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
