import type { ReactNode } from 'react';

export interface IntegrationLogo {
  name: string;
  svg: ReactNode;
}

export type IntegrationCategory =
  'all' | 'engineering' | 'productivity' | 'crm' | 'communication' | 'data' | 'security';

export interface IntegrationTool {
  id: string;
  name: string;
  category: IntegrationCategory;
  description: string;
  badge?: string;
  iconBg: string;
  iconColor: string;
  iconName: string;
  popular?: boolean;
}
