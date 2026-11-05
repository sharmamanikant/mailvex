import type { LucideIcon } from 'lucide-react'
import { Activity, BarChart3, Ban, CreditCard, FileSpreadsheet, FileText, Globe, Inbox, LayoutDashboard, Link2, List, Mail, MessagesSquare, Plug, Plus, ScrollText, Settings, ShieldCheck, SlidersHorizontal, Sparkles, Tags, Target, UserRoundSearch, Users } from 'lucide-react'
import type { User } from '../types/auth'

export type NavItem = {
  label: string
  icon: LucideIcon
  path: string
  permission?: string
  hint: string
}

export type NavGroup = { label: string; items: NavItem[] }

export const navGroups: NavGroup[] = [
  {
    label: 'Dashboard',
    items: [
      { label: 'Home', icon: LayoutDashboard, path: '/dashboard', hint: 'App launcher and home screen' },
      { label: 'Analytics', icon: BarChart3, permission: 'analytics.read', path: '/analytics', hint: 'Workspace metrics and KPIs' },
    ],
  },
  {
    label: 'Contacts',
    items: [
      { label: 'All Contacts', icon: Users, path: '/contacts', hint: 'Browse and manage your contacts' },
      { label: 'Lists', icon: List, path: '/contact-lists', hint: 'Organise contacts into lists' },
      { label: 'Segments', icon: Target, path: '/segments', hint: 'Saved segment definitions' },
      { label: 'Tags', icon: Tags, path: '/tags', hint: 'Label and filter with tags' },
      { label: 'Custom Fields', icon: SlidersHorizontal, path: '/custom-fields', hint: 'Schema for contact data' },
      { label: 'Import', icon: FileSpreadsheet, path: '/contacts/import', hint: 'Bulk-upload contacts from a file' },
      { label: 'Duplicates', icon: UserRoundSearch, path: '/duplicates', hint: 'Find and merge duplicate contacts' },
      { label: 'Suppression', icon: Ban, path: '/suppression', hint: 'Block bounces, complaints and unsubscribes' },
    ],
  },
  {
    label: 'Campaigns',
    items: [
      { label: 'All Campaigns', icon: Mail, path: '/campaigns', hint: 'Create, review and send campaigns' },
      { label: 'Create Campaign', icon: Plus, path: '/campaigns/new', hint: 'Start a new outreach campaign' },
      { label: 'Templates', icon: FileText, path: '/templates', hint: 'Reusable message templates' },
    ],
  },
  {
    label: 'AI Studio',
    items: [
      { label: 'Message Studio', icon: Sparkles, path: '/ai/message-studio', hint: 'AI-assisted message drafting' },
    ],
  },
  {
    label: 'Inbox',
    items: [
      { label: 'Unified Inbox', icon: Inbox, path: '/inbox', hint: 'Threaded messages across providers' },
      { label: 'Conversations', icon: MessagesSquare, path: '/conversations', hint: 'Long-form conversation view' },
    ],
  },
  {
    label: 'Senders',
    items: [
      { label: 'Email Accounts', icon: ShieldCheck, path: '/senders', hint: 'Connected sending accounts' },
      { label: 'Domains', icon: Globe, path: '/domains', hint: 'Domain health and verification' },
    ],
  },
  {
    label: 'Reports',
    items: [
      { label: 'Reports', icon: BarChart3, path: '/reports', hint: 'Delivery and engagement stats' },
      { label: 'Usage & Billing', icon: CreditCard, path: '/usage', hint: 'Limits, quotas and plan' },
    ],
  },
  {
    label: 'Workspace Management',
    items: [
      { label: 'Integrations', icon: Plug, path: '/integrations', hint: 'Third-party connections' },
      { label: 'Email Providers', icon: Link2, path: '/settings/email-providers', hint: 'Provider settings' },
      { label: 'Workspace Mailboxes', icon: Mail, path: '/settings/email-providers/mailboxes', hint: 'Mailbox management' },
      { label: 'Workspace Senders', icon: ShieldCheck, path: '/senders/workspace', hint: 'Workspace sending accounts' },
      { label: 'Sending Policies', icon: ScrollText, path: '/policies', hint: 'Acceptable-use policies' },
      { label: 'Compliance Center', icon: ShieldCheck, path: '/compliance', hint: 'Pre-flight compliance checks' },
      { label: 'Workspace Admin', icon: Settings, permission: 'settings.manage', path: '/admin', hint: 'Settings and members' },
      { label: 'Operations', icon: Activity, permission: 'settings.manage', path: '/ops', hint: 'System operations dashboard' },
      { label: 'Platform Owner', icon: ShieldCheck, permission: 'platform.admin', path: '/platform-admin', hint: 'Platform-wide administration' },
    ],
  },
]

const normalizeRole = (role: string): string => role.trim().toUpperCase().replaceAll(' ', '_')
const privilegedRoles = new Set(['ADMIN', 'SUPER_ADMIN', 'OWNER'])

export function permittedNavGroups(user: User): NavGroup[] {
  const roles = new Set(user.roles.map(normalizeRole))
  const isPlatformOwner = roles.has('SUPER_ADMIN')
  const isPrivileged = [...privilegedRoles].some((role) => roles.has(role))
  const granted = new Set(user.permissions ?? [])
  const hasPermission = (permission?: string) => {
    if (!permission) return true
    if (permission === 'platform.admin') return isPlatformOwner
    return isPrivileged || granted.has('*') || granted.has(permission)
  }
  return navGroups
    .map((group) => ({ label: group.label, items: group.items.filter(({ permission }) => hasPermission(permission)) }))
    .filter((group) => group.items.length !== 0)
}

export function permittedNavItems(user: User): NavItem[] {
  return permittedNavGroups(user).flatMap((group) => group.items)
}