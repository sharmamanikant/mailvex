import type { ReactNode } from 'react'
import {
  BarChart3,
  CalendarClock,
  Contact as ContactIcon,
  HeartPulse,
  MailCheck,
  PenLine,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { CtaBand, Section } from '../../components/public/Section'
import FaqAccordion from '../../components/public/FaqAccordion'
import { faqs, features, integrations, plans, site, steps } from '../../lib/site'

const featureIcons: ReactNode[] = [
  <Users size={20} key="send" />,
  <ContactIcon size={20} key="contacts" />,
  <PenLine size={20} key="builder" />,
  <CalendarClock size={20} key="schedule" />,
  <MailCheck size={20} key="infra" />,
  <BarChart3 size={20} key="analytics" />,
  <HeartPulse size={20} key="health" />,
  <ShieldCheck size={20} key="security" />,
]

export default function Home({ authed = false }: { authed?: boolean }) {
  return (
    <>
      <section className="site-hero">
        <div className="site-container">
          <span className="site-eyebrow">Email outreach platform</span>
          <h1 className="site-title">{site.tagline}</h1>
          <p className="site-lead">{site.description}</p>
          <div className="site-hero-actions">
            {authed ? (
              <Link to="/dashboard" className="site-btn site-btn-primary site-btn-large">
                Go to Dashboard
              </Link>
            ) : (
              <Link to={site.signUpPath} className="site-btn site-btn-primary site-btn-large">
                Get Started
              </Link>
            )}
            <Link to="/how-it-works" className="site-btn site-btn-ghost site-btn-large">
              See how it works
            </Link>
          </div>
          <p className="site-hero-note">
            Bring your own email provider. No deliverability guarantee is made.
          </p>
        </div>
      </section>

      <Section
        eyebrow="Platform"
        title="Everything your outreach team needs in one workspace"
        lead="Manage senders, organize contacts, build personalized campaigns, schedule sending, and monitor results."
      >
        <div className="site-grid site-grid-4" style={{ marginTop: '2rem' }}>
          {features.map((feature, index) => (
            <div className="site-card" key={feature.title}>
              <span className="site-card-icon" aria-hidden="true">
                {featureIcons[index]}
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="How it works"
        title="From setup to sent campaign"
        lead="A clear, reviewable flow for every campaign."
      >
        <div className="site-grid site-grid-4" style={{ marginTop: '2rem' }}>
          {steps.slice(0, 4).map((step, index) => (
            <div className="site-card" key={step.title}>
              <span className="site-step-num">{index + 1}</span>
              <h3 style={{ marginTop: '0.9rem' }}>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Integrations"
        title="Connect the email providers you already use"
        lead="Authorize a supported provider and pick the mailboxes the workspace may send from."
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

      <Section
        center
        eyebrow="Pricing"
        title="Plans for every stage of outreach"
        lead="Sample tiers are shown below. Final pricing is configured by the platform operator."
      >
        <div className="site-grid site-grid-3" style={{ marginTop: '2rem' }}>
          {plans.map((plan) => (
            <div key={plan.name} className={`site-plan${plan.featured ? ' is-featured' : ''}`}>
              <h3 className="site-plan-name">{plan.name}</h3>
              <p className="site-plan-blurb">{plan.blurb}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '1.75rem' }}>
          <Link to="/pricing" className="site-btn site-btn-ghost">
            See plan details
          </Link>
        </div>
      </Section>

      <Section center eyebrow="FAQ" title="Frequently asked questions">
        <FaqAccordion items={faqs.slice(0, 6)} />
      </Section>

      <CtaBand
        authed={authed}
        title="Ready to centralize your outreach?"
        lead="Create a workspace, connect a provider, and start building campaigns."
      />
    </>
  )
}
