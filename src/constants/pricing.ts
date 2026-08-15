import type { PricingPlan } from '../types/pricing.types';

export const DEFAULT_SELECTED_PLAN = 'Professional Swarm';

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Starter Swarm',
    monthlyPrice: '$129',
    annualPrice: '$99',
    period: '/ agent / mo',
    desc: 'Everything you need to automate core engineering and ops workflows.',
    features: [
      'Up to 3 Autonomous Agents',
      '10,000 monthly tool executions',
      'Standard LLM Reasoning (DeepThink)',
      'Slack & GitHub Integrations',
      'Community & Email Support',
      'Standard SOC-2 Compliant Vault',
    ],
    isPopular: false,
    ctaText: 'Book a demo',
    ctaVariant: 'outline',
  },
  {
    name: 'Professional Swarm',
    monthlyPrice: '$299',
    annualPrice: '$249',
    period: '/ agent / mo',
    desc: 'Full multi-agent swarms with human-in-the-loop guardrails and custom connectors.',
    features: [
      'Unlimited Autonomous Agents',
      '100,000 monthly tool executions',
      'Advanced Multi-Agent Reasoning Swarm',
      'All 100+ Stack Integrations',
      'Human-in-the-Loop Approval Gates',
      'Private Organizational Knowledge Graph',
      'Priority 24/7 Slack Support',
    ],
    isPopular: true,
    ctaText: 'Book a demo',
    ctaVariant: 'primary',
  },
  {
    name: 'Enterprise Dedicated',
    monthlyPrice: 'Custom',
    annualPrice: 'Custom',
    period: 'tailored annual contract',
    desc: 'Dedicated VPC isolation, custom fine-tuned models, and bespoke integrations.',
    features: [
      'Dedicated VPC / On-Premise Deployment',
      'Unlimited tool executions & agents',
      'Bring-Your-Own-LLM & Custom Models',
      'Zero Data Retention Guarantee',
      'Custom SSO & SCIM Provisioning',
      'Dedicated Solutions Architect & SLA',
      'Custom Legal NDA & SOC-2 Reports',
    ],
    isPopular: false,
    ctaText: 'Contact Enterprise Sales',
    ctaVariant: 'dark',
  },
];
