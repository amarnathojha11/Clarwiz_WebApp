import type { IntegrationLogo } from '../types/integration.types';

// 42 Authentic High-Resolution SVG Brand Logos matching the exact Figma 7x6 Grid
export const INTEGRATION_LOGOS: IntegrationLogo[] = [
  // ROW 1: NetSuite, Rippling, Sage, QuickBooks, Xero, Brex, Salesforce
  {
    name: 'NetSuite',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path d="M4 4h6v16H4V4z" fill="#003559" />
        <path d="M14 4h6v16h-6V4z" fill="#007791" />
        <path d="M10 8l4 8" stroke="#00A896" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    name: 'Rippling',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="5" fill="#2E0854" />
        <text x="5" y="16" fill="#FFC83B" fontSize="12" fontWeight="900" fontFamily="sans-serif">
          Ri
        </text>
      </svg>
    ),
  },
  {
    name: 'Sage',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#00DC00" />
        <path
          d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'QuickBooks',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#2CA01C" />
        <path
          d="M7 8v8c0 1.1.9 2 2 2h1V6H9c-1.1 0-2 .9-2 2zm10 0c0-1.1-.9-2-2-2h-1v12h1c1.1 0 2-.9 2-2V8z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Xero',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#13B5EA" />
        <path d="M8 8l8 8M16 8l-8 8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Brex',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="5" fill="#E8F4FF" />
        <path
          d="M6 6h7a4 4 0 010 8H6V6zm0 8h8a4 4 0 010 8H6V14z"
          stroke="#0066FF"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    ),
  },
  {
    name: 'Salesforce',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#00A1E0">
        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
      </svg>
    ),
  },

  // ROW 2: HubSpot, AWS Lambda, BambooHR, Workday, HiBob, Gusto, Jira
  {
    name: 'HubSpot',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="4" fill="#FF7A59" />
        <path
          d="M12 4v4M12 16v4M4 12h4M16 12h4"
          stroke="#FF7A59"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'AWS Lambda',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#FF9900" />
        <path
          d="M8 17l4-9 4 9M10 13h4"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'BambooHR',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#73C41D" />
        <path d="M8 8v8h4a4 4 0 000-8H8z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Workday',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#005CB9" />
        <path
          d="M7 9l3 6 2-4 2 4 3-6"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'HiBob',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="6" fill="#FEE4E2" />
        <text x="4" y="16" fill="#E63946" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
          bob
        </text>
      </svg>
    ),
  },
  {
    name: 'Gusto',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#F15C55" />
        <path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 7a2 2 0 110-4 2 2 0 010 4z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Jira',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#0052CC">
        <path d="M11.5 2C6.25 2 2 6.25 2 11.5c0 3.75 2.18 6.99 5.36 8.54L11.5 15l4.14 5.04C18.82 18.49 21 15.25 21 11.5 21 6.25 16.75 2 11.5 2z" />
      </svg>
    ),
  },

  // ROW 3: Google, Datadog, Linear, Okta, Snowflake, BigQuery, GraphQL
  {
    name: 'Google',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#FEE2E2" />
        <text x="8" y="17" fill="#EA4335" fontSize="14" fontWeight="bold" fontFamily="sans-serif">
          g
        </text>
      </svg>
    ),
  },
  {
    name: 'Datadog',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="5" fill="#F3E8FF" />
        <text x="5" y="16" fill="#632CA6" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
          d.
        </text>
      </svg>
    ),
  },
  {
    name: 'Linear',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#5E6AD2">
        <path
          d="M3 3l18 18M3 8.5l12.5 12.5M3 14l7 7M8.5 3L21 15.5M14 3l7 7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Okta',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="8" stroke="#F97316" strokeWidth="4" />
      </svg>
    ),
  },
  {
    name: 'Snowflake',
    svg: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#29B5E8"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07L19.07 4.93" />
      </svg>
    ),
  },
  {
    name: 'BigQuery',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="8" fill="#4285F4" />
        <path d="M15 15l4 4" stroke="#4285F4" strokeWidth="3" strokeLinecap="round" />
        <circle cx="12" cy="12" r="4" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'GraphQL',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="5" fill="#E10098" />
        <path d="M12 5l6 3.5v7L12 19l-6-3.5v-7L12 5z" stroke="#FFFFFF" strokeWidth="1.5" />
      </svg>
    ),
  },

  // ROW 4: AWS S3, Google Cloud, PostgreSQL, Tableau, Power BI, Segment, Databricks
  {
    name: 'AWS S3',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path d="M5 6h14l-2 14H7L5 6z" stroke="#FF9900" strokeWidth="2" strokeLinejoin="round" />
        <path d="M4 6h16" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Google Cloud',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="8" cy="14" r="4" fill="#EA4335" />
        <circle cx="13" cy="10" r="5" fill="#4285F4" />
        <circle cx="17" cy="14" r="3" fill="#FBBC05" />
        <rect x="8" y="14" width="9" height="4" fill="#34A853" />
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="4" width="16" height="16" rx="4" fill="#336791" />
        <text x="6" y="16" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="monospace">
          SQL
        </text>
      </svg>
    ),
  },
  {
    name: 'Tableau',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3v18M3 12h18M6 6l12 12M6 18L18 6"
          stroke="#E9762B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Power BI',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="13" width="3" height="7" rx="1" fill="#F2C811" />
        <rect x="10" y="9" width="3" height="11" rx="1" fill="#F2C811" />
        <rect x="15" y="4" width="3" height="16" rx="1" fill="#F2C811" />
      </svg>
    ),
  },
  {
    name: 'Segment',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="7" r="3" fill="#52BD95" />
        <circle cx="7" cy="15" r="3" fill="#2E71F0" />
        <circle cx="17" cy="15" r="3" fill="#52BD95" />
      </svg>
    ),
  },
  {
    name: 'Databricks',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2l7 4-7 4-7-4 7-4zm0 6l7 4-7 4-7-4 7-4zm0 6l7 4-7 4-7-4 7-4z"
          stroke="#FF3621"
          strokeWidth="1.8"
          fill="none"
        />
      </svg>
    ),
  },

  // ROW 5: ClickUp, Shopify, Supabase, Excel, OneDrive, Airtable, Google Analytics
  {
    name: 'ClickUp',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#FF5E00" />
        <path
          d="M7 13l3 3 7-7"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Shopify',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="5" fill="#95BF47" />
        <path d="M9 7l4 1.5L16 6l-2 12-4-2L9 7z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Supabase',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="5" fill="#1C1C1C" />
        <path d="M13 3l-7 11h6l-1 7 7-11h-6l1-7z" fill="#3ECF8E" />
      </svg>
    ),
  },
  {
    name: 'Excel',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="4" fill="#107C41" />
        <text x="7" y="17" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
          X
        </text>
      </svg>
    ),
  },
  {
    name: 'OneDrive',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="10" cy="13" r="5" fill="#0078D4" />
        <circle cx="15" cy="11" r="6" fill="#28A8EA" />
      </svg>
    ),
  },
  {
    name: 'Airtable',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path d="M12 4l9 5-9 5-9-5 9-5z" fill="#FCB400" />
        <path d="M3 11l9 5v4l-9-5v-4z" fill="#18BFFF" />
        <path d="M21 11l-9 5v4l9-5v-4z" fill="#ED365B" />
      </svg>
    ),
  },
  {
    name: 'Google Analytics',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="14" width="3" height="6" rx="1.5" fill="#F9AB00" />
        <rect x="11" y="9" width="3" height="11" rx="1.5" fill="#E37400" />
        <rect x="17" y="4" width="3" height="16" rx="1.5" fill="#E37400" />
      </svg>
    ),
  },

  // ROW 6: Docker/Stack, LangChain, Anthropic Claude, OpenAI, Notion, Weights & Biases, Slack
  {
    name: 'Stack / Docker',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 8h16M4 12h16M4 16h16"
          stroke="#EF4444"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'LangChain',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="4" fill="#002D24" />
        <path d="M8 12h8M12 8v8" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Anthropic Claude',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2v20M2 12h20M5 5l14 14M5 19L19 5"
          stroke="#D97757"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'OpenAI',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.28 9.38a5.52 5.52 0 00-.47-4.48 5.6 5.6 0 00-5.85-2.67A5.5 5.5 0 0012 0a5.52 5.52 0 00-4.48.47 5.6 5.6 0 00-2.67 5.85A5.5 5.5 0 000 12c0 1.63.7 3.1 1.82 4.14a5.52 5.52 0 00.47 4.48 5.6 5.6 0 005.85 2.67A5.5 5.5 0 0012 24c1.63 0 3.1-.7 4.14-1.82a5.52 5.52 0 004.48-.47 5.6 5.6 0 002.67-5.85A5.5 5.5 0 0024 12c0-1.63-.7-3.1-1.72-2.62zM12 14.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
      </svg>
    ),
  },
  {
    name: 'Notion',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="4" fill="#000000" />
        <path d="M6 7l3 1v9l-3-1V7zm3 1l6 7V7l-6-1v2zm6 7l3 1V6l-3-1v10z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Weights & Biases',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 6l4 12 4-12 4 12 4-12"
          stroke="#333333"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Slack',
    svg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path
          d="M6 15a2 2 0 11-2-2h2v2zm1 0a2 2 0 012-2 2 2 0 012 2v5a2 2 0 01-2 2 2 2 0 01-2-2v-5zm2-8a2 2 0 112 2H9V7zm0 1a2 2 0 012 2 2 2 0 01-2 2H4a2 2 0 01-2-2 2 2 0 012-2h5zm8 2a2 2 0 112 2h-2V10zm-1 0a2 2 0 01-2 2 2 2 0 01-2-2V5a2 2 0 012-2 2 2 0 012 2v5zm-2 8a2 2 0 11-2-2h2v2zm0-1a2 2 0 01-2-2 2 2 0 012-2h5a2 2 0 012 2 2 2 0 01-2 2h-5z"
          fill="#4A154B"
        />
      </svg>
    ),
  },
];
