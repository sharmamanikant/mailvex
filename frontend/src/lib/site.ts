// Central configuration for the public marketing site.
//
// IMPORTANT: every value wrapped in [BRACKETS] is an intentional placeholder
// that requires a business or legal decision before launch. They are rendered
// verbatim so they are impossible to miss in review. Do not replace them with
// invented values.

export const site = {
  name: 'mailvex',
  domain: 'mailvex.in',
  baseUrl: 'https://mailvex.in',
  tagline: 'Plan, personalize, and manage your email outreach in one platform.',
  description:
    'Manage your email senders, organize contacts, create personalized campaigns, schedule communications, and monitor campaign performance through a centralized workspace.',
  // Auth lives in the existing application. These point at the current routes.
  signInPath: '/sign-in',
  signUpPath: '/sign-up',
} as const

// Placeholders requiring business/legal input. Rendered as-is.
export const legalPlaceholders = {
  entity: '[LEGAL_ENTITY_NAME]',
  address: '[REGISTERED_ADDRESS]',
  jurisdiction: '[GOVERNING_JURISDICTION]',
  registrationNumber: '[COMPANY_REGISTRATION_NUMBER]',
  supportEmail: '[SUPPORT_EMAIL]',
  privacyEmail: '[PRIVACY_CONTACT_EMAIL]',
  legalEmail: '[LEGAL_CONTACT_EMAIL]',
  phone: '[CONTACT_PHONE_NUMBER]',
  lastUpdated: '[EFFECTIVE_DATE]',
  dpo: '[DATA_PROTECTION_CONTACT]',
} as const

export type NavLink = { label: string; to: string }

export const primaryNav: NavLink[] = [
  { label: 'Features', to: '/features' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Security', to: '/security' },
  { label: 'Compliance', to: '/email-compliance' },
]

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', to: '/features' },
      { label: 'How It Works', to: '/how-it-works' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Security', to: '/security' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Contact', to: '/contact' },
      { label: 'Email Compliance', to: '/email-compliance' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Terms & Conditions', to: '/terms' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Acceptable Use Policy', to: '/acceptable-use' },
      { label: 'Cookie Policy', to: '/cookie-policy' },
    ],
  },
]

export type Feature = { title: string; body: string; points: string[] }

export const features: Feature[] = [
  {
    title: 'Sender Management',
    body: 'Manage the email accounts your workspace can send from, and see their status at a glance.',
    points: [
      'Connect and manage eligible sender accounts',
      'View per-sender connection status and health',
      'Enable or disable a sender by workspace policy',
    ],
  },
  {
    title: 'Contact Management',
    body: 'Import recipient data and keep it organized so personalization fields are always available.',
    points: [
      'Bulk import recipient data from files',
      'Organize contacts with lists, segments, and tags',
      'Validation signals where supported',
      'Custom fields for personalization',
    ],
  },
  {
    title: 'Campaign Builder',
    body: 'Create campaign drafts, write templates, and personalize content using recipient fields.',
    points: [
      'Draft campaigns with reusable templates',
      'Personalize content with contact fields',
      'Review content before anything is sent',
    ],
  },
  {
    title: 'Campaign Scheduling',
    body: 'Schedule campaigns and track their status from draft through to completion.',
    points: [
      'Schedule campaigns to send later',
      'View campaign status at every stage',
      'Pause or cancel scheduled work',
    ],
  },
  {
    title: 'Sending Infrastructure',
    body: 'Use the email providers your organization already relies on to deliver campaigns.',
    points: [
      'Google Workspace / Gmail',
      'Microsoft 365 (Microsoft Graph)',
      'SMTP relay and SendGrid accounts',
      'Zoho Mail',
    ],
  },
  {
    title: 'Analytics & Reporting',
    body: 'Monitor campaign performance with the metrics the platform actually tracks.',
    points: [
      'Sent, delivered, bounced, and failed events',
      'Delivery and engagement reporting',
      'Workspace and campaign-level views',
    ],
  },
  {
    title: 'Deliverability & Sender Health',
    body: 'Monitor sender and domain health so problems surface early. Monitoring is not a guarantee of inbox placement.',
    points: [
      'Sender health checks and history',
      'Domain health and authentication guidance',
      'Warmup settings for eligible senders',
    ],
  },
  {
    title: 'Security & Access Management',
    body: 'Role-based access, tenant isolation, and protection of provider credentials.',
    points: [
      'Role-based access control per workspace',
      'Tenant-isolated data',
      'Encrypted provider credentials at rest',
      'Authorization-based provider connections',
    ],
  },
]

export type Step = { title: string; body: string }

export const steps: Step[] = [
  { title: 'Create an account and workspace', body: 'Register and set up your workspace with the role you need.' },
  { title: 'Connect a supported email provider', body: 'Authorize Google, Microsoft, SMTP, SendGrid, or Zoho.' },
  { title: 'Select eligible sender mailboxes', body: 'Choose which connected accounts the workspace may send from.' },
  { title: 'Import and organize contacts', body: 'Bring in recipient data and shape it with lists, tags, and fields.' },
  { title: 'Create and personalize the campaign', body: 'Write or generate content and personalize it with contact fields.' },
  { title: 'Review eligibility and compliance', body: 'Check recipients, suppression, and policy requirements before sending.' },
  { title: 'Schedule or send', body: 'Schedule the campaign or send it once review is complete.' },
  { title: 'Monitor and improve', body: 'Track delivery and engagement, then refine the next campaign.' },
]

export type Integration = { name: string; body: string }

// Only integrations implemented in the current codebase are listed.
export const integrations: Integration[] = [
  { name: 'Google Workspace / Gmail', body: 'Send through Gmail and Google Workspace accounts via OAuth.' },
  { name: 'Microsoft 365', body: 'Send through Microsoft 365 / Outlook using the Microsoft Graph API.' },
  { name: 'SMTP', body: 'Connect an existing SMTP relay or mailbox.' },
  { name: 'SendGrid', body: 'Send through a SendGrid account.' },
  { name: 'Zoho Mail', body: 'Send through Zoho Mail accounts via OAuth.' },
]

export type Faq = { q: string; a: string }

export const faqs: Faq[] = [
  {
    q: 'What does the platform do?',
    a: 'It is a centralized workspace for email outreach: manage senders, organize contacts, build and personalize campaigns, schedule sending, and monitor results.',
  },
  {
    q: 'Who can use the platform?',
    a: 'Organizations and teams that manage their own email outreach. Access is role-based within a workspace, and provider connections must be authorized by the account owner.',
  },
  {
    q: 'Which email providers are supported?',
    a: 'Google Workspace / Gmail, Microsoft 365 (Microsoft Graph), SMTP, SendGrid, and Zoho Mail.',
  },
  {
    q: 'How do I connect email senders?',
    a: 'You authorize a supported provider from your workspace. The connection uses the provider\u2019s own consent flow, and credentials are stored securely.',
  },
  {
    q: 'Can I manage multiple sender mailboxes?',
    a: 'Yes. A workspace can manage multiple connected sender accounts and control which are eligible to send.',
  },
  {
    q: 'Can I personalize email campaigns?',
    a: 'Yes. Campaign content can use contact fields for personalization.',
  },
  {
    q: 'Can campaigns be scheduled?',
    a: 'Yes. Campaigns can be scheduled and their status tracked from draft to completion.',
  },
  {
    q: 'How is recipient data handled?',
    a: 'Recipient data you upload is controlled by your organization. See the Privacy Policy for how data is processed and retained.',
  },
  {
    q: 'Does the platform guarantee inbox placement?',
    a: 'No. The platform provides monitoring and diagnostics, but inbox placement depends on many factors outside the platform\u2019s control. No deliverability guarantee is made.',
  },
  {
    q: 'How can I stop or cancel my account?',
    a: 'Contact support to request account cancellation. See the Terms & Conditions for details.',
  },
  {
    q: 'How can I contact support?',
    a: 'Use the Contact page. Support details are configured by the platform operator.',
  },
]

export type Plan = { name: string; blurb: string; points: string[]; featured?: boolean }

// SAMPLE tiers only. These are not active commercial offers. Update with real
// plans before presenting them as pricing.
export const plans: Plan[] = [
  {
    name: 'Starter',
    blurb: 'For individuals getting started with outreach.',
    points: ['Single workspace', 'Connect a supported provider', 'Contact import and lists', 'Campaign builder and scheduling'],
  },
  {
    name: 'Professional',
    blurb: 'For growing teams running regular campaigns.',
    points: ['Multiple sender mailboxes', 'Segments, tags, and custom fields', 'Sender and domain health monitoring', 'Campaign analytics'],
    featured: true,
  },
  {
    name: 'Business',
    blurb: 'For established teams with governance needs.',
    points: ['Role-based access control', 'Compliance profiles and policies', 'Audit logging', 'Priority support'],
  },
]
