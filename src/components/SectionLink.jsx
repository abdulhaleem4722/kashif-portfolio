import { Link, useLocation } from 'react-router-dom'

// Home page ke section ka link: home par normal anchor, baqi pages par Home + section par le jata hai
export default function SectionLink({ id, children, ...rest }) {
  const { pathname } = useLocation()
  if (pathname === '/') {
    return (
      <a href={`#${id}`} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <Link to={{ pathname: '/', hash: `#${id}` }} {...rest}>
      {children}
    </Link>
  )
}
