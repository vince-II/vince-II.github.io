import { profile } from '@/content/profile'
import { CopyButton } from './copy-button'
import { Message } from './message'

export const SiteFooter = () => (
  <footer id="contact" className="finale">
    <Message from="b" who="vince" label="your turn" />
    <h2 className="finale__cta" data-reveal>
      <a className="finale__link send" href={`mailto:${profile.contact.email}`}>
        Write to me
      </a>
    </h2>
    <div className="finale__row" data-reveal>
      <p className="finale__email">
        <span id="email">{profile.contact.email}</span>
        <CopyButton value={profile.contact.email} fallbackTargetId="email" />
      </p>
      <ul className="finale__links">
        <li>
          <a className="send" href={profile.contact.linkedin.url} rel="noopener">
            {profile.contact.linkedin.label}
          </a>
        </li>
        <li>
          <a className="send" href={profile.contact.github.url} rel="noopener">
            {profile.contact.github.label}
          </a>
        </li>
      </ul>
    </div>
    <p className="colophon">
      <span>Set in Archivo and JetBrains Mono. Built with Next.js, served as static files.</span>
      <span>© 2026 Vince Nery II</span>
    </p>
  </footer>
)
