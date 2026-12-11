'use client'

import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/work', label: 'Work', match: (path: string) => path.startsWith('/work') },
  { href: '/#about', label: 'About', match: () => false },
  { href: '/#contact', label: 'Contact', match: () => false },
]

export const SiteNav = () => {
  const path = usePathname()
  return (
    <header className="frame">
      <a className="frame__name send" href="/" aria-current={path === '/' ? 'page' : undefined}>
        Vince Nery II
      </a>
      <nav aria-label="Main">
        <ul className="frame__nav">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a className="send" href={link.href} aria-current={link.match(path) ? 'page' : undefined}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
