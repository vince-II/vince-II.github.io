import type { Project } from '@/content/profile'
import { toneOf } from '@/content/tones'

type ProjectStackProps = {
  projects: Project[]
  /** Heading level for each project title, so the page outline stays in order. */
  level?: 'h2' | 'h3'
}

/** The work index: one coloured card per project. On scroll each card lands on top of the last. */
export const ProjectStack = ({ projects, level: Title = 'h3' }: ProjectStackProps) => (
  <ol className="stack">
    {projects.map((project, index) => {
      const cover = project.shots[0]
      const sender = project.exchanges.find((exchange) => exchange.label === project.call)?.from ?? 0
      return (
        <li key={project.slug} id={project.slug} className="stack__item" style={{ '--i': index } as React.CSSProperties}>
          <article className="card" data-tone={toneOf(project.slug, index)}>
            <div className="card__text">
              <p className="card__meta">
                <span className="card__route">
                  <span className="chip chip--ink">{project.lanes[sender]}</span>
                  <span aria-hidden="true">→</span>
                  <span className="sr">to</span>
                  <span className="chip">{project.lanes[sender === 0 ? 1 : 0]}</span>
                </span>
                <span className="chip chip--strong">{project.call}</span>
                <span className="chip">{project.status === 'live' ? 'Live' : 'In build'}</span>
              </p>
              <Title className="card__title">
                <a href={`/work/${project.slug}`} style={{ viewTransitionName: `title-${project.slug}` }}>
                  {project.title}
                </a>
              </Title>
              <p className="card__line">{project.line}</p>
              <ul className="card__stack" aria-label="Stack">
                {project.stack.slice(0, 4).map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
              <span className="btn card__go" aria-hidden="true">
                Read the build
              </span>
            </div>
            {cover && (
              <div className="card__shot" data-kind={cover.kind}>
                <img src={cover.src} alt="" width={cover.width} height={cover.height} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
              </div>
            )}
          </article>
        </li>
      )
    })}
  </ol>
)
