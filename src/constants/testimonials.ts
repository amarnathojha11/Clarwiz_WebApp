import type { TestimonialItem } from '../types/testimonial.types';

export interface ExtendedTestimonialItem extends TestimonialItem {
  companyLogoSvg?: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'erik-meyer',
    quote:
      "We have seen multiple AI platforms and Clarwiz just opened new possibilities of AI use-cases which can automatically escalate and get back in parallel. This is the first platform I've used where I've seen my team getting comfortable and customise AI as they need.",
    highlightWords: [
      'new possibilities of AI use-cases',
      'automatically escalate and get back in parallel',
      'customise AI as they need',
    ],
    author: 'Erik Meyer',
    role: 'Senior VP Finance',
    company: 'Blackthorn',
    companyLogoText: 'Blackthorn',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    metricsResult: '4.8x faster financial escalations',
    rating: 5,
  },
  {
    id: 'andrew-defenti',
    quote:
      'Clarwiz allowed our FP&A and operations teams to automate cross-system workflows with complete confidence. The real-time auditability and parallel execution gave us 4x the throughput without adding headcount.',
    highlightWords: [
      'automate cross-system workflows',
      'real-time auditability',
      '4x the throughput',
    ],
    author: 'Andrew De Fenti',
    role: 'FP&A Manager',
    company: 'Quantum Metric',
    companyLogoText: 'Quantum Metric',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80',
    metricsResult: 'Saved 28 hrs/week in manual reconciliation',
    rating: 5,
  },
  {
    id: 'daniel-kang',
    quote:
      'The knowledge persistence in Clarwiz is unmatched. It remembers our custom pricing exceptions, contract rules, and customer nuances across months. Our team adopted it seamlessly within days.',
    highlightWords: [
      'knowledge persistence in Clarwiz is unmatched',
      'pricing exceptions',
      'adopted it seamlessly',
    ],
    author: 'Daniel Kang',
    role: 'VP Finance',
    company: 'Allium',
    companyLogoText: 'Allium',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    metricsResult: 'Zero memory reset across 12 months',
    rating: 5,
  },
  {
    id: 'filipe-vizentim',
    quote:
      'From day one, Clarwiz felt like an autonomous extension of our finance department. It handles complex invoice reconciliations and queries across all our systems in seconds with zero hallucinations.',
    highlightWords: [
      'autonomous extension of our finance department',
      'invoice reconciliations',
      'zero hallucinations',
    ],
    author: 'Filipe Vizentim',
    role: 'Finance Manager',
    company: 'Music.AI',
    companyLogoText: 'Music.AI',
    avatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&q=80',
    metricsResult: '99.9% accuracy on ledger entries',
    rating: 5,
  },
  {
    id: 'jean-thomas',
    quote:
      'The ability to let AI agents run long-running background tasks while knowing any financial threshold requires human sign-off gives us total peace of mind at enterprise scale.',
    highlightWords: ['long-running background tasks', 'human sign-off', 'total peace of mind'],
    author: 'Jean-Thomas C.',
    role: 'VP Finance',
    company: 'parcelLab',
    companyLogoText: 'parcelLab',
    avatar:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=256&q=80',
    metricsResult: '100% compliance adherence with SOC2',
    rating: 5,
  },
];
