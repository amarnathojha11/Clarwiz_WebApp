import { z } from 'zod';

// Dropdown options (single source for both the <select> and the enum validation)
export const TEAM_SIZE_OPTIONS = [
  { value: '1-20', label: '1 - 20' },
  { value: '20-50', label: '20 - 50' },
  { value: '50-200', label: '50 - 200' },
  { value: '200+', label: '200+' },
] as const;

export const USE_CASE_OPTIONS = [
  { value: 'engineering', label: 'Engineering & DevOps' },
  { value: 'sales', label: 'Sales & RevOps' },
  { value: 'support', label: 'Customer Support' },
  { value: 'operations', label: 'Operations & IT' },
] as const;

export const demoSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name'),
  email: z.email('Enter a valid work email'),
  company: z.string().trim().min(1, 'Company is required'),
  teamSize: z.enum(['1-20', '20-50', '50-200', '200+']),
  useCase: z.enum(['engineering', 'sales', 'support', 'operations']),
});

export type DemoFormValues = z.infer<typeof demoSchema>;

export const DEMO_DEFAULT_VALUES: DemoFormValues = {
  name: '',
  email: '',
  company: '',
  teamSize: '50-200',
  useCase: 'engineering',
};
