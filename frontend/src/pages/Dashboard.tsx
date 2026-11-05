import { Bell, ChevronDown, CircleHelp, LogOut, Menu, Search, Settings, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import CommandPalette from '../components/CommandPalette'
import { permittedNavGroups } from '../lib/apps'
import type { User } from '../types/auth'

type Props = { user: User; onLogout: () => Promise<void>; children?: ReactNode }

export default function Dashboard({ user, onLogout, children }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [systemReady, setSystemReady] = useState<boolean | null>(null)
  const location = useLocation()
  useEffect(() => { let active = true; fetch('/health/ready').then((response) => { if (active) setSystemReady(response.ok) }).catch(() => { if (active) setSystemReady(false) }); return () => { active = false } }, [])
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
  const visibleNavGroups = permittedNavGroups(user)
  return <div className="app-shell">
    <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-top"><Link className="brand-lockup" to="/dashboard"><span className="brand-mark">+</span><span>CR<span className="brand-accent">+</span>CRM</span></Link><button className="icon-button mobile-close" onClick={() => setSidebarOpen(false)} aria-label="Close menu"><X size={18} /></button></div>
      <div className="workspace-switcher"><span className="workspace-avatar">{user.display_name.charAt(0).toUpperCase()}</span><span><small>WORKSPACE</small><strong>Current workspace</strong></span><ChevronDown size={15} /></div>
      <nav>{visibleNavGroups.map((group) => <div className="nav-group" key={group.label}><p className="nav-label">{group.label}</p>{group.items.map(({ label, icon: Icon, path }) => <Link className={`nav-item ${location.pathname === path || (path !== '/dashboard' && path !== '/campaigns' && location.pathname.startsWith(`${path}/`)) ? 'active' : ''}`} key={`${group.label}-${label}`} to={path} onClick={() => setSidebarOpen(false)}><Icon size={16} /><span>{label}</span></Link>)}</div>)}</nav>
      <div className="sidebar-bottom"><Link className="nav-item" to="/admin"><Settings size={17} /><span>Workspace Management</span></Link><div className="sidebar-rule" /><button className="user-chip"><span className="user-avatar">{user.display_name.charAt(0).toUpperCase()}</span><span><strong>{user.display_name}</strong><small>{user.roles[0] ?? 'Member'}</small></span><ChevronDown size={15} /></button></div>
    </aside>
    {sidebarOpen && <button className="scrim" onClick={() => setSidebarOpen(false)} aria-label="Close navigation" />}
    <section className="main-area"><header className="topbar"><button className="icon-button menu-button" onClick={() => setSidebarOpen(true)} aria-label="Open menu"><Menu size={19} /></button><button className="global-search" onClick={() => setPaletteOpen(true)}><Search size={16} /><span>Run a command or open an app…</span><kbd className="palette-kbd">Ctrl K</kbd></button><div className="topbar-meta"><button className="icon-button" aria-label="Help"><CircleHelp size={18} /></button><button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><i /></button><button className="top-user"><span className="user-avatar">{user.display_name.charAt(0).toUpperCase()}</span><span>{user.display_name}</span><small>{user.roles[0] ?? 'Member'}</small><ChevronDown size={14} /></button><button className="icon-button" onClick={() => void onLogout()} aria-label="Sign out"><LogOut size={18} /></button></div></header>{children ?? <main className="dashboard-content"><div className="page-heading"><div><p className="eyebrow">SYSTEM STATUS</p><h1>Good morning, {user.display_name.split(' ')[0]}.</h1><p className="muted">Your workspace is ready when you are.</p></div><div className={`status-pill ${systemReady === false ? 'status-warning' : ''}`}><span />{systemReady === null ? 'Checking systems...' : systemReady ? 'All systems operational' : 'System attention needed'}</div></div></main>}</section>
    <CommandPalette user={user} open={paletteOpen} onClose={() => setPaletteOpen(false)} />
  </div>
}