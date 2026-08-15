export interface WorkflowStep {
  id: string;
  agent: string;
  role: string;
  avatar: string;
  action: string;
  status: 'completed' | 'in_progress' | 'queued';
  timestamp: string;
  outputSummary?: string;
  toolUsed?: string;
}

export interface DepartmentWorkflow {
  id: string;
  name: string;
  badge: string;
  headline: string;
  description: string;
  metrics: {
    label: string;
    value: string;
    subtext: string;
  }[];
  steps: WorkflowStep[];
  outputData: {
    title: string;
    rows: { key: string; val: string; status?: string }[];
  };
}
