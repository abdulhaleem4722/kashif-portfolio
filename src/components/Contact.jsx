import { useState } from 'react'
import { site } from '../data'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // Web3Forms key ho to message seedha email par aata hai; key na ho to purani tarah email app khulti hai.
  const onSubmit = async (e) => {
    e.preventDefault()
    const subject = `SEO inquiry from ${form.name}`

    if (!site.formKey) {
      const body = `${form.message}\n\nFrom: ${form.name} (${form.email})`
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: site.formKey,
          subject,
          from_name: 'Website contact form',
          name: form.name,
          email: form.email,
          message: form.message,
          botcheck: e.target.botcheck.checked,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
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
            {/* Spam bots ke liye chhupa hua box (insan ise nahi dekhte) */}
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" />
            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>
            <p role="status" aria-live="polite" className="mt-3 min-h-6 text-center text-[0.92rem]">
              {status === 'sent' && <span className="text-emerald-400">Thank you! Your message has been sent. I will reply soon.</span>}
              {status === 'error' && (
                <span className="text-red-400">
                  Sorry, something went wrong. Please email me at <a href={`mailto:${site.email}`}>{site.email}</a> or message me on WhatsApp.
                </span>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
