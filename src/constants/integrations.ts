import type { IntegrationTool } from '../types/integration.types';

export const INTEGRATION_CATEGORIES = [
  { id: 'all', label: 'All 100+ Tools' },
  { id: 'engineering', label: 'Engineering & DevOps' },
  { id: 'productivity', label: 'Productivity & Docs' },
  { id: 'crm', label: 'Sales & CRM' },
  { id: 'communication', label: 'Communication' },
  { id: 'data', label: 'Databases & Analytics' },
  { id: 'security', label: 'Security & Auth' },
] as const;

export const INTEGRATIONS_LIST: IntegrationTool[] = [
  {
    id: 'slack',
    name: 'Slack',
    category: 'communication',
    description:
      'Trigger workflows, request approval gates, and receive interactive agent reports in Slack channels.',
    badge: 'Popular',
    iconBg: '#4A154B',
    iconColor: '#FFFFFF',
    iconName: 'MessageSquare',
    popular: true,
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'engineering',
    description:
      'Read issues, inspect PR diffs, run AST code refactors, and trigger GitHub Actions runners.',
    badge: 'Core',
    iconBg: '#181717',
    iconColor: '#FFFFFF',
    iconName: 'GitPullRequest',
    popular: true,
  },
  {
    id: 'jira',
    name: 'Jira Software',
    category: 'engineering',
    description:
      'Automate backlog grooming, story estimation, sprint triage, and issue state transitions.',
    iconBg: '#0052CC',
    iconColor: '#FFFFFF',
    iconName: 'CheckSquare',
    popular: true,
  },
  {
    id: 'notion',
    name: 'Notion',
    category: 'productivity',
    description:
      'Query company wikis, auto-document meeting outcomes, and sync knowledge base articles.',
    badge: 'Bi-directional',
    iconBg: '#000000',
    iconColor: '#FFFFFF',
    iconName: 'FileText',
    popular: true,
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    category: 'crm',
    description:
      'Enrich leads, update opportunity pipelines, generate CPQ quotes, and log sales call transcripts.',
    badge: 'Enterprise',
    iconBg: '#00A1E0',
    iconColor: '#FFFFFF',
    iconName: 'TrendingUp',
    popular: true,
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    category: 'crm',
    description:
      'Manage contacts, score inbound leads, execute marketing sequences, and sync lifecycle stages.',
    iconBg: '#FF7A59',
    iconColor: '#FFFFFF',
    iconName: 'Users',
    popular: true,
  },
  {
    id: 'linear',
    name: 'Linear',
    category: 'engineering',
    description:
      'High-speed issue syncing, roadmap tracking, automated PR-to-ticket linkages, and cycle updates.',
    badge: 'Fastest',
    iconBg: '#5E6AD2',
    iconColor: '#FFFFFF',
    iconName: 'Layers',
    popular: true,
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'productivity',
    description:
      'Inspect design tokens, extract UI components, generate spec docs, and check design-system parity.',
    iconBg: '#F24E1E',
    iconColor: '#FFFFFF',
    iconName: 'Figma',
    popular: true,
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'data',
    description:
      'Query PostgreSQL tables, execute secure database mutations, and manage auth triggers.',
    badge: 'Database',
    iconBg: '#3ECF8E',
    iconColor: '#FFFFFF',
    iconName: 'Database',
    popular: true,
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    category: 'data',
    description:
      'Direct safe SQL read/write capabilities with configurable query time limits and schema isolation.',
    iconBg: '#336791',
    iconColor: '#FFFFFF',
    iconName: 'Server',
    popular: true,
  },
  {
    id: 'stripe',
    name: 'Stripe',
    category: 'crm',
    description:
      'Prorate subscriptions, query payment intent histories, trigger refunds, and manage invoices.',
    iconBg: '#635BFF',
    iconColor: '#FFFFFF',
    iconName: 'CreditCard',
    popular: true,
  },
  {
    id: 'zendesk',
    name: 'Zendesk',
    category: 'communication',
    description:
      'Auto-respond to tier-1 tickets, route complex inquiries, tag tickets, and measure CSAT score.',
    iconBg: '#03363D',
    iconColor: '#FFFFFF',
    iconName: 'Headphones',
    popular: true,
  },
  {
    id: 'snowflake',
    name: 'Snowflake',
    category: 'data',
    description:
      'Analyze enterprise data warehouse metrics, generate executive dashboards, and export audit trails.',
    iconBg: '#29B5E8',
    iconColor: '#FFFFFF',
    iconName: 'PieChart',
  },
  {
    id: 'datadog',
    name: 'Datadog',
    category: 'engineering',
    description:
      'Monitor APM traces, detect anomalies, parse logs, and initiate automated triage runbooks.',
    iconBg: '#632CA6',
    iconColor: '#FFFFFF',
    iconName: 'Activity',
  },
  {
    id: 'aws',
    name: 'Amazon Web Services',
    category: 'engineering',
    description:
      'Provision CloudFormation stacks, inspect CloudWatch logs, and monitor S3 bucket health.',
    iconBg: '#FF9900',
    iconColor: '#FFFFFF',
    iconName: 'Cloud',
  },
  {
    id: 'google-workspace',
    name: 'Google Workspace',
    category: 'productivity',
    description:
      'Manage Gmail threads, schedule Calendar events, read Google Docs, and update Sheets tables.',
    iconBg: '#4285F4',
    iconColor: '#FFFFFF',
    iconName: 'Mail',
  },
  {
    id: 'okta',
    name: 'Okta',
    category: 'security',
    description:
      'SCIM user provisioning, SAML 2.0 Single Sign-On, and zero-trust policy enforcement.',
    badge: 'Security',
    iconBg: '#007DC1',
    iconColor: '#FFFFFF',
    iconName: 'Key',
  },
  {
    id: 'sentry',
    name: 'Sentry',
    category: 'engineering',
    description:
      'Capture real-time frontend and backend exceptions with breadcrumb traces and release metadata.',
    iconBg: '#362D59',
    iconColor: '#FFFFFF',
    iconName: 'AlertCircle',
  },
];
