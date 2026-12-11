import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { profile } from '@/content/profile'
import { Message } from '@/components/message'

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

  return (
    <main id="main" data-page="case">
      <article>
        <header className="sec sec--top case">
          <p className="crumb">
            <a className="send" href="/work">
              Work
            </a>
            <span aria-hidden="true"> / </span>
            {project.title}
          </p>
          <h1 className="case__title" style={{ viewTransitionName: `title-${project.slug}` }}>
            {project.title}
          </h1>
          <div className="case__intro">
            <p className="statement" data-reveal="now">
              {project.summary[0]}
            </p>
            <dl className="headers" data-reveal="now">
              <div>
                <dt>status</dt>
                <dd>{project.status === 'live' ? 'Live' : 'In build'}</dd>
              </div>
              <div>
                <dt>role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>stack</dt>
                <dd>{project.stack.join(', ')}</dd>
              </div>
              <div>
                <dt>site</dt>
                <dd>
                  {project.url ? (
                    <a className="inline send" href={project.url} rel="noopener">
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

        <section className="sec shots" aria-label="Screens">
          {wide.map((shot) => (
            <figure key={shot.src} className="shot shot--wide" data-reveal>
              <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
              <figcaption>{shot.alt}</figcaption>
            </figure>
          ))}
          {tall.length > 0 && (
            <div className="shots__tall">
              {tall.map((shot, index) => (
                <figure key={shot.src} className="shot shot--tall" data-kind={shot.kind} data-reveal style={{ '--i': index } as React.CSSProperties}>
                  <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
                  <figcaption>{shot.alt}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>

        <section className="sec sec--built">
          <h2 className="built__title">How it&rsquo;s built</h2>
          <p className="built__note" data-reveal>
            {project.summary[1]}
          </p>
          <ol className="exchanges">
            {project.exchanges.map((exchange) => (
              <li key={exchange.label} className="exchange" data-from={exchange.from === 0 ? 'a' : 'b'}>
                <Message from={exchange.from === 0 ? 'a' : 'b'} who={project.lanes[exchange.from]} label={exchange.label} />
                <p className="exchange__text" data-reveal>
                  {exchange.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {next && next.slug !== project.slug && (
          <nav className="sec next" aria-label="Next project">
            <a className="next__link" href={`/work/${next.slug}`}>
              <span className="next__label">Next</span>
              <span className="next__title" style={{ viewTransitionName: `title-${next.slug}` }}>
                {next.title}
              </span>
            </a>
          </nav>
        )}
      </article>
    </main>
  )
}
