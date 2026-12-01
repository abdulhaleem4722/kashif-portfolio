import { site } from '../data'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {year} <strong>{site.name}</strong> – {site.role} | Available for freelance SEO work worldwide
        </p>
        <p className="footer-links">
          SEO Services: <a href="#how-i-help">Keyword Research</a> · <a href="#how-i-help">On-Page SEO</a> ·{' '}
          <a href="#skills">Content Optimization</a> · <a href="#skills">Local SEO</a> · <a href="#faq">SEO FAQ</a>
        </p>
      </div>
    </footer>
  )
}