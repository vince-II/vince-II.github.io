import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { profile } from '@/content/profile'
import { toneOf } from '@/content/tones'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = () => profile.projects.map((project) => ({ slug: project.slug }))

const find = (slug: string) => profile.projects.find((project) => project.slug === slug)

export const generateMetadata = async ({ params }: Params): Promise<Metadata> => {
  const project = find((await params).slug)
  if (!project) return {}
  return {
    title: project.title,
    description: `${project.line} ${project.exchanges[0]?.text ?? ''}`.slice(0, 158),
    alternates: { canonical: `/work/${project.slug}` },
  }
}

export default async function CasePage({ params }: Params) {
  const project = find((await params).slug)
  if (!project) notFound()

  const position = profile.projects.indexOf(project)
  const next = profile.projects[(position + 1) % profile.projects.length]
  const wide = project.shots.filter((shot) => shot.kind === 'desktop')
  const tall = project.shots.filter((shot) => shot.kind !== 'desktop')

  const tone = toneOf(project.slug, position)

  return (
    <main id="main" data-page="case">
      <article>
        <header className="slab slab--top case" data-tone={tone}>
          <span className="blob blob--case" aria-hidden="true" />
          <p className="crumb">
            <a className="chip chip--link" href="/work">
              ← Work
            </a>
            <span className="chip">{project.status === 'live' ? 'Live' : 'In build'}</span>
          </p>
          <h1 className="case__title" style={{ viewTransitionName: `title-${project.slug}` }}>
            {project.title}
          </h1>
          <div className="case__intro">
            <p className="statement" data-reveal="now">
              {project.summary[0]}
            </p>
            <dl className="case__facts" data-reveal="now">
              <div>
                <dt>role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>stack</dt>
                <dd className="chips">
                  {project.stack.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>site</dt>
                <dd>
                  {project.url ? (
                    <a className="link" href={project.url} rel="noopener">
                      {project.url.replace(/^https?:\/\//, '')}
                    </a>
                  ) : (
                    'Not public yet'
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </header>

        <section className="slab shots" data-tone="paper" aria-label="Screens">
          {wide.map((shot) => (
            <figure key={shot.src} className="shot shot--wide" data-reveal>
              <div className="shot__frame" data-settle>
                <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
              </div>
              <figcaption>{shot.alt}</figcaption>
            </figure>
          ))}
          {tall.length > 0 && (
            <div className="shots__tall">
              {tall.map((shot, index) => (
                <figure key={shot.src} className="shot shot--tall" data-kind={shot.kind} data-reveal style={{ '--i': index } as React.CSSProperties}>
                  <div className="shot__frame" data-settle>
                    <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
                  </div>
                  <figcaption>{shot.alt}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>

        <section className="slab built" data-tone={tone}>
          <div className="slab__head">
            <h2 data-reveal>How it&rsquo;s built</h2>
          </div>
          <p className="built__note" data-reveal>
            {project.summary[1]}
          </p>
          <ol className="steps">
            {project.exchanges.map((exchange, index) => (
              <li key={exchange.label} className="step" data-reveal style={{ '--i': index % 2 } as React.CSSProperties}>
                <p className="step__route">
                  <span className={exchange.from === 0 ? 'chip chip--strong' : 'chip chip--ink'}>{project.lanes[exchange.from]}</span>
                  <span aria-hidden="true">→</span>
                  <span className="sr">to</span>
                  <span className="chip">{project.lanes[exchange.from === 0 ? 1 : 0]}</span>
                </p>
                <h3 className="step__label">{exchange.label}</h3>
                <p className="step__text">{exchange.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {next && next.slug !== project.slug && (
          <nav className="slab next" data-tone={toneOf(next.slug, position + 1)} aria-label="Next project">
            <a className="next__link" href={`/work/${next.slug}`}>
              <span className="chip chip--ink">Next</span>
              <span className="next__title" style={{ viewTransitionName: `title-${next.slug}` }}>
                {next.title}
              </span>
              <span className="next__arrow" aria-hidden="true">
                →
              </span>
            </a>
          </nav>
        )}
      </article>
    </main>
  )
}
