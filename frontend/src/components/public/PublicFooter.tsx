import { Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { footerNav, legalPlaceholders, site } from '../../lib/site'

export default function PublicFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <Link to="/" className="site-brand">
              <span className="site-brand-mark" aria-hidden="true">
                <Mail size={16} />
              </span>
              {site.name}
            </Link>
            <p>{site.description}</p>
          </div>
          {footerNav.map((group) => (
            <div key={group.heading}>
              <h4>{group.heading}</h4>
              <ul>
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="site-footer-bottom">
          <span>
            &copy; {year} {legalPlaceholders.entity}. All rights reserved.
          </span>
          <span>
            Operating from {legalPlaceholders.address} &middot; Governed by{' '}
            {legalPlaceholders.jurisdiction}
          </span>
        </div>
      </div>
    </footer>
  )
}
