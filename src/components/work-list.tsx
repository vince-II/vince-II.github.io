import type { Project } from '@/content/profile'

type WorkListProps = { projects: Project[] }

/** The work index: one row per project, each a link that runs lifeline to lifeline. */
export const WorkList = ({ projects }: WorkListProps) => (
  <ul className="rows">
    {projects.map((project, index) => {
      const cover = project.shots[0]
      return (
        <li key={project.slug} id={project.slug} data-reveal style={{ '--i': index } as React.CSSProperties}>
          <a className="row" href={`/work/${project.slug}`}>
            <span className="row__call">{project.call}</span>
            <span className="row__status">{project.status === 'live' ? 'Live' : 'In build'}</span>
            <span className="row__title" style={{ viewTransitionName: `title-${project.slug}` }}>
              {project.title}
            </span>
            <span className="row__line">{project.line}</span>
            {cover && (
              <span className="row__thumb">
                <img src={cover.src} alt="" width={cover.width} height={cover.height} loading="lazy" decoding="async" />
              </span>
            )}
          </a>
        </li>
      )
    })}
  </ul>
)
