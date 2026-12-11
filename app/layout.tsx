import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Archivo, JetBrains_Mono } from 'next/font/google'
import { profile } from '@/content/profile'
import { Motion } from '@/components/motion'
import { Rails } from '@/components/rails'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import './globals.css'

const sans = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--f-mono', display: 'swap' })

const SUMMARY = 'Software engineer with a backend focus: Go, Node.js, Postgres and AWS. Full stack when the product needs it.'

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  alternates: { canonical: '/' },
  title: { default: 'Vince Nery II, software engineer', template: '%s · Vince Nery II' },
  description:
    'Vince Nery II is a backend-focused software engineer: Go, Node.js, Postgres and AWS, with DDD. Founder of Kaslu, where he builds four products end to end.',
  openGraph: {
    type: 'website',
    url: profile.url,
    siteName: 'Vince Nery II',
    title: 'Vince Nery II, software engineer',
    description: SUMMARY,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Vince Nery II, software engineer with a backend focus' }],
  },
  twitter: { card: 'summary_large_image', title: 'Vince Nery II, software engineer', description: SUMMARY, images: ['/og.png'] },
  icons: { icon: '/avatar.png', apple: '/avatar.png' },
}

export const viewport: Viewport = { themeColor: '#f1f2f4', viewportFit: 'cover' }

// Runs before paint: turns motion on unless the visitor asked for less, and backs out if the script never arrives.
const BOOT = `(function(){var h=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;h.classList.add('motion');setTimeout(function(){if(!window.__motion)h.classList.remove('motion')},4000)})()`

const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: profile.url,
  jobTitle: 'Software engineer',
  email: `mailto:${profile.contact.email}`,
  sameAs: [profile.contact.linkedin.url, profile.contact.github.url],
  knowsAbout: profile.stack.flatMap((group) => group.items),
}

// Next.js requires a default export for layouts and pages.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteNav />
        <Rails />
        {children}
        <SiteFooter />
        <Motion />
      </body>
    </html>
  )
}
