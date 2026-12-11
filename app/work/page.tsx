import type { Metadata } from 'next'
import { profile } from '@/content/profile'
import { Message } from '@/components/message'
import { WorkList } from '@/components/work-list'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Kaslu Work, KasluDesk, RollNight and Popback: four products Vince Nery II is building at his studio, Kaslu, and how each one is put together.',
  alternates: { canonical: '/work' },
}

export default function WorkPage() {
  return (
    <main id="main" data-page="work">
      <section className="sec sec--top">
        <Message from="a" who="you" label="GET /work" />
        <Message from="b" who="vince" label={`200 OK, ${profile.projects.length} products`} />
        <div className="lede">
          <h1 className="lede__title">Work</h1>
          <p className="lede__text" data-reveal="now">
            Four products from Kaslu, my studio. All four are still in build, so each page shows what exists today and how it is put together.
          </p>
        </div>
        <WorkList projects={profile.projects} />
      </section>
    </main>
  )
}
