import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface Props {
  href: string
  children: ReactNode
}

export default function ArrowLink({ href, children }: Props) {
  const className = 'arrow-link'
  if (href.startsWith('/')) return <Link to={href} className={className}>{children}</Link>
  const external = href.startsWith('http')
  return (
    <a href={href} className={className} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
    </a>
  )
}
