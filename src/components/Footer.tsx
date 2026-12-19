import { BrandIcon, socials } from './socials'
import { Wordmark } from './Wordmark'
import { CookieSettingsButton } from './CookieSettingsButton'
import { serviceGroups } from '../data/serviceGroups'
import { businessContact } from '../data/site'

/* The compact footer used by the paid landing page: no service tree and no
   links to unrelated offers, only what a visitor needs to trust the page. */
function CompactFooter() {
  const link = 'text-muted transition-colors hover:text-ink'
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1400px] px-5 py-12 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Wordmark className="text-[22px] text-ink" />
            <p className="mt-4 max-w-xs text-sm text-muted">
              AI engineering studio. Custom AI agents and automation systems, built to production
              standard.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-12 gap-y-3 text-sm">
            <a href="/" className={link}>
              wwwdot.dev
            </a>
            <a href="/privacy" className={link}>
              Privacy
            </a>
            <CookieSettingsButton />
            <a href={`mailto:${businessContact.email}`} className={link}>
              {businessContact.email}
            </a>
          </nav>
        </div>
        <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-6 font-mono text-xs text-muted">
          <span>© 2026 wwwdot.dev</span>
          <span aria-hidden="true" className="text-line">•</span>
          <span>WE WRITE WORKFLOWS™</span>
        </p>
      </div>
    </footer>
  )
}

export function Footer({ variant = 'full' }: { variant?: 'full' | 'compact' }) {
  if (variant === 'compact') return <CompactFooter />
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Wordmark className="text-[22px] text-ink" />
            <p className="mt-4 max-w-xs text-sm text-muted">
              AI-first software engineering company. AI agents and automation, AI SaaS, CRM and
              ERP, and mobile applications.
            </p>
          </div>

          {/* Sitewide link surface into the service tree. Previously the footer
              carried only on-page anchors, so no crawlable route was reachable
              from anywhere except the services section. */}
          <nav className="flex flex-wrap gap-12 text-sm">
            {serviceGroups.map((g) => (
              <div key={g.id} className="grid content-start gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                  {g.title}
                </span>
                {g.items.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    className="text-muted transition-colors hover:text-ink"
                  >
                    {s.title}
                  </a>
                ))}
              </div>
            ))}
            <div className="grid gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                Studio
              </span>
              <a href="/work" className="text-muted transition-colors hover:text-ink">
                Work
              </a>
              <a href="/services" className="text-muted transition-colors hover:text-ink">
                All services
              </a>
              <a href="/#about" className="text-muted transition-colors hover:text-ink">
                About
              </a>
              <a href="/#contact" className="text-muted transition-colors hover:text-ink">
                Contact
              </a>
              <a href="/privacy" className="text-muted transition-colors hover:text-ink">
                Privacy
              </a>
              <CookieSettingsButton />
            </div>
          </nav>

          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.slug}
                href={s.href}
                aria-label={s.label}
                className="grid size-9 place-items-center rounded-full border border-line transition-colors hover:border-accent/50"
              >
                <BrandIcon slug={s.slug} size={14} />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-6 font-mono text-xs text-muted">
          <span>© 2026 wwwdot.dev</span>
          <span aria-hidden="true" className="text-muted">•</span>
          <span>WE WRITE WORKFLOWS™</span>
        </p>
      </div>
    </footer>
  )
}
