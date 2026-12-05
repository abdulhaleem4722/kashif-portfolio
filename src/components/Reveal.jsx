import { useInView } from './useInView'

// Scroll karne par neeche se (ya side se) fade hokar aata hai
export default function Reveal({ as: Tag = 'div', dir = '', delay = 0, className = '', children, ...rest }) {
  const [ref, seen] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal-on ${dir} ${seen ? 'is-visible' : ''} ${className}`}
      style={{ '--rd': `${delay}s` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
