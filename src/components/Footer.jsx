import { Link } from 'react-router-dom'
import { site } from '../data'
import SectionLink from './SectionLink'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {year} <strong>{site.name}</strong> – {site.role} | Available for freelance SEO work worldwide
        </p>
        <p className="footer-links">
          SEO Services: <SectionLink id="how-i-help">Keyword Research</SectionLink> ·{' '}
          <SectionLink id="how-i-help">On-Page SEO</SectionLink> · <SectionLink id="skills">Content Optimization</SectionLink> ·{' '}
          <SectionLink id="skills">Local SEO</SectionLink> · <SectionLink id="faq">SEO FAQ</SectionLink> ·{' '}
          <Link to="/blog">SEO Blog</Link>
        </p>
      </div>
    </footer>
  )
}
