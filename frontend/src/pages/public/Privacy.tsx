import { Link } from 'react-router-dom'
import LegalPage from '../../components/public/LegalPage'
import { legalPlaceholders } from '../../lib/site'

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      summary="How the platform handles personal data. This document is a placeholder pending legal review."
    >
      <h2>1. Who we are</h2>
      <p>
        The Service is operated by{' '}
        <span className="site-placeholder">{legalPlaceholders.entity}</span>, with its registered
        address at <span className="site-placeholder">{legalPlaceholders.address}</span>. The data
        controller for personal data processed through the Service is{' '}
        <span className="site-placeholder">{legalPlaceholders.entity}</span>.
      </p>

      <h2>2. Scope</h2>
      <p>
        This policy describes how personal data is collected and processed in connection with the
        Service. It distinguishes between account data (about our users) and customer data (the
        recipient data our customers upload to run campaigns).
      </p>

      <h2>3. Data we process</h2>
      <ul>
        <li>Account data: name, email address, workspace membership, role, and authentication data.</li>
        <li>Service data: sender configurations, campaigns, templates, and related settings.</li>
        <li>Customer data: recipient contact details and fields our customers import to run campaigns.</li>
        <li>Usage and technical data: activity and security logs needed to operate and secure the Service.</li>
      </ul>

      <h2>4. Customer data and our role</h2>
      <p>
        For customer data, the customer is the controller and we act as a processor, processing
        data to provide the Service and following the customer&rsquo;s instructions. If you are a
        recipient and wish to exercise a right, please contact the organization that sent you a
        message.
      </p>

      <h2>5. How we use data</h2>
      <ul>
        <li>To provide, maintain, and secure the Service.</li>
        <li>To authenticate users and enforce role-based access.</li>
        <li>To deliver campaigns through the email providers a customer has authorized.</li>
        <li>To communicate about the Service and respond to enquiries.</li>
        <li>To comply with legal obligations and prevent abuse.</li>
      </ul>

      <h2>6. Legal bases</h2>
      <p>
        Where applicable law requires a legal basis, processing relies on performance of a
        contract, legitimate interests, consent (where collected), and compliance with legal
        obligations. Applicants should confirm the applicable framework with counsel.
      </p>

      <h2>7. Sharing</h2>
      <p>
        We share data with email providers authorized by the customer, with infrastructure and
        service providers that help operate the Service, and where required by law. We do not sell
        personal data.
      </p>

      <h2>8. Retention</h2>
      <p>
        Personal data is retained for as long as needed to provide the Service and to meet legal
        obligations. Retention periods are configured by the platform operator; specific periods
        should be finalized in this policy.
      </p>

      <h2>9. Security</h2>
      <p>
        We apply technical and organizational measures described on our{' '}
        <Link to="/security">Security</Link> page, including encryption of provider credentials and
        role-based access. No method of transmission or storage is completely secure.
      </p>

      <h2>10. International transfers</h2>
      <p>
        Data may be processed in jurisdictions other than your own.{' '}
        <span className="site-placeholder">[ADD TRANSFER MECHANISM, e.g. SCCs]</span> should be
        completed by counsel.
      </p>

      <h2>11. Your rights</h2>
      <p>
        Depending on your location, you may have rights to access, correct, delete, restrict, or
        object to processing, and to data portability. Contact{' '}
        <span className="site-placeholder">{legalPlaceholders.privacyEmail}</span> to exercise
        these rights. Account holders can also update account details in the workspace.
      </p>

      <h2>12. Cookies</h2>
      <p>
        We use cookies and similar technologies as described in our{' '}
        <Link to="/cookie-policy">Cookie Policy</Link>.
      </p>

      <h2>13. Contact</h2>
      <p>
        Privacy enquiries: <span className="site-placeholder">{legalPlaceholders.privacyEmail}</span>.
        Data protection contact:{' '}
        <span className="site-placeholder">{legalPlaceholders.dpo}</span>.
      </p>
    </LegalPage>
  )
}
