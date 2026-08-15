import type { MemoryTab, FeatureSearchQuery } from '../types/featureDemo.types';

// Block 1 (Memory) — category selector tabs
export const MEMORY_TABS: MemoryTab[] = [
  { id: 'prices', label: '🏷️ Prices & Exceptions' },
  { id: 'policy', label: '📜 Policies & Rules' },
  { id: 'customer', label: '👤 Customer Context' },
];

// Block 3 (Omni Search) — demo query → results toggled by "Next Prompt"
export const SEARCH_QUERIES: FeatureSearchQuery[] = [
  {
    q: 'Which orders are stuck more than three days?',
    results: [
      {
        id: 'ORD-8821',
        customer: 'Acme Corp',
        delay: '4 days',
        reason: 'Carrier customs clearance hold',
        src: 'PostgreSQL + FedEx',
      },
      {
        id: 'ORD-8849',
        customer: 'TechFlow Inc',
        delay: '3 days',
        reason: 'Wire transfer payment verification',
        src: 'Stripe + Zendesk',
      },
    ],
  },
  {
    q: 'What did we promise Acme Corp last month?',
    results: [
      {
        id: 'MEM-4091',
        customer: 'Acme Corp',
        delay: 'Net-60',
        reason: '15% discount override on Annual Plan with 99.9% SLA',
        src: 'Notion Wiki + Slack #sales',
      },
    ],
  },
];
