import type { Metadata } from 'next'
import { Message } from '@/components/message'

export const metadata: Metadata = { title: 'Not found', description: 'Nothing answers at this address on vince-ii.github.io.' }

export default function NotFound() {
  return (
    <main id="main" data-page="lost">
      <section className="sec sec--top lost">
        <Message from="a" who="you" label="GET this page" />
        <Message from="b" who="vince" label="404 not found" />
        <h1 className="lost__title">404</h1>
        <p className="statement">Nothing answers at this address. The line is still open, though.</p>
        <p>
          <a className="btn" href="/">
            <span>Back to the start</span>
          </a>
        </p>
      </section>
    </main>
  )
}
