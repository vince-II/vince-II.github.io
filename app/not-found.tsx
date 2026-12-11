import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Not found', description: 'Nothing answers at this address on vince-ii.github.io.' }

export default function NotFound() {
  return (
    <main id="main" data-page="lost">
      <section className="slab slab--top lost" data-tone="yellow">
        <p className="chip chip--ink">Not found</p>
        <h1 className="lost__title" aria-label="404">
          <span aria-hidden="true">4</span>
          <span className="lost__zero" aria-hidden="true" />
          <span aria-hidden="true">4</span>
        </h1>
        <p className="statement">Nothing answers at this address. Everything else is still where you left it.</p>
        <p>
          <a className="btn" data-tone="pink" href="/">
            Back to the start
          </a>
        </p>
      </section>
    </main>
  )
}
