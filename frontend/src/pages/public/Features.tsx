import { CtaBand, Section } from '../../components/public/Section'
import { features } from '../../lib/site'

export default function Features({ authed = false }: { authed?: boolean }) {
  return (
    <>
      <Section
        center
        eyebrow="Features"
        title="Capabilities built for email outreach"
        lead="Each capability below reflects functionality available in the platform. Where a capability depends on your provider or configuration, it is noted."
      >
        <div className="site-grid site-grid-2" style={{ marginTop: '2.5rem', textAlign: 'left' }}>
          {features.map((feature) => (
            <div className="site-card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
              <ul className="site-points">
                {feature.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        authed={authed}
        title="See the platform in your workspace"
        lead="Create an account to explore senders, contacts, campaigns, and reporting."
      />
    </>
  )
}
