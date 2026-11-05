import { Link } from 'react-router-dom'
import LegalPage from '../../components/public/LegalPage'
import { legalPlaceholders } from '../../lib/site'

export default function CookiePolicy() {
  return (
    <LegalPage
      title="Cookie Policy"
      summary="How the platform uses cookies and similar technologies. This document is a placeholder pending legal review."
    >
      <h2>1. What cookies are</h2>
      <p>
        Cookies are small text files stored on your device. Similar technologies include local
        storage. They help the Service function, keep you signed in, and secure your session.
      </p>

      <h2>2. Cookies we use</h2>
      <p>
        The Service relies on <strong>strictly necessary</strong> cookies and storage to
        authenticate users and protect sessions. These are required for the Service to work and
        cannot be turned off through the Service.
      </p>
      <ul>
        <li>
          <strong>Session authentication.</strong> A refresh credential is kept in an HttpOnly
          cookie so your session can be renewed securely. An access credential is held in local
          storage for the duration of your session.
        </li>
      </ul>
      <p>
        A complete, itemized list of cookies (names, providers, purposes, and durations), along
        with any analytics or marketing cookies if introduced, must be finalized here:{' '}
        <span className="site-placeholder">[COMPLETE COOKIE TABLE BEFORE LAUNCH]</span>.
      </p>

      <h2>3. Managing cookies</h2>
      <p>
        You can control cookies through your browser settings. Blocking strictly necessary cookies
        will prevent you from signing in or using the Service.
      </p>

      <h2>4. Third parties</h2>
      <p>
        Some third-party providers used to operate the Service may set cookies when you interact
        with their consent flows (for example, when authorizing an email provider). Any such
        cookies must be documented in the table above.
      </p>

      <h2>5. Related policies</h2>
      <p>
        See also our <Link to="/privacy">Privacy Policy</Link>.
      </p>

      <h2>6. Contact</h2>
      <p>
        Questions: <span className="site-placeholder">{legalPlaceholders.privacyEmail}</span>.
      </p>
    </LegalPage>
  )
}
