import type { ValuePropItem, FeatureDeepDiveItem } from '../types/feature.types';

export const VALUE_PROPS_DATA: ValuePropItem[] = [
  {
    id: 'nothing-compounds',
    title: 'Nothing compounds',
    leadText:
      'Generic AI forgets your business between every conversation — your prices, your customers, the exception you made last month.',
    tailText:
      " Every conversation starts from zero, so nothing it learns today makes tomorrow better. Twelve months in, it's as clueless as day one.",
    description:
      "Generic AI forgets your business between every conversation — your prices, your customers, the exception you made last month. Every conversation starts from zero, so nothing it learns today makes tomorrow better. Twelve months in, it's as clueless as day one.",
    badge: 'Memory Loss',
    iconName: 'AlertCircle',
  },
  {
    id: 'stops-halfway',
    title: 'It stops halfway',
    leadText:
      'An AI agent answers the question. The actual work — the follow-up, the warehouse check, the courier call — still lands on your team.',
    tailText:
      " Real processes need many hands at once, across systems and channels. One assistant in a chat window can't carry that.",
    description:
      "An AI agent answers the question. The actual work — the follow-up, the warehouse check, the courier call — still lands on your team. Real processes need many hands at once, across systems and channels. One assistant in a chat window can't carry that.",
    badge: 'Incomplete Loop',
    iconName: 'AlertCircle',
  },
  {
    id: 'nobody-trusts',
    title: 'Nobody trusts it alone',
    leadText:
      "You can't see what the AI did, or why — and one wrong promise to a customer is a real cost.",
    tailText:
      ' So it never gets real authority, the pilot stays a pilot, and everyone quietly goes back to doing it by hand.',
    description:
      "You can't see what the AI did, or why — and one wrong promise to a customer is a real cost. So it never gets real authority, the pilot stays a pilot, and everyone quietly goes back to doing it by hand.",
    badge: 'Black Box Risk',
    iconName: 'AlertCircle',
  },
];

export const FEATURE_DEEP_DIVE_DATA: FeatureDeepDiveItem[] = [
  {
    id: 'feature-memory',
    tag: 'CONTINUOUS COMPOUNDING',
    title: 'It learns your business once — and never forgets',
    description:
      'Your prices, policies, customers, employees, vendors, and every past decision live in one memory. Every case it handles makes it sharper, so month twelve looks nothing like day one.',
    pillTags: [
      'Agent Memory',
      'Ambient Memory',
      'Live System of Record Data',
      'Insights',
      'Dreaming & Decay',
    ],
    badge: 'Compounding Intelligence',
    reverseLayout: false,
    themeColor: 'purple',
    ctaText: 'Explore Memory Architecture',
    ctaLink: '/solutions',
  },
  {
    id: 'feature-swarm',
    tag: 'MULTI-AGENT SWARM',
    title: 'A team of AI agents runs the whole process.',
    description:
      'One checks the warehouse while another calls the courier and a third drafts the reply — in parallel, not in a queue. The run holds for four minutes or three weeks, and the moment something needs a human, it lands with your team, full story attached.',
    pillTags: [
      'Parallel Agents',
      'Long-running Agents',
      'Multiple Channels and Modalities',
      '3000+ Connectors',
      'Auto-Escalation',
    ],
    badge: 'End-to-End Execution',
    reverseLayout: true,
    themeColor: 'blue',
    ctaText: 'See Multi-Agent Swarms',
    ctaLink: '/solutions',
  },
  {
    id: 'feature-assistant',
    tag: 'OMNI-SYSTEM ASSISTANT',
    title: 'Ask anything. Anyone can.',
    description:
      '"Which orders are stuck more than three days?" "What did we promise this customer?" Ask from Slack, Teams, CLI — or right inside Clarwiz. Answers come with sources. Pin any answer as a live view, set it as an alert, or describe a process and watch it become a playbook.',
    pillTags: [
      'Cross-System Assistant',
      'Source Citations',
      'Slack, CLI & MCP',
      'Live Custom Views',
      'Drilldowns',
      'Smart Alerts',
    ],
    badge: 'Real-time Observability',
    reverseLayout: false,
    themeColor: 'amber',
    ctaText: 'Try Universal Search',
    ctaLink: '/integrations',
  },
  {
    id: 'feature-governance',
    tag: 'HUMAN-IN-THE-LOOP',
    title: 'Your team sees everything and signs the big calls.',
    description:
      'Every run, every agent, every action — live on one screen. Anything involving money or promises waits for a person, so autonomy is earned step by step, instead of assumed on day one. And one button stops everything: a person presses it, it stops.',
    pillTags: [
      'Autonomy Dial',
      'Approval Queue',
      'Live Interactions',
      'Central Inbox',
      'Audit Trail',
    ],
    badge: 'Bank-Grade Governance',
    reverseLayout: true,
    themeColor: 'rose',
    ctaText: 'View Governance Framework',
    ctaLink: '/#security',
  },
];
