import { useState } from 'react'
import type { FormEvent } from 'react'
import { Mail } from 'lucide-react'
import { contactApi } from '../../api/client'
import { Section } from '../../components/public/Section'
import { legalPlaceholders } from '../../lib/site'

type Status = { kind: 'idle' | 'ok' | 'error'; message?: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [organization, setOrganization] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [submitting, setSubmitting] = useState(false)

  function validate(): boolean {
    const next: Record<string, string> = {}
    if (name.trim().length < 2) next.name = 'Please enter your name.'
    if (!EMAIL_RE.test(email.trim())) next.email = 'Please enter a valid email address.'
    if (message.trim().length < 10) next.message = 'Please enter at least 10 characters.'
    if (message.length > 5000) next.message = 'Please keep your message under 5000 characters.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting || !validate()) return
    setSubmitting(true)
    setStatus({ kind: 'idle' })
    try {
      const result = await contactApi.submit({
        name: name.trim(),
        email: email.trim(),
        organization: organization.trim() || undefined,
        subject: subject.trim() || undefined,
        message: message.trim(),
        website,
      })
      setStatus({ kind: 'ok', message: result.message })
      setName('')
      setEmail('')
      setOrganization('')
      setSubject('')
      setMessage('')
    } catch (error) {
      setStatus({
        kind: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'We could not send your message right now. Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Section
        center
        eyebrow="Contact"
        title="Get in touch"
        lead="Tell us about your needs and we will get back to you. Do not include sensitive information in your message."
      >
        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'left' }}>
          <div className="site-card" style={{ marginBottom: '1.5rem' }}>
            <span className="site-card-icon" aria-hidden="true">
              <Mail size={20} />
            </span>
            <h3>Email</h3>
            <p>
              Support enquiries: <span className="site-placeholder">{legalPlaceholders.supportEmail}</span>
              <br />
              Privacy enquiries: <span className="site-placeholder">{legalPlaceholders.privacyEmail}</span>
            </p>
          </div>

          <form className="site-form" onSubmit={onSubmit} noValidate>
            {status.kind === 'ok' && (
              <div className="site-form-status is-ok" role="status">
                {status.message}
              </div>
            )}
            {status.kind === 'error' && (
              <div className="site-form-status is-error" role="alert">
                {status.message}
              </div>
            )}

            <div className="site-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={200}
                autoComplete="name"
                required
              />
              {errors.name && <span className="site-field-error">{errors.name}</span>}
            </div>

            <div className="site-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                maxLength={320}
                autoComplete="email"
                required
              />
              {errors.email && <span className="site-field-error">{errors.email}</span>}
            </div>

            <div className="site-field">
              <label htmlFor="contact-organization">Organization (optional)</label>
              <input
                id="contact-organization"
                name="organization"
                value={organization}
                onChange={(event) => setOrganization(event.target.value)}
                maxLength={200}
                autoComplete="organization"
              />
            </div>

            <div className="site-field">
              <label htmlFor="contact-subject">Subject (optional)</label>
              <input
                id="contact-subject"
                name="subject"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                maxLength={200}
              />
            </div>

            <div className="site-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                maxLength={5000}
                required
              />
              {errors.message && <span className="site-field-error">{errors.message}</span>}
            </div>

            <div className="site-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </div>

            <div>
              <button type="submit" className="site-btn site-btn-primary" disabled={submitting}>
                {submitting ? 'Sending\u2026' : 'Send message'}
              </button>
            </div>
          </form>
        </div>
      </Section>
    </>
  )
}
