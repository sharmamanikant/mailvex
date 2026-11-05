import { CtaBand, Section } from '../../components/public/Section'

const measures = [
  {
    title: 'Authentication',
    body: 'Account access uses password-based authentication with short-lived access tokens and rotating refresh tokens.',
  },
  {
    title: 'Role-based access control',
    body: 'Permissions are assigned through roles, so users see and act only on what their role allows.',
  },
  {
    title: 'Tenant isolation',
    body: 'Data is scoped to a workspace (tenant) and access is enforced by authorization checks on each request.',
  },
  {
    title: 'Credential protection',
    body: 'Provider credentials and tokens are stored encrypted and never exposed to the browser.',
  },
  {
    title: 'Rate limiting',
    body: 'API endpoints are rate limited to reduce abuse and protect availability.',
  },
  {
    title: 'Transport security',
    body: 'Production traffic is served over HTTPS through the platform\u2019s reverse proxy.',
  },
  {
    title: 'Audit logging',
    body: 'Security-relevant actions are recorded for accountability and review.',
  },
  {
    title: 'Responsible disclosure',
    body: 'Security reports are reviewed by the platform operator. Contact us if you believe you have found a vulnerability.',
  },
]

export default function Security({ authed = false }: { authed?: boolean }) {
  return (
    <>
      <Section
        center
        eyebrow="Security"
        title="Security built into the platform"
        lead="These measures describe how the platform protects accounts and data today. Specific controls depend on your configuration and deployment."
      >
        <div className="site-grid site-grid-2" style={{ marginTop: '2.5rem', textAlign: 'left' }}>
          {measures.map((measure) => (
            <div className="site-card" key={measure.title}>
              <h3>{measure.title}</h3>
              <p>{measure.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Compliance & certifications"
        title="No certifications are claimed"
        lead="The platform does not represent that it holds any specific certification or attestation. Any compliance requirements should be discussed directly with us so they can be addressed for your organization."
      >
        <div className="site-grid site-grid-3" style={{ marginTop: '2rem' }}>
          <div className="site-card">
            <h3>Data handling</h3>
            <p>Recipient data you upload is controlled by your organization and processed to deliver campaigns.</p>
          </div>
          <div className="site-card">
            <h3>Access limits</h3>
            <p>Access is granted through roles and scoped to a workspace.</p>
          </div>
          <div className="site-card">
            <h3>Questions</h3>
            <p>For security or compliance questions, use the Contact page.</p>
          </div>
        </div>
      </Section>

      <CtaBand
        authed={authed}
        title="Have a security question?"
        lead="Reach out and we will help you evaluate the platform for your requirements."
      />
    </>
  )
}
