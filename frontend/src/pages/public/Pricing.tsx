import { Link } from 'react-router-dom'
import { CtaBand, Section } from '../../components/public/Section'
import FaqAccordion from '../../components/public/FaqAccordion'
import { faqs, plans } from '../../lib/site'

const pricingFaqs = faqs.filter((item) =>
  /account|cancel|contact support|pricing|plan/i.test(item.q),
)

export default function Pricing({ authed = false }: { authed?: boolean }) {
  return (
    <>
      <Section
        center
        eyebrow="Pricing"
        title="Sample plans, configured by the platform operator"
        lead="Outreach needs differ by team, sending volume, and provider setup. The tiers below are illustrative examples — not active commercial offers."
      >
        <div className="site-sample-banner" role="note" style={{ textAlign: 'left' }}>
          <strong>Sample pricing.</strong> The plan names, descriptions, and feature lists
          below are placeholders. No prices are shown and no plan is offered for purchase on
          this page. Contact us to discuss requirements and current pricing.
        </div>

        <div className="site-grid site-grid-3" style={{ textAlign: 'left' }}>
          {plans.map((plan) => (
            <div key={plan.name} className={`site-plan${plan.featured ? ' is-featured' : ''}`}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                <h3 className="site-plan-name">{plan.name}</h3>
                <span className="site-badge">Sample</span>
              </div>
              <p className="site-plan-price">
                Custom <small>&mdash; contact us for pricing</small>
              </p>
              <p className="site-plan-blurb">{plan.blurb}</p>
              <ul className="site-points">
                {plan.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Link to="/contact" className="site-btn site-btn-primary">
                Contact us
              </Link>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Considerations"
        title="What affects the right plan"
        lead="Sending volume, the number of senders and workspaces, governance requirements, and support expectations all shape the appropriate setup."
      >
        <div className="site-grid site-grid-3" style={{ marginTop: '2rem' }}>
          <div className="site-card">
            <h3>Volume</h3>
            <p>Campaign frequency and recipient volume determine the sending capacity you need.</p>
          </div>
          <div className="site-card">
            <h3>Senders &amp; workspaces</h3>
            <p>The number of sender mailboxes and workspaces affects access and configuration needs.</p>
          </div>
          <div className="site-card">
            <h3>Governance</h3>
            <p>Role-based access, compliance profiles, and audit logging matter for larger teams.</p>
          </div>
        </div>
      </Section>

      {pricingFaqs.length > 0 && (
        <Section center eyebrow="FAQ" title="Pricing and account questions">
          <FaqAccordion items={pricingFaqs} />
        </Section>
      )}

      <CtaBand
        authed={authed}
        title="Talk to us about your requirements"
        lead="Tell us about your senders, volume, and governance needs so the setup matches your team."
      />
    </>
  )
}
