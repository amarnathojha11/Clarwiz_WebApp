import type { LucideIcon } from 'lucide-react';

export interface DocGuide {
  title: string;
  desc: string;
  icon: LucideIcon;
  href: string;
}

export interface DocsCodeSample {
  fileName: string;
  language: string;
  code: string;
}
