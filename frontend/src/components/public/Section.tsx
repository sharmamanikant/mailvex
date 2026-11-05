import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../../lib/site'

export function Section({
  eyebrow,
  title,
  lead,
  center,
  tight,
  children,
}: {
  eyebrow?: string
  title?: ReactNode
  lead?: ReactNode
  center?: boolean
  tight?: boolean
  children?: ReactNode
}) {
  return (
    <section className={`site-section${tight ? ' site-section-tight' : ''}${center ? ' site-center' : ''}`}>
      <div className="site-container">
        {eyebrow && <span className="site-eyebrow">{eyebrow}</span>}
        {title && <h2 className="site-heading">{title}</h2>}
        {lead && <p className="site-lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}

export function CtaBand({
  title,
  lead,
  authed,
}: {
  title: string
  lead: string
  authed: boolean
}) {
  return (
    <section className="site-section">
      <div className="site-container">
        <div className="site-cta">
          <h2 className="site-heading">{title}</h2>
          <p className="site-lead">{lead}</p>
          <div className="site-cta-actions">
            {authed ? (
              <Link to="/dashboard" className="site-btn site-btn-primary site-btn-large">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to={site.signUpPath} className="site-btn site-btn-primary site-btn-large">
                  Get Started
                </Link>
                <Link to="/contact" className="site-btn site-btn-ghost site-btn-large">
                  Contact us
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
