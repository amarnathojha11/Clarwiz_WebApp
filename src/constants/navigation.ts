import type { NavItem, FooterSection } from '../types/navigation.types';

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Product',
    href: '/#features',
    children: [
      {
        title: 'Autonomous Swarms',
        description: 'Multi-agent coordination across your entire software stack.',
        href: '/#features',
      },
      {
        title: 'Enterprise Control',
        description: 'Human-in-the-loop guardrails and granular permission gates.',
        href: '/#features',
      },
    ],
  },
  {
    label: 'Features',
    href: '/#features',
  },
  {
    label: 'Use Cases',
    href: '/solutions',
  },
  {
    label: 'Pricing',
    href: '/pricing',
  },
];

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: 'Product',
    links: [
      { label: 'Overview', href: '/#features' },
      { label: 'Multi-Agent Swarm', href: '/#features' },
      { label: 'Integrations', href: '/integrations' },
      { label: 'Security', href: '/#security' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Engineering', href: '/solutions#engineering' },
      { label: 'Sales & RevOps', href: '/solutions#sales' },
      { label: 'Customer Support', href: '/solutions#support' },
      { label: 'Operations', href: '/solutions' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'API Reference', href: '/docs' },
      { label: 'Changelog', href: '/docs' },
      { label: 'Community', href: '/docs' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/docs' },
      { label: 'Careers', href: '/docs' },
      { label: 'Privacy Policy', href: '/docs' },
      { label: 'Terms of Service', href: '/docs' },
    ],
  },
];
