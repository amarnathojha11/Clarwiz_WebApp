import type { SecurityFeatureItem } from '../types/common.types';

export const SECURITY_FEATURES: SecurityFeatureItem[] = [
  {
    id: 'soc2',
    title: 'SOC-2 Type II & HIPAA Certified',
    description:
      'Rigorously audited by third-party security firms. We maintain continuous compliance monitoring and adhere to highest industry benchmarks.',
    badge: 'Certified',
    iconName: 'ShieldAlert',
    details: [
      'Continuous daily penetration tests',
      'End-to-end encryption with AES-256 and TLS 1.3',
      'Immutable audit trails exportable to SIEM',
    ],
  },
  {
    id: 'data-privacy',
    title: 'Zero LLM Data Retention Guarantee',
    description:
      'Your company data is never used to train foundation models. Private models run in isolated multi-tenant environments with enterprise encryption keys.',
    badge: 'Zero Retention',
    iconName: 'Lock',
    details: [
      'Customer-managed encryption keys (BYOK)',
      'Strict VPC data isolation per customer',
      'Automated PII anonymization before processing',
    ],
  },
  {
    id: 'rbac-sso',
    title: 'Enterprise SSO & Role-Based Access',
    description:
      'Seamless integration with Okta, Azure AD, and Google Workspace with granular RBAC permissions per team, agent, and tool connector.',
    badge: 'Enterprise Auth',
    iconName: 'KeyRound',
    details: [
      'SAML 2.0 and SCIM 2.0 user lifecycle syncing',
      'Least-privilege API scope enforcement',
      'Time-based temporary permission elevations',
    ],
  },
];

export const TRUST_BADGES = [
  { label: 'SOC-2 Type II', subtitle: 'Certified Compliance' },
  { label: 'ISO 27001', subtitle: 'Information Security' },
  { label: 'HIPAA Ready', subtitle: 'Protected Health Data' },
  { label: 'GDPR & CCPA', subtitle: 'Strict Privacy Standard' },
];
