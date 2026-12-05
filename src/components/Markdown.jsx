import { Children, isValidElement } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Link } from 'react-router-dom'
import { slugify } from '../lib/blogConfig'

// Heading ke andar ka sada text nikalta hai (id banane ke liye)
const textOf = (children) =>
  Children.toArray(children)
    .map((c) => (typeof c === 'string' ? c : isValidElement(c) ? textOf(c.props.children) : ''))
    .join('')

const components = {
  h2: ({ children }) => <h2 id={slugify(textOf(children))}>{children}</h2>,
  h3: ({ children }) => <h3 id={slugify(textOf(children))}>{children}</h3>,
  a: ({ href = '', children }) =>
    href.startsWith('/') || href.startsWith('#') ? (
      href.startsWith('#') ? <a href={href}>{children}</a> : <Link to={href}>{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  img: ({ src, alt }) => <img src={src} alt={alt || ''} loading="lazy" decoding="async" />,
  table: ({ children }) => (
    <div className="table-wrap">
      <table>{children}</table>
    </div>
  ),
}

export default function Markdown({ children }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </ReactMarkdown>
  )
}
