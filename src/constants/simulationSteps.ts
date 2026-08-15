import type { SimulationStep } from '../hooks/useWorkflowSimulation';

export const DEFAULT_SIM_STEPS: SimulationStep[] = [
  {
    id: 'step-1',
    title: 'Research market trends and competitor movements',
    agent: 'Research Agent',
    status: 'idle',
    durationMs: 1500,
    log: 'Crawled 14 competitor changelogs and analyzed pricing changes across Q3.',
    latency: '120ms',
  },
  {
    id: 'step-2',
    title: 'Synthesize competitor analysis & product gaps',
    agent: 'Synthesis Agent',
    status: 'idle',
    durationMs: 1800,
    log: 'Identified 4 feature differentiators and drafted positioning strategy document.',
    latency: '240ms',
  },
  {
    id: 'step-3',
    title: 'Generate executive briefing & slide deck',
    agent: 'Briefing Agent',
    status: 'idle',
    durationMs: 2000,
    log: 'Exported structured brief in Notion and created 8 presentation slides.',
    latency: '310ms',
  },
  {
    id: 'step-4',
    title: 'Sync updates to Slack #leadership & Notion workspace',
    agent: 'Coordinator Agent',
    status: 'idle',
    durationMs: 1600,
    log: 'Posted summary report to Slack and created linked roadmap items.',
    latency: '180ms',
  },
];
