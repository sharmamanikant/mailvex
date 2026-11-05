import { CtaBand, Section } from '../../components/public/Section'
import { integrations, steps } from '../../lib/site'

export default function HowItWorks({ authed = false }: { authed?: boolean }) {
  return (
    <>
      <Section
        center
        eyebrow="How it works"
        title="A reviewable flow for every campaign"
        lead="Set up once, then repeat a clear process for each campaign — with a review step before anything is sent."
      >
        <div className="site-steps" style={{ marginTop: '2.5rem', textAlign: 'left' }}>
          {steps.map((step, index) => (
            <div className="site-step" key={step.title}>
              <span className="site-step-num">{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Supported providers"
        title="Bring your own sending infrastructure"
        lead="The platform connects to providers you authorize. Availability of specific features depends on the provider."
      >
        <div className="site-grid site-grid-3" style={{ marginTop: '2rem' }}>
          {integrations.map((integration) => (
            <div className="site-card" key={integration.name}>
              <h3>{integration.name}</h3>
              <p>{integration.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        authed={authed}
        title="Start your first campaign"
        lead="Connect a provider, import contacts, and build a campaign in a single workspace."
      />
    </>
  )
}
