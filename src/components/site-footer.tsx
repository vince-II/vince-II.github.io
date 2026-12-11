import { profile } from '@/content/profile'
import { CopyButton } from './copy-button'

export const SiteFooter = () => (
  <footer id="contact" className="slab finale">
    <span className="finale__shape finale__shape--a" aria-hidden="true" />
    <span className="finale__shape finale__shape--b" aria-hidden="true" />
    <p className="finale__kicker" data-reveal>
      <span className="chip chip--ink">{profile.openToWork ? 'Open to work' : 'Heads down'}</span>
    </p>
    <h2 className="finale__cta" data-reveal>
      <a className="finale__link" href={`mailto:${profile.contact.email}`}>
        Say hello
        <span className="finale__arrow" aria-hidden="true">
          →
        </span>
      </a>
    </h2>
    <div className="finale__row" data-reveal>
      <p className="finale__email">
        <span id="email">{profile.contact.email}</span>
        <CopyButton value={profile.contact.email} fallbackTargetId="email" />
      </p>
      <ul className="finale__links">
        <li>
          <a className="btn btn--plain" href={profile.contact.linkedin.url} rel="noopener">
            {profile.contact.linkedin.label}
          </a>
        </li>
        <li>
          <a className="btn btn--plain" href={profile.contact.github.url} rel="noopener">
            {profile.contact.github.label}
          </a>
        </li>
      </ul>
    </div>
    <p className="colophon">
      <span>Set in Bricolage Grotesque and JetBrains Mono. Built with Next.js, served as static files.</span>
      <span>© 2026 Vince Nery II</span>
    </p>
  </footer>
)
