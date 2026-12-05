import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <section className="section">
      <Seo title="Page not found | Kashif" description="This page could not be found." path="/404" noindex />
      <div className="container narrow text-center">
        <p className="mb-2 text-6xl font-extrabold text-[color:var(--accent)]">404</p>
        <h1 className="section-title">Page not found</h1>
        <p className="section-intro">The page you are looking for does not exist or has been moved.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">
            Go to Home
          </Link>
          <Link to="/blog" className="btn btn-outline">
            Read the Blog
          </Link>
        </div>
      </div>
    </section>
  )
}
