import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Mail, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { primaryNav, site } from '../../lib/site'
import PublicFooter from './PublicFooter'

const PAGE_TITLES: Record<string, string> = {
  '/': `${site.name} \u2014 Email outreach platform`,
  '/features': `Features \u2014 ${site.name}`,
  '/how-it-works': `How it works \u2014 ${site.name}`,
  '/pricing': `Pricing \u2014 ${site.name}`,
  '/security': `Security \u2014 ${site.name}`,
  '/email-compliance': `Email compliance \u2014 ${site.name}`,
  '/contact': `Contact \u2014 ${site.name}`,
  '/terms': `Terms & Conditions \u2014 ${site.name}`,
  '/privacy': `Privacy Policy \u2014 ${site.name}`,
  '/acceptable-use': `Acceptable Use Policy \u2014 ${site.name}`,
  '/cookie-policy': `Cookie Policy \u2014 ${site.name}`,
}

export default function PublicLayout({
  authed = false,
  children,
}: {
  authed?: boolean
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const close = () => setOpen(false)

  useEffect(() => {
    const previous = document.title
    document.title = PAGE_TITLES[location.pathname] ?? `${site.name}`
    return () => {
      document.title = previous
    }
  }, [location.pathname])

  return (
    <div className="site">
      <header className={`site-header${open ? ' is-open' : ''}`}>
        <div className="site-header-inner">
          <Link to="/" className="site-brand" onClick={close}>
            <span className="site-brand-mark" aria-hidden="true">
              <Mail size={16} />
            </span>
            {site.name}
          </Link>

          <nav className="site-nav" aria-label="Primary">
            {primaryNav.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={close}
                className={({ isActive }) => (isActive ? 'is-active' : undefined)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header-actions">
            {authed ? (
              <Link to="/dashboard" className="site-btn site-btn-primary">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to={site.signInPath} className="site-btn site-btn-ghost">
                  Sign in
                </Link>
                <Link to={site.signUpPath} className="site-btn site-btn-primary">
                  Get Started
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="site-mobile-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main className="site-main">{children}</main>

      <PublicFooter />
    </div>
  )
}
