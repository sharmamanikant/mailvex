import { Link } from 'react-router-dom'
import { CtaBand, Section } from '../../components/public/Section'

const principles = [
  {
    title: 'Permission',
    body: 'Contact people you are allowed to contact. Be able to explain the basis on which you hold and use each recipient\u2019s details.',
  },
  {
    title: 'Identification',
    body: 'Identify yourself honestly. Use accurate sender names and subject lines that match the content of your message.',
  },
  {
    title: 'Honest content',
    body: 'Describe your offers and messages truthfully. Avoid misleading claims and deceptive formatting.',
  },
  {
    title: 'Opt-out',
    body: 'Honor unsubscribe and opt-out requests promptly, and keep them honored across future campaigns.',
  },
  {
    title: 'Relevance and volume',
    body: 'Send content recipients reasonably expect, at a frequency they can tolerate. High volume to unengaged lists harms reputation.',
  },
  {
    title: 'Record keeping',
    body: 'Keep records of how recipients were collected and how consent or permission was obtained.',
  },
]

export default function EmailCompliance({ authed = false }: { authed?: boolean }) {
  return (
    <>
      <Section
        center
        eyebrow="Compliance"
        title="Sending email responsibly"
        lead="Email outreach is subject to laws that vary by region, including consent, identification, and opt-out requirements. This page summarizes common principles; it is not legal advice."
      >
        <div className="site-grid site-grid-3" style={{ marginTop: '2.5rem', textAlign: 'left' }}>
          {principles.map((principle) => (
            <div className="site-card" key={principle.title}>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Regulatory landscape"
        title="Requirements differ by jurisdiction"
        lead="The rules that apply to you depend on where you and your recipients are located. Common frameworks include:"
      >
        <div className="site-prose" style={{ margin: '0' }}>
          <ul>
            <li>
              <strong>United States (CAN-SPAM):</strong> accurate headers and subject lines, a
              clear opt-out, and prompt honoring of opt-outs.
            </li>
            <li>
              <strong>EU / UK (GDPR, PECR):</strong> a lawful basis for processing, and rules
              governing electronic marketing.
            </li>
            <li>
              <strong>Canada (CASL):</strong> consent, identification, and unsubscribe mechanisms.
            </li>
          </ul>
          <p>
            This summary is high-level and may not reflect your specific situation. Confirm your
            obligations with qualified counsel. See also the{' '}
            <Link to="/acceptable-use">Acceptable Use Policy</Link> and the{' '}
            <Link to="/privacy">Privacy Policy</Link>.
          </p>
        </div>
      </Section>

      <Section
        eyebrow="How the platform helps"
        title="Tools that support compliant sending"
        lead="The platform provides features that help you send responsibly. They support \u2014 but do not replace \u2014 your own compliance obligations."
      >
        <div className="site-grid site-grid-2" style={{ marginTop: '2rem' }}>
          <div className="site-card">
            <h3>Suppression and opt-outs</h3>
            <p>Manage suppressions and honor opt-outs so recipients who leave are not re-contacted.</p>
          </div>
          <div className="site-card">
            <h3>Review before sending</h3>
            <p>A review step lets you check recipients and content before a campaign is sent.</p>
          </div>
        </div>
      </Section>

      <CtaBand
        authed={authed}
        title="Questions about compliance?"
        lead="Reach out to discuss how your organization approaches responsible outreach."
      />
    </>
  )
}
