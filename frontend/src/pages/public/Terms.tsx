import { Link } from 'react-router-dom'
import LegalPage from '../../components/public/LegalPage'
import { legalPlaceholders } from '../../lib/site'

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      summary="The terms governing use of the platform. This document is a placeholder pending legal review."
    >
      <h2>1. Agreement</h2>
      <p>
        These Terms &amp; Conditions govern your access to and use of the platform operated by{' '}
        <span className="site-placeholder">{legalPlaceholders.entity}</span> (the
        &ldquo;Service&rdquo;). By creating an account or using the Service, you agree to these
        terms. If you use the Service on behalf of an organization, you represent that you are
        authorized to bind that organization.
      </p>

      <h2>2. Accounts and access</h2>
      <p>
        You are responsible for the accuracy of your account information and for all activity
        under your account. Access within a workspace is governed by roles assigned to users.
        Keep your credentials confidential and notify us promptly of any unauthorized use.
      </p>

      <h2>3. Acceptable use</h2>
      <p>
        Your use of the Service must comply with our{' '}
        <Link to="/acceptable-use">Acceptable Use Policy</Link> and all applicable laws,
        including laws governing electronic communications and unsolicited messages. You are
        responsible for the content and recipients of the campaigns you send.
      </p>

      <h2>4. Email providers and authorization</h2>
      <p>
        The Service connects to third-party email providers that you authorize. You are
        responsible for maintaining valid provider accounts and for complying with each
        provider&rsquo;s terms. We are not responsible for provider outages, policy changes, or
        delivery decisions made by providers or recipients.
      </p>

      <h2>5. No deliverability guarantee</h2>
      <p>
        The Service provides monitoring and diagnostics, but does not guarantee that emails will
        be delivered to, or land in the inbox of, any recipient. Inbox placement depends on many
        factors outside our control.
      </p>

      <h2>6. Customer data</h2>
      <p>
        You retain ownership of the recipient data you upload. You grant us the rights necessary
        to process that data to provide the Service. Our handling of personal data is described in
        the <Link to="/privacy">Privacy Policy</Link>.
      </p>

      <h2>7. Fees and payment</h2>
      <p>
        Fees and payment terms, where applicable, are agreed separately. This page does not
        constitute an offer of any specific price or plan.
      </p>

      <h2>8. Suspension and termination</h2>
      <p>
        We may suspend or terminate access for violations of these terms or the Acceptable Use
        Policy, or where required by law. You may stop using the Service at any time and may
        contact us to request account cancellation.
      </p>

      <h2>9. Disclaimers</h2>
      <p>
        The Service is provided &ldquo;as is&rdquo; without warranties of any kind, express or
        implied, to the extent permitted by law. We do not warrant that the Service will be
        uninterrupted or error-free.
      </p>

      <h2>10. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law,{' '}
        <span className="site-placeholder">{legalPlaceholders.entity}</span> is not liable for
        indirect, incidental, special, or consequential damages arising from use of the Service.
      </p>

      <h2>11. Governing law</h2>
      <p>
        These terms are governed by the laws of{' '}
        <span className="site-placeholder">{legalPlaceholders.jurisdiction}</span>, without regard
        to conflict-of-law rules.
      </p>

      <h2>12. Changes</h2>
      <p>
        We may update these terms from time to time. Material changes will be indicated by
        updating the &ldquo;Last updated&rdquo; date above.
      </p>

      <h2>13. Contact</h2>
      <p>
        Questions about these terms: <span className="site-placeholder">{legalPlaceholders.legalEmail}</span>.
      </p>
    </LegalPage>
  )
}
