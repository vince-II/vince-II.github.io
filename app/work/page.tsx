import type { Metadata } from 'next'
import { profile } from '@/content/profile'
import { ProjectStack } from '@/components/project-stack'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Kaslu Work, KasluDesk, RollNight and Popback: four products Vince Nery II is building at his studio, Kaslu, and how each one is put together.',
  alternates: { canonical: '/work' },
}

export default function WorkPage() {
  return (
    <main id="main" data-page="work">
      <section className="slab slab--top" data-tone="paper">
        <span className="blob blob--b" aria-hidden="true" />
        <div className="lede">
          <h1 className="lede__title">Work</h1>
          <p className="lede__text" data-reveal="now">
            Four products from Kaslu, my studio. All four are still in build, so each page shows what exists today and how it is put together.
          </p>
        </div>
        <ProjectStack projects={profile.projects} level="h2" />
      </section>
    </main>
  )
}
