import { Link } from 'react-router-dom'
import LegalPage from '../../components/public/LegalPage'
import { legalPlaceholders } from '../../lib/site'

export default function AcceptableUse() {
  return (
    <LegalPage
      title="Acceptable Use Policy"
      summary="Rules for using the platform responsibly and lawfully. This document is a placeholder pending legal review."
    >
      <h2>1. Purpose</h2>
      <p>
        This policy sets out what is and is not acceptable when using the Service. It applies to
        all users and workspaces, and supplements the{' '}
        <Link to="/terms">Terms &amp; Conditions</Link>.
      </p>

      <h2>2. Lawful use</h2>
      <p>
        You must comply with all laws applicable to your campaigns, including laws on electronic
        communications, privacy, and unsolicited messages. You are responsible for determining the
        legal basis for contacting each recipient.
      </p>

      <h2>3. Consent and recipient expectations</h2>
      <p>
        You must only send to recipients you are permitted to contact, and must honor opt-out and
        unsubscribe requests. Imported data must have been collected lawfully and consistently
        with how you use it.
      </p>

      <h2>4. Prohibited content and activity</h2>
      <ul>
        <li>Sending spam or unsolicited bulk messages.</li>
        <li>Deceptive or misleading sender identities, subject lines, or content.</li>
        <li>Phishing, malware, or attempts to defraud recipients.</li>
        <li>Content that is unlawful, harassing, or infringes the rights of others.</li>
        <li>Attempting to bypass suppression lists, opt-outs, or provider limits.</li>
        <li>Attempting to gain unauthorized access to the Service or other users&rsquo; data.</li>
        <li>Using the Service to send from email accounts you are not authorized to use.</li>
      </ul>

      <h2>5. Sender authorization</h2>
      <p>
        You may only connect email accounts that you are authorized to use. Connecting accounts on
        behalf of others requires their permission.
      </p>

      <h2>6. Enforcement</h2>
      <p>
        We may suspend or terminate access, remove content, or take other reasonable steps in
        response to violations of this policy, and may report unlawful activity where appropriate.
      </p>

      <h2>7. Reporting</h2>
      <p>
        Report abuse or violations to{' '}
        <span className="site-placeholder">{legalPlaceholders.supportEmail}</span>.
      </p>
    </LegalPage>
  )
}
