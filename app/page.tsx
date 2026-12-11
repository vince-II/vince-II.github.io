import { profile } from '@/content/profile'
import { Message } from '@/components/message'
import { WorkList } from '@/components/work-list'

const projectTitle = (slug: string) => profile.projects.find((project) => project.slug === slug)?.title ?? slug

export default function Page() {
  return (
    <main id="main" data-page="home">
      <section className="hero" aria-label="Introduction">
        <div className="hero__stage">
          <div className="hero__top">
            <p className="hero__status">{profile.openToWork ? 'Open to work' : 'Heads down'}</p>
            <div className="hero__intro">
              <p className="hero__tag">{profile.tagline}</p>
              <p className="hero__hint">Scroll to open the line.</p>
            </div>
          </div>
          <h1 className="hero__name">
            <span className="hero__line" style={{ '--i': 0 } as React.CSSProperties}>
              <span className="hero__move">
                <span className="hero__rise">Vince</span>
              </span>
            </span>
            <span className="hero__line" style={{ '--i': 1 } as React.CSSProperties}>
              <span className="hero__move">
                <span className="hero__rise">
                  Nery{' '}
                  <span className="ii">
                    <span className="sr">II</span>
                    <span className="ii__bar" aria-hidden="true" />
                    <span className="ii__bar" aria-hidden="true" />
                  </span>
                </span>
              </span>
            </span>
          </h1>
        </div>
      </section>

      <section id="about" className="sec sec--about">
        <h2 className="sr">About</h2>
        <Message from="a" who="you" label="GET /who" />
        <Message from="b" who="vince" label="200 OK" />
        <div className="about">
          <p className="statement" data-reveal>
            {profile.statement}
          </p>
          <img className="about__face" src="/avatar.png" alt={`Illustrated portrait of ${profile.name}`} width={320} height={320} loading="lazy" decoding="async" data-reveal />
          <dl className="headers" data-reveal>
            <div>
              <dt>focus</dt>
              <dd>{profile.focus.join(', ')}</dd>
            </div>
            {profile.stack.map((group) => (
              <div key={group.key}>
                <dt>{group.key}</dt>
                <dd>{group.items.join(', ')}</dd>
              </div>
            ))}
            <div>
              <dt>off the clock</dt>
              <dd>{profile.interests.join(', ')}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="work" className="sec sec--work">
        <h2 className="sr">Selected work</h2>
        <Message from="a" who="you" label="GET /work" />
        <Message from="b" who="vince" label={`200 OK, ${profile.projects.length} products`} />
        <WorkList projects={profile.projects} />
      </section>

      <section id="experience" className="sec sec--experience">
        <h2 className="sr">Experience</h2>
        <Message from="a" who="you" label="GET /experience" />
        <Message from="b" who="vince" label="200 OK" />
        <ol className="roles">
          {profile.experience.map((role, index) => (
            <li key={role.title} className="role" data-reveal style={{ '--i': index } as React.CSSProperties}>
              <h3 className="role__title">{role.title}</h3>
              <p className="role__at">{role.at ?? 'Earlier roles'}</p>
              <p className="role__work">
                {role.work}
                {role.projects?.map((slug, position) => (
                  <span key={slug}>
                    {position > 0 && ', '}
                    <a className="inline send" href={`/work/${slug}`}>
                      {projectTitle(slug)}
                    </a>
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section id="reading" className="sec sec--reading">
        <h2 className="sr">Reading</h2>
        <Message from="a" who="you" label="GET /reading" />
        <Message from="b" who="vince" label={`200 OK, ${profile.books.length} books`} />
        <ul className="shelf">
          {profile.books.map((book, index) => (
            <li key={book.slug} data-reveal style={{ '--i': index } as React.CSSProperties}>
              <img src={book.cover} alt="" width={240} height={360} loading="lazy" decoding="async" />
              <p className="shelf__title">{book.title}</p>
              <p className="shelf__author">{book.author}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
