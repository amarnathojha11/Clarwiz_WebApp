import type { MetricStatItem } from '../types/common.types';

export const STATS_DATA: MetricStatItem[] = [
  {
    id: 'stat-speed',
    value: '10x',
    label: 'Faster Execution',
    description:
      'Compress multi-day cross-functional tasks into minutes with parallel swarm agents.',
    trend: '+900% vs human workflows',
    iconName: 'Zap',
  },
  {
    id: 'stat-accuracy',
    value: '99.4%',
    label: 'Task Accuracy',
    description:
      'Deterministic tool-calling framework with human-in-the-loop validation checkpoints.',
    trend: '< 0.06% error rate',
    iconName: 'CheckCircle2',
  },
  {
    id: 'stat-tasks',
    value: '500k+',
    label: 'Tasks Automated Monthly',
    description: 'Trusted by hyper-growth engineering, ops, and sales organizations worldwide.',
    trend: 'Across 45+ countries',
    iconName: 'Cpu',
  },
  {
    id: 'stat-rating',
    value: '4.9/5',
    label: 'Customer Satisfaction',
    description: 'Highest rated autonomous AI workforce operating system on G2 and Capterra.',
    trend: '1,200+ enterprise reviews',
    iconName: 'Star',
  },
];
