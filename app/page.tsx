import { profile } from '@/content/profile'
import { ProjectStack } from '@/components/project-stack'
import { toneOf } from '@/content/tones'

const projectTitle = (slug: string) => profile.projects.find((project) => project.slug === slug)?.title ?? slug

const STICKERS = [
  { label: 'Go', tone: 'blue', speed: 1.4 },
  { label: 'Postgres', tone: 'yellow', speed: 0.7 },
  { label: 'SQS', tone: 'green', speed: 1.8 },
  { label: 'Node.js', tone: 'lilac', speed: 1.1 },
  { label: 'APIs', tone: 'peach', speed: 0.5 },
  { label: 'Next.js', tone: 'pink', speed: 1.6 },
]

const TICKER = [...profile.focus, ...profile.stack.flatMap((group) => group.items)]

const Letters = ({ text, offset }: { text: string; offset: number }) => (
  <>
    {text.split('').map((letter, index) => (
      <span key={index} className="ch" style={{ '--i': offset + index } as React.CSSProperties}>
        {letter}
      </span>
    ))}
  </>
)

export default function Page() {
  return (
    <main id="main" data-page="home">
      <section className="hero" aria-label="Introduction">
        <span className="blob blob--a" aria-hidden="true" />
        <span className="blob blob--b" aria-hidden="true" />
        <span className="blob blob--c" aria-hidden="true" />

        <h1 className="hero__name">
          <span className="sr">{profile.name}</span>
          <span className="hero__word" aria-hidden="true">
            <Letters text="Vince" offset={0} />
          </span>
          <span className="hero__word" aria-hidden="true">
            <Letters text="Nery" offset={5} />
            <span className="hero__ii ch" style={{ '--i': 10 } as React.CSSProperties}>
              II
            </span>
          </span>
        </h1>

        <div className="hero__foot">
          <p className="hero__status chip chip--strong" data-tone="green">
            {profile.openToWork ? 'Open to work' : 'Heads down'}
          </p>
          <p className="hero__tag">{profile.tagline}</p>
          <p className="hero__actions">
            <a className="btn" href="#work">
              See the work
            </a>
            <a className="btn btn--plain" href="#contact">
              Say hello
            </a>
          </p>
        </div>

        <div className="stickers" aria-hidden="true">
          <div className="sticker sticker--face">
            <div className="sticker__drift" data-speed="0.9">
              <img className="sticker__body" src="/avatar.png" alt="" width={320} height={320} draggable={false} />
            </div>
          </div>
          {STICKERS.map((sticker) => (
            <div key={sticker.label} className="sticker" data-tone={sticker.tone}>
              <div className="sticker__drift" data-speed={sticker.speed}>
                <span className="sticker__body">{sticker.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[0, 1].map((copy) => (
              <ul key={copy}>
                {TICKER.map((word) => (
                  <li key={word}>{word}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="slab" data-tone="peach">
        <div className="slab__head">
          <h2 data-reveal>About</h2>
        </div>
        <p className="statement" data-reveal>
          {profile.statement}
        </p>
        <dl className="facts">
          {[{ key: 'focus', items: profile.focus }, ...profile.stack, { key: 'off the clock', items: profile.interests }].map((group, index) => (
            <div key={group.key} className="fact" data-reveal style={{ '--i': index } as React.CSSProperties}>
              <dt>{group.key}</dt>
              <dd>
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="work" className="slab" data-tone="paper">
        <div className="slab__head">
          <h2 data-reveal>Work</h2>
          <p className="chip chip--ink" data-reveal>
            {profile.projects.length} products, all in build
          </p>
        </div>
        <ProjectStack projects={profile.projects} />
      </section>

      <section id="experience" className="slab" data-tone="green">
        <div className="slab__head">
          <h2 data-reveal>Experience</h2>
        </div>
        <ol className="roles">
          {profile.experience.map((role, index) => (
            <li key={role.title} className="role" data-reveal style={{ '--i': index } as React.CSSProperties}>
              <h3 className="role__title">{role.title}</h3>
              <p className="role__at">{role.at ?? 'Earlier roles'}</p>
              <div className="role__work">
                {role.work && <p>{role.work}</p>}
                {role.projects && (
                  <ul className="role__projects">
                    {role.projects.map((slug, position) => (
                      <li key={slug}>
                        <a className="chip chip--link" data-tone={toneOf(slug, position)} href={`/work/${slug}`}>
                          {projectTitle(slug)}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="reading" className="slab" data-tone="lilac">
        <div className="slab__head">
          <h2 data-reveal>Reading</h2>
        </div>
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
