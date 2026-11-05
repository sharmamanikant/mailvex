import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { User } from '../types/auth'
import { permittedNavGroups } from '../lib/apps'

const GROUP_TONES: Record<string, string> = {
  Dashboard: 'green',
  Contacts: 'blue',
  Campaigns: 'amber',
  'AI Studio': 'violet',
  Inbox: 'green',
  Senders: 'rose',
  Reports: 'blue',
  'Workspace Management': 'violet',
}

export default function Launcher({ user }: { user: User }) {
  const [systemReady, setSystemReady] = useState<boolean | null>(null)
  useEffect(() => {
    let active = true
    fetch('/health/ready')
      .then((response) => {
        if (active) setSystemReady(response.ok)
      })
      .catch(() => {
        if (active) setSystemReady(false)
      })
    return () => { active = false }
  }, [])

  const groups = permittedNavGroups(user)
  const firstName = user.display_name.split(' ')[0]

  return (
    <main className="launcher-page">
      <section className="launcher-heading">
        <div className="launcher-title">
          <p className="eyebrow">~/crcrm</p>
          <h1>Start <em>{firstName}.</em></h1>
          <p className="muted">Launch an app below, or press <kbd className="inline-kbd">Ctrl K</kbd> to run a command.</p>
        </div>
        <div className={`status-pill ${systemReady === false ? 'status-warn' : ''}`}><span />{systemReady === null ? 'Checking systems…' : systemReady ? 'All systems operational' : 'System attention needed'}</div>
      </section>
      {groups.map((group) => (
        <section className="launcher-section" key={group.label}>
          <h2 className="launcher-group">{group.label}</h2>
          <div className="launcher-grid">
            {group.items.filter((item) => item.path !== '/dashboard').map((item) => (
              <Link className="launcher-card" to={item.path} key={item.path}>
                <span className={`launcher-icon tone-${GROUP_TONES[group.label] ?? 'green'}`}><item.icon size={20} /></span>
                <span className="launcher-card-copy"><strong>{item.label}</strong><span>{item.hint}</span><span className="launcher-path">~/crcrm{item.path}</span></span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}