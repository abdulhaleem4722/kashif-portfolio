import { useState } from 'react'
import { faqs } from '../data'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section section-alt">
      {/* FAQ rich results ke liye structured data (data.js se khud banta hai) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />
      <div className="container narrow">
        <h2 className="section-title">Frequently Asked Questions – SEO Services</h2>
        <div className="faq-list">
          {faqs.map((f, i) => {
            const isOpen = openIndex === i
            return (
              <div key={f.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  className="faq-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <span className="faq-plus">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <p className="faq-a">{f.a}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
