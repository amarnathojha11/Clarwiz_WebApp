import { Terminal, Cpu, Code, Shield } from 'lucide-react';
import type { DocGuide, DocsCodeSample } from '../types/docs.types';

export const DOC_GUIDES: DocGuide[] = [
  {
    title: 'Quickstart Guide',
    desc: 'Deploy your first Clarwiz autonomous swarm in under 5 minutes with our CLI.',
    icon: Terminal,
    href: '#quickstart',
  },
  {
    title: 'Agent Coordination Architecture',
    desc: 'Deep-dive into multi-agent task planning, peer review, and validation trees.',
    icon: Cpu,
    href: '#architecture',
  },
  {
    title: 'TypeScript & Python SDKs',
    desc: 'Complete SDK reference for custom tool calling and webhook triggers.',
    icon: Code,
    href: '#sdks',
  },
  {
    title: 'Security & Sandboxing',
    desc: 'Understanding containerized VPC isolation and Zero Data Retention.',
    icon: Shield,
    href: '#security',
  },
];

export const DOCS_CODE_SAMPLE: DocsCodeSample = {
  fileName: 'clarwiz-swarm.ts',
  language: 'Node.js & TypeScript',
  code: `import { ClarwizClient, Swarm } from '@clarwiz/sdk';

const client = new ClarwizClient({
  apiKey: process.env.CLARWIZ_API_KEY,
});

// Initialize specialized multi-agent swarm
const swarm = new Swarm({
  agents: ['planner', 'researcher', 'developer', 'verifier'],
  guardrails: {
    requireApprovalFor: ['database.write', 'stripe.charge'],
    maxExecutionBudgetMs: 30000,
  }
});

await swarm.execute({
  objective: 'Audit Q3 billing anomalies and generate executive report',
  tools: ['stripe', 'postgres', 'slack', 'notion']
});`,
};
