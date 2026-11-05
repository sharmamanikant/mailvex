import type { ReactNode } from 'react'
import { Section } from './Section'
import { legalPlaceholders } from '../../lib/site'

export default function LegalPage({
  title,
  summary,
  children,
}: {
  title: string
  summary: string
  children: ReactNode
}) {
  return (
    <Section eyebrow="Legal" title={title} lead={summary}>
      <p className="site-legal-meta">Last updated: {legalPlaceholders.lastUpdated}</p>
      <div className="site-prose" style={{ marginTop: '1.5rem' }}>
        <div className="site-review-banner" role="note">
          <strong>Placeholder document.</strong> This page contains intentionally marked
          placeholders such as{' '}
          <span className="site-placeholder">{legalPlaceholders.entity}</span>,{' '}
          <span className="site-placeholder">{legalPlaceholders.jurisdiction}</span>, and{' '}
          <span className="site-placeholder">{legalPlaceholders.supportEmail}</span>. It must be
          reviewed and completed by qualified legal counsel before it is relied upon. It is not
          legal advice.
        </div>
        {children}
      </div>
    </Section>
  )
}
