import type { DepartmentWorkflow } from '../types/workflow.types';

export interface UseCaseItem {
  id: string;
  name: string;
  badge: string;
  headline: string;
  description: string;
  customerName: string;
  customerCompany: string;
  channel: string;
  channelIcon: string;
  inboundMessage: string;
  extractedSignals: { label: string; value: string; verified?: boolean }[];
  steps: {
    agent: string;
    role: string;
    action: string;
    system: string;
    latency: string;
    status: 'completed' | 'running' | 'verified';
  }[];
  metrics: {
    label: string;
    value: string;
    subtext: string;
  }[];
  outputPreview: {
    title: string;
    content: string;
    actionDone: string;
  };
}

export const USE_CASES_DATA: UseCaseItem[] = [
  {
    id: 'lead-qualification',
    name: 'Lead Qualification',
    badge: 'Sales & Inbound',
    headline: 'Instant ICP enrichment, qualification scoring, and executive calendar booking',
    description:
      'When an enterprise lead lands on your site or web form, Clarwiz enriches firmographics via Clearbit & LinkedIn, scores ICP fit, and books the right AE in under 60 seconds.',
    customerName: 'Marcus Vance',
    customerCompany: 'ScaleFlow Technologies ($65M ARR)',
    channel: 'Inbound Webhook · Demo Request',
    channelIcon: '⚡',
    inboundMessage:
      'Evaluating AI workforce orchestration for our 350-engineer ops and billing team. Need SOC-2 compliance, custom SSO, and native Salesforce sync.',
    extractedSignals: [
      { label: 'ICP Match', value: 'Tier 1 Enterprise (99%)', verified: true },
      { label: 'Decision Maker', value: 'VP Operations & Eng', verified: true },
      { label: 'Estimated Budget', value: '$75k – $120k / yr', verified: true },
      { label: 'Urgency', value: 'Q3 Implementation', verified: true },
    ],
    steps: [
      {
        agent: 'Clarwiz Scout',
        role: 'Firmographic Enrichment',
        action: 'Ingested Clearbit & LinkedIn data: 350 employees, Series C funded, US-West HQ.',
        system: 'Clearbit API',
        latency: '80ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Qualifier',
        role: 'ICP Scoring Engine',
        action:
          'Verified SOC-2 requirements match and scored lead 98/100 against ideal enterprise criteria.',
        system: 'Knowledge Core',
        latency: '140ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz CRM Sync',
        role: 'Salesforce Pipeline',
        action:
          'Created Opportunity #OPP-9921 with enriched context brief and assigned to Strategic AE.',
        system: 'Salesforce CRM',
        latency: '310ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Concierge',
        role: 'Calendar Orchestrator',
        action:
          'Dispatched personalized VIP calendar booking link tailored to Marcus Vance timezone (PST).',
        system: 'Google Calendar & Email',
        latency: '420ms',
        status: 'verified',
      },
    ],
    metrics: [
      { label: 'Response Time', value: '42s', subtext: 'Down from 4.5 hours' },
      { label: 'Qualification Accuracy', value: '99.8%', subtext: 'Zero manual sorting' },
      { label: 'Pipeline Velocity', value: '+380%', subtext: 'Instant AE routing' },
    ],
    outputPreview: {
      title: 'Qualified Opportunity #OPP-9921',
      content:
        'ScaleFlow Technologies ($65M ARR) · 350 Users · SOC-2 Required · Demo Scheduled: Tomorrow at 2:00 PM PST',
      actionDone: 'Synced to Salesforce + Slack #sales-wins',
    },
  },
  {
    id: 'quote-followups',
    name: 'Quote Follow-ups',
    badge: 'Deal Acceleration',
    headline: 'High-context automated quote follow-ups that address objections and close deals',
    description:
      'Clarwiz tracks when enterprise quotes are opened, identifies hesitation on pricing or payment terms, and drafts hyper-personalized responses citing past negotiated exceptions.',
    customerName: 'Elena Rostova',
    customerCompany: 'Apex Logistics Corp',
    channel: 'DocuSign Telemetry & Email',
    channelIcon: '📄',
    inboundMessage:
      'Reviewing the $48,000 annual contract proposal. Finance has questions regarding Net-60 terms and multi-seat discount.',
    extractedSignals: [
      { label: 'Proposal Status', value: 'Opened 4 Times', verified: true },
      { label: 'Key Friction', value: 'Net-60 vs Net-30 Terms', verified: true },
      { label: 'Contract Value', value: '$48,000 / yr', verified: true },
      { label: 'Decision Stage', value: 'Finance Approval Gate', verified: true },
    ],
    steps: [
      {
        agent: 'Clarwiz Telemetry',
        role: 'Document Tracker',
        action:
          'Detected CFO spent 4.2 mins reviewing Section 4 (Payment Terms & SLA commitments).',
        system: 'DocuSign API',
        latency: '45ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Memory',
        role: 'Ambient Contract Store',
        action:
          'Retrieved approved exception rule: Net-60 is pre-authorized for accounts above $40k ARR.',
        system: 'Memory Graph',
        latency: '110ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Dealmaker',
        role: 'Proposal Assistant',
        action:
          'Drafted tailored response addressing CFO concerns with pre-approved Net-60 addendum attached.',
        system: 'Email & CRM',
        latency: '290ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Notifier',
        role: 'Internal Coordination',
        action:
          'Pushed 1-click approval notification to Slack #sales-executives for final sign-off.',
        system: 'Slack Bot',
        latency: '380ms',
        status: 'verified',
      },
    ],
    metrics: [
      { label: 'Quote Close Rate', value: '+42%', subtext: 'Reduced stalling' },
      { label: 'Objection Latency', value: '0 mins', subtext: 'Contextual answers' },
      { label: 'Ghosting Reduced', value: '86%', subtext: 'High-touch nurture' },
    ],
    outputPreview: {
      title: 'Quote Addendum #QT-4091',
      content:
        'Apex Logistics ($48k) · Net-60 Terms Approved · Multi-Seat Discount Applied · Ready for Signature',
      actionDone: 'Sent to Elena Rostova with CC to Account Executive',
    },
  },
  {
    id: 'presales-answers',
    name: 'Pre-Sales Answers',
    badge: 'Technical Sales',
    headline:
      'Instant verified technical answers with source citations from your docs and codebase',
    description:
      'Prospects ask demanding technical, security, and architectural questions. Clarwiz grounds every answer in your actual API schemas, SOC-2 reports, and documentation with 100% accuracy.',
    customerName: 'David Chen (CTO)',
    customerCompany: 'FinTech Cloud Networks',
    channel: 'Shared Slack Connect Channel',
    channelIcon: '💬',
    inboundMessage:
      'Do you support EU data residency in Frankfurt (eu-central-1), HIPAA compliance, and custom rate limits for high-volume webhook endpoints?',
    extractedSignals: [
      { label: 'Data Residency', value: 'Frankfurt (eu-central-1)', verified: true },
      { label: 'Compliance Scope', value: 'SOC-2 Type II + HIPAA', verified: true },
      { label: 'Throughput Need', value: '10,000 req / min', verified: true },
      { label: 'Source Links', value: '3 Security Docs Cited', verified: true },
    ],
    steps: [
      {
        agent: 'Clarwiz Reader',
        role: 'Semantic Retriever',
        action:
          'Retrieved EU infrastructure architecture doc and AWS KMS encryption specification.',
        system: 'Notion Wiki & GitHub',
        latency: '60ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Verifier',
        role: 'Citation Checker',
        action:
          'Cross-checked compliance assertions against latest 2025 SOC-2 and HIPAA audit certificates.',
        system: 'Vanta Compliance API',
        latency: '150ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Architect',
        role: 'Technical Writer',
        action:
          'Generated comprehensive markdown breakdown with exact architectural diagrams and endpoint limits.',
        system: 'Knowledge Graph',
        latency: '340ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Messenger',
        role: 'Slack Delivery',
        action:
          'Delivered verified answer in Slack thread with direct links to downloadable audit reports.',
        system: 'Slack Connect',
        latency: '410ms',
        status: 'verified',
      },
    ],
    metrics: [
      { label: 'Time to Answer', value: '28s', subtext: 'Instant technical credibility' },
      { label: 'Hallucination Rate', value: '0.00%', subtext: 'Exact source citations' },
      { label: 'Dev Effort Saved', value: '18 hrs/wk', subtext: 'Zero SE interrupts' },
    ],
    outputPreview: {
      title: 'Verified Technical Response #TECH-881',
      content:
        'Frankfurt Data Residency: Supported · HIPAA BAA Available · Webhook Throughput: 10,000 req/min with dedicated egress IP',
      actionDone: 'Posted in Slack #clarwiz-fintech-eval',
    },
  },
  {
    id: 'order-processing',
    name: 'Order Processing',
    badge: 'Operations & ERP',
    headline: 'Autonomous multi-system order fulfillment, inventory verification, and invoice sync',
    description:
      'From purchase order to warehouse fulfillment and accounting reconciliation. Clarwiz coordinates ERPs, payment gateways, and inventory databases in real time.',
    customerName: 'Sarah Lin',
    customerCompany: 'Global Retail Systems',
    channel: 'EDI / ERP Webhook · PO #99402',
    channelIcon: '📦',
    inboundMessage:
      'Purchase Order #99402 received: 450x Clarwiz Edge Gateway hardware units for Seattle & Chicago distribution hubs.',
    extractedSignals: [
      { label: 'PO Value', value: '$135,000.00 USD', verified: true },
      { label: 'Inventory Check', value: 'Seattle: 300 · Chicago: 150', verified: true },
      { label: 'Credit Clearance', value: 'Auto-Approved (Stripe)', verified: true },
      { label: 'Fulfillment SLA', value: 'Same-Day Dispatch', verified: true },
    ],
    steps: [
      {
        agent: 'Clarwiz ERP Sync',
        role: 'Inventory Check',
        action: 'Queried SAP ERP inventory: 450 units available across Seattle and Chicago depots.',
        system: 'SAP S/4HANA',
        latency: '95ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Cashier',
        role: 'Payment & Invoicing',
        action:
          'Generated tax-compliant invoice #INV-88301 and registered payment wire authorization in Stripe.',
        system: 'Stripe Billing',
        latency: '180ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Dispatcher',
        role: 'Warehouse Orchestrator',
        action:
          'Reserved stock units and generated packing manifests for warehouse logistics team.',
        system: 'Manhattan WMS',
        latency: '330ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Audit',
        role: 'Audit Log Recorder',
        action:
          'Wrote immutable audit receipt to PostgreSQL ledger and notified customer operations team.',
        system: 'PostgreSQL & Email',
        latency: '450ms',
        status: 'verified',
      },
    ],
    metrics: [
      { label: 'Processing Speed', value: '1.4 mins', subtext: 'Down from 2 business days' },
      { label: 'Manual Data Entry', value: '0 hrs', subtext: '100% automated flow' },
      { label: 'Order Accuracy', value: '100%', subtext: 'Zero inventory mismatch' },
    ],
    outputPreview: {
      title: 'Fulfillment Order #ORD-99402',
      content:
        '450 Units Reserved · Invoice #INV-88301 Sent ($135,000.00) · Dispatched to Warehouse Queue for 2:00 PM Pickup',
      actionDone: 'Synced with SAP ERP & Stripe Billing',
    },
  },
  {
    id: 'delivery-issues',
    name: 'Delivery Issues',
    badge: 'Logistics & Support',
    headline: 'Proactive carrier delay detection, automated rerouting, and customer notifications',
    description:
      'Clarwiz monitors live courier webhooks 24/7. When a customs hold, route exception, or delay is detected, it auto-resolves the bottleneck and updates the customer before they have to ask.',
    customerName: 'Thomas Wright',
    customerCompany: 'Apex Industrial Parts',
    channel: 'FedEx Freight Webhook · Tracking #FX-88192',
    channelIcon: '🚚',
    inboundMessage:
      'FedEx Webhook Alert: Pallet Shipment #FX-88192 held at Frankfurt Logistics Hub due to customs paperwork update.',
    extractedSignals: [
      { label: 'Carrier Hold', value: 'Frankfurt Hub (Customs)', verified: true },
      { label: 'SLA Risk', value: 'Guaranteed 24-hr Delivery', verified: true },
      { label: 'Required Action', value: 'Attach Form EU-849', verified: true },
      { label: 'Customer Notified', value: 'Proactive Alert Sent', verified: true },
    ],
    steps: [
      {
        agent: 'Clarwiz Sentinel',
        role: 'Carrier Telemetry',
        action: 'Detected FedEx customs exception status on high-priority delivery #FX-88192.',
        system: 'FedEx Freight API',
        latency: '70ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Resolver',
        role: 'Document Dispatch',
        action:
          'Retrieved verified EU customs declaration certificate and auto-transmitted to FedEx broker API.',
        system: 'Customs Portal',
        latency: '190ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Scheduler',
        role: 'ETA Recalculation',
        action:
          'Secured express priority clearance slot; updated delivery ETA to today at 4:30 PM CET.',
        system: 'Logistics Core',
        latency: '310ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Messenger',
        role: 'Proactive Communication',
        action: 'Sent branded SMS & email update with live GPS tracking link to Thomas Wright.',
        system: 'Twilio & SendGrid',
        latency: '400ms',
        status: 'verified',
      },
    ],
    metrics: [
      { label: 'Resolution Speed', value: '8 mins', subtext: 'Automated clearance' },
      { label: 'Proactive Outreach', value: '100%', subtext: 'Before customer notices' },
      { label: 'Customer CSAT', value: '4.95 / 5', subtext: 'Zero anxiety delivery' },
    ],
    outputPreview: {
      title: 'Customs Clearance Resolved #FX-88192',
      content:
        'Tariff Certificate Transmitted · Hold Cleared in 8 mins · Guaranteed Delivery: Today 4:30 PM CET',
      actionDone: 'Sent proactive status update to Thomas Wright',
    },
  },
  {
    id: 'support-resolution',
    name: 'Support Resolution',
    badge: 'Customer Care',
    headline:
      'End-to-end customer support resolution that investigates data, refunds, and closes tickets',
    description:
      "Clarwiz doesn't just summarize tickets. It queries your billing databases, executes authorized credit adjustments, verifies against policy rules, and closes the loop with the customer.",
    customerName: 'Rebecca Ross',
    customerCompany: 'NextWave Digital',
    channel: 'Zendesk Ticket #ZD-4921',
    channelIcon: '🎧',
    inboundMessage:
      'We were billed for 5 extra seats after our team downsizing last Tuesday. Please adjust our monthly invoice.',
    extractedSignals: [
      { label: 'Plan Tier', value: 'Enterprise Scale ($12k/mo)', verified: true },
      { label: 'Seat Difference', value: '5 Seats Downsized', verified: true },
      { label: 'Credit Calculated', value: '$345.00 Pro-rated Credit', verified: true },
      { label: 'Policy Check', value: 'Rule #POL-401 Verified', verified: true },
    ],
    steps: [
      {
        agent: 'Clarwiz Auditor',
        role: 'Account History Audit',
        action: 'Queried audit logs: 5 seats deactivated on Tuesday at 2:15 PM UTC.',
        system: 'User Database',
        latency: '65ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Policy Engine',
        role: 'Proration Calculator',
        action: 'Calculated pro-rated credit of $345.00 under enterprise terms #POL-401.',
        system: 'Billing Engine',
        latency: '140ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Financial Exec',
        role: 'Stripe Credit Issuer',
        action: 'Applied $345.00 balance credit to NextWave Digital customer account in Stripe.',
        system: 'Stripe API',
        latency: '290ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Zendesk Rep',
        role: 'Ticket Resolution',
        action: 'Replied to Rebecca with transparent credit breakdown receipt and resolved ticket.',
        system: 'Zendesk API',
        latency: '390ms',
        status: 'verified',
      },
    ],
    metrics: [
      { label: 'First Contact Resolution', value: '94%', subtext: 'No back-and-forth' },
      { label: 'Resolution Time', value: '1.8 mins', subtext: 'Down from 6.4 hours' },
      { label: 'Escalations Reduced', value: '-88%', subtext: 'Human-in-loop backup' },
    ],
    outputPreview: {
      title: 'Resolved Ticket #ZD-4921',
      content:
        '$345.00 Credit Applied to Next Invoice · 5 Inactive Seats Removed · Receipt Generated',
      actionDone: 'Closed ticket in Zendesk & updated Stripe customer balance',
    },
  },
  {
    id: 'abandoned-cart',
    name: 'Abandoned Cart Recovery',
    badge: 'Revenue Recovery',
    headline:
      'Smart recovery journeys that understand hesitation, offer net terms, and salvage revenue',
    description:
      'When high-value enterprise shoppers abandon checkout, Clarwiz analyzes their hesitation points (e.g. procurement requirements vs credit cards) and triggers personalized recovery workflows.',
    customerName: 'Jordan Reed',
    customerCompany: 'HyperScale Systems',
    channel: 'Shopify / Stripe Checkout Webhook',
    channelIcon: '🛒',
    inboundMessage:
      'Checkout Abandoned at Step 3 (Payment): Enterprise Annual License ($18,000.00/yr). High intent (3 team members invited).',
    extractedSignals: [
      { label: 'Cart Value', value: '$18,000.00 / yr', verified: true },
      { label: 'Hesitation Point', value: 'No Purchase Order Option', verified: true },
      { label: 'Buyer Authority', value: 'VP Infrastructure', verified: true },
      { label: 'Recovery Strategy', value: '1-Click Net-30 PO Link', verified: true },
    ],
    steps: [
      {
        agent: 'Clarwiz Telemetry',
        role: 'Behavioral Analyzer',
        action: 'Detected visitor tried clicking "Invoice / PO" twice before closing checkout tab.',
        system: 'Segment & Stripe',
        latency: '55ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Memory',
        role: 'Pricing Rules',
        action:
          'Generated customized Net-30 PO purchase checkout link with pre-filled company tax ID.',
        system: 'Billing Engine',
        latency: '170ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Copywriter',
        role: 'Personalized Email',
        action:
          'Drafted tailored executive email: "Need an invoice for procurement? Here is your 1-click PO link."',
        system: 'Customer.io',
        latency: '310ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Sales Bridge',
        role: 'Slack Alert',
        action:
          'Notified assigned account executive with buyer company background and recovery link.',
        system: 'Slack #revops',
        latency: '390ms',
        status: 'verified',
      },
    ],
    metrics: [
      { label: 'Recovery Rate', value: '34%', subtext: 'For enterprise carts' },
      { label: 'Recovered Pipeline', value: '$340k/mo', subtext: 'High-ticket deals' },
      { label: 'Outreach Latency', value: '4 mins', subtext: 'Optimal conversion window' },
    ],
    outputPreview: {
      title: 'Recovered Checkout #REC-8840',
      content: 'Net-30 Invoice Link Sent to Jordan Reed · PO Generated · Deal Value: $18,000.00',
      actionDone: 'Synced with HubSpot Deals & Stripe Checkout',
    },
  },
  {
    id: 'renewals',
    name: 'Renewals',
    badge: 'Customer Retention',
    headline:
      'Proactive usage ROI reports, automated contract renewals, and seamless seat expansion',
    description:
      'Clarwiz monitors customer contract expiration dates, analyzes their usage data (tasks completed, hours saved), compiles an Executive Business Review (EBR), and prepares renewal contracts.',
    customerName: 'Claire Duhamel',
    customerCompany: 'Quantum Data Corp ($96,000 ARR)',
    channel: 'Contract Lifecycle Manager · 45 Days to Renewal',
    channelIcon: '🔄',
    inboundMessage:
      'Annual Enterprise Contract Renewal approaching in 45 days. Account Health Score: 9.8 / 10 · Usage: 140% of seat capacity.',
    extractedSignals: [
      { label: 'Renewal ARR', value: '$96,000.00 / yr', verified: true },
      { label: 'Platform ROI', value: '1,840 Hours Saved (Yr 1)', verified: true },
      { label: 'Seat Utilization', value: '140% (Expansion Ready)', verified: true },
      { label: 'Health Score', value: '9.8 / 10 (Champion Active)', verified: true },
    ],
    steps: [
      {
        agent: 'Clarwiz Telemetry',
        role: 'ROI Impact Synthesizer',
        action:
          'Calculated 12-month metrics: 42,000 tasks executed, 1,840 engineer hours saved ($240k ROI).',
        system: 'Telemetry DB',
        latency: '85ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Designer',
        role: 'EBR Report Generator',
        action:
          'Generated branded PDF Executive Business Review showcasing annual team efficiency gains.',
        system: 'PDF Renderer',
        latency: '220ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Dealmaker',
        role: 'Renewal Contract Builder',
        action:
          'Created renewal proposal with +30 seat expansion bundle and 15% multi-year price lock.',
        system: 'Salesforce & DocuSign',
        latency: '340ms',
        status: 'completed',
      },
      {
        agent: 'Clarwiz Success Rep',
        role: 'Customer Outreach',
        action:
          'Prepared personalized renewal outreach email and briefed VP Customer Success in Slack.',
        system: 'Slack #cs-renewals',
        latency: '430ms',
        status: 'verified',
      },
    ],
    metrics: [
      { label: 'Net Retention Rate', value: '134%', subtext: 'Expansion-driven growth' },
      { label: 'Renewal Automation', value: '92%', subtext: 'On-time renewal closes' },
      { label: 'EBR Generation', value: 'Instant', subtext: 'Zero manual slide making' },
    ],
    outputPreview: {
      title: 'Renewal Package #RNW-4091',
      content:
        'Quantum Data Corp ($96k -> $124k Expansion) · 1,840 Hours Saved Report Attached · Multi-Year Lock',
      actionDone: 'Sent to Claire Duhamel with CC to Success Director',
    },
  },
];

export const DEPARTMENT_WORKFLOWS: DepartmentWorkflow[] = [
  {
    id: 'engineering',
    name: 'Engineering',
    badge: 'DevOps & Code',
    headline: 'Autonomous Bug Triage, PR Code Reviews, and On-Call Runbooks',
    description:
      'Clarwiz engineering agents ingest Sentry alerts, trace stacktraces across repositories, write reproduction tests, create fix PRs, and ping reviewers in Slack.',
    metrics: [
      { label: 'Mean Time to Resolution', value: '-74%', subtext: 'From 4.2h down to 38 mins' },
      {
        label: 'PR Review Turnaround',
        value: '4.8x',
        subtext: 'Instant automated lint & security checks',
      },
      { label: 'Flaky Test Reduction', value: '92%', subtext: 'Self-healing regression suites' },
    ],
    steps: [
      {
        id: 'eng-1',
        agent: 'Clarwiz Sentinel',
        role: 'Telemetry Agent',
        avatar: '🛡️',
        action: 'Ingested Sentry error alert #4928: "TypeError in BillingCheckout.tsx:288"',
        status: 'completed',
        timestamp: '10:42:01 AM',
        toolUsed: 'Sentry API',
        outputSummary: 'Captured stack trace and user session context from production payload',
      },
      {
        id: 'eng-2',
        agent: 'Clarwiz Coder',
        role: 'Core Software Agent',
        avatar: '⚡',
        action:
          'Cloned repo `clarwiz-core`, pinpointed null pointer bug and drafted fix + Jest test',
        status: 'completed',
        timestamp: '10:42:19 AM',
        toolUsed: 'GitHub & AST Parser',
        outputSummary:
          'Added optional chaining & test assertion covering edge-case currency formatting',
      },
      {
        id: 'eng-3',
        agent: 'Clarwiz Verifier',
        role: 'QA & Safety Agent',
        avatar: '🔍',
        action: 'Executed CI test suite in isolated Docker container. 148/148 tests passed.',
        status: 'completed',
        timestamp: '10:43:04 AM',
        toolUsed: 'GitHub Actions Runner',
        outputSummary: 'All unit and regression checks green (0 failures, 0 regressions)',
      },
      {
        id: 'eng-4',
        agent: 'Clarwiz Messenger',
        role: 'Coordination Agent',
        avatar: '💬',
        action: 'Opened PR #1142 with full reproduction notes & notified @alex on Slack',
        status: 'completed',
        timestamp: '10:43:28 AM',
        toolUsed: 'Slack Bot & GitHub PR',
        outputSummary: 'Ready for 1-click human merge review',
      },
    ],
    outputData: {
      title: 'Resolved Pull Request #1142',
      rows: [
        { key: 'Target File', val: 'src/services/billing/checkout.ts' },
        { key: 'Lines Changed', val: '+14 / -4 lines' },
        { key: 'Confidence Score', val: '99.8%', status: 'high' },
        { key: 'Action Status', val: 'Awaiting Human Merge', status: 'pending' },
      ],
    },
  },
  {
    id: 'sales',
    name: 'Sales & RevOps',
    badge: 'Pipeline Acceleration',
    headline: 'High-Intent Inbound Lead Enrichment and Automated Deal Orchestration',
    description:
      'Clarwiz scans enterprise signups, pulls funding and tech stack data via Clearbit and LinkedIn, drafts personalized proposals, and logs deals to Salesforce.',
    metrics: [
      { label: 'Lead Response Time', value: '< 90s', subtext: 'Instant qualified follow-ups' },
      { label: 'Outbound Meeting Rate', value: '+340%', subtext: 'Hyper-personalized context' },
      { label: 'CRM Hygiene Accuracy', value: '99.9%', subtext: 'Zero manual data entry' },
    ],
    steps: [
      {
        id: 'sales-1',
        agent: 'Clarwiz Scout',
        role: 'Enrichment Agent',
        avatar: '🎯',
        action: 'Detected enterprise signup: CTO @ CloudScale ($80M ARR, 450 employees)',
        status: 'completed',
        timestamp: '11:15:02 AM',
        toolUsed: 'Salesforce & Clearbit',
        outputSummary: 'Identified key decision makers and active cloud infrastructure tech stack',
      },
      {
        id: 'sales-2',
        agent: 'Clarwiz Dealmaker',
        role: 'Proposal Agent',
        avatar: '📈',
        action: 'Synthesized customized ROI calculation and enterprise pitch deck PDF',
        status: 'completed',
        timestamp: '11:15:22 AM',
        toolUsed: 'Google Slides & DocuSign',
        outputSummary: 'Estimated $240,000/yr operational savings tailored for their tech stack',
      },
      {
        id: 'sales-3',
        agent: 'Clarwiz SDR',
        role: 'Outreach Agent',
        avatar: '✉️',
        action: 'Drafted tailored executive email with Calendly VIP booking link',
        status: 'completed',
        timestamp: '11:15:45 AM',
        toolUsed: 'Gmail & HubSpot',
        outputSummary: 'Passed brand safety check. Scheduled for optimal timezone delivery.',
      },
    ],
    outputData: {
      title: 'Salesforce Opportunity #OPP-8921',
      rows: [
        { key: 'Account', val: 'CloudScale Technologies Inc.' },
        { key: 'Estimated ACV', val: '$96,000 / year' },
        { key: 'Buying Stage', val: 'Executive Briefing Scheduled', status: 'high' },
        { key: 'Enrichment Score', val: 'Tier 1 Enterprise (Top 1%)' },
      ],
    },
  },
  {
    id: 'marketing',
    name: 'Marketing',
    badge: 'Growth Engine',
    headline: 'Continuous Competitive Intelligence and Multi-Channel Campaigns',
    description:
      'Clarwiz monitors competitor pricing changes, product releases, and SEO shifts, generating ready-to-publish briefs, copy variations, and social assets.',
    metrics: [
      { label: 'Content Velocity', value: '12x', subtext: 'From idea to publishing in hours' },
      { label: 'Organic Traffic Lift', value: '+185%', subtext: 'Real-time programmatic SEO' },
      {
        label: 'Competitive Alert Speed',
        value: '15 mins',
        subtext: 'Instant market intelligence',
      },
    ],
    steps: [
      {
        id: 'mkt-1',
        agent: 'Clarwiz Radar',
        role: 'Market Intel Agent',
        avatar: '📡',
        action: 'Detected competitor pricing update and feature launch on Changelog',
        status: 'completed',
        timestamp: '09:00:12 AM',
        toolUsed: 'Web Scraper & Diff Engine',
        outputSummary:
          'Competitor X increased enterprise tier by 20% and deprecated custom webhooks',
      },
      {
        id: 'mkt-2',
        agent: 'Clarwiz Scribe',
        role: 'Content Strategist',
        avatar: '✍️',
        action: 'Drafted comparative landing page & LinkedIn thought-leadership breakdown',
        status: 'completed',
        timestamp: '09:02:40 AM',
        toolUsed: 'Notion & Figma API',
        outputSummary: 'Generated SEO-optimized migration guide + high-converting CTA banners',
      },
      {
        id: 'mkt-3',
        agent: 'Clarwiz Growth',
        role: 'Campaign Agent',
        avatar: '🚀',
        action: 'Queued targeted LinkedIn Ad campaign and notified product marketing team',
        status: 'completed',
        timestamp: '09:04:10 AM',
        toolUsed: 'LinkedIn Marketing API',
        outputSummary:
          'Targeting 14,000 active users of Competitor X with tailored migration offer',
      },
    ],
    outputData: {
      title: 'Campaign: Competitor X Migration Sprint',
      rows: [
        { key: 'Target Audience', val: '14,200 Enterprise Architects' },
        { key: 'Estimated CPC', val: '$3.40 (40% below benchmark)' },
        { key: 'Content Assets', val: '1 Blog, 3 Social Cards, 1 PDF Guide' },
        { key: 'Status', val: 'Scheduled for Review', status: 'pending' },
      ],
    },
  },
  {
    id: 'support',
    name: 'Customer Support',
    badge: '24/7 Resolution',
    headline: 'Autonomous Tier-1 & Tier-2 Ticket Resolution with Live Action Execution',
    description:
      'Clarwiz reads support tickets, queries database records, issues refunds, resets permissions, and sends clear answers with zero human delay.',
    metrics: [
      {
        label: 'First Contact Resolution',
        value: '88.4%',
        subtext: 'Resolved with zero human escalations',
      },
      {
        label: 'Customer CSAT',
        value: '4.95 / 5',
        subtext: 'Across 120,000+ support interactions',
      },
      { label: 'Cost Per Ticket', value: '-82%', subtext: 'Massive operational leverage' },
    ],
    steps: [
      {
        id: 'supp-1',
        agent: 'Clarwiz Dispatcher',
        role: 'Triage Agent',
        avatar: '🎧',
        action: 'Incoming Zendesk ticket: "Unable to provision 5 additional seats for team"',
        status: 'completed',
        timestamp: '02:14:05 PM',
        toolUsed: 'Zendesk & Stripe',
        outputSummary: 'Verified account admin status and active enterprise subscription',
      },
      {
        id: 'supp-2',
        agent: 'Clarwiz Provisioner',
        role: 'Operations Agent',
        avatar: '⚙️',
        action: 'Prorated seat upgrade on Stripe billing and expanded tenant quota in DB',
        status: 'completed',
        timestamp: '02:14:18 PM',
        toolUsed: 'Postgres & Stripe API',
        outputSummary: 'Added 5 seats to Org #8192; receipt generated and emailed',
      },
      {
        id: 'supp-3',
        agent: 'Clarwiz Concierge',
        role: 'Support Agent',
        avatar: '🤝',
        action: 'Replied to customer with detailed confirmation and updated seat dashboard link',
        status: 'completed',
        timestamp: '02:14:32 PM',
        toolUsed: 'Zendesk API',
        outputSummary: 'Ticket marked Solved in 27 seconds with 5-star customer feedback rating',
      },
    ],
    outputData: {
      title: 'Resolved Zendesk Ticket #ZD-44910',
      rows: [
        { key: 'Customer', val: 'Sarah Jenkins (VP Ops @ FinCorp)' },
        { key: 'Resolution Time', val: '27 seconds total' },
        { key: 'Action Taken', val: 'Provisioned +5 seats & updated billing' },
        { key: 'CSAT Rating', val: '⭐⭐⭐⭐⭐ (5.0)', status: 'high' },
      ],
    },
  },
  {
    id: 'operations',
    name: 'Operations & HR',
    badge: 'Frictionless Ops',
    headline: 'Automated Employee Onboarding, Compliance Audits, and Procurement',
    description:
      'Clarwiz provisions accounts across Google Workspace, Slack, AWS, and Notion, tracks hardware shipments, and runs automated SOC-2 access reviews.',
    metrics: [
      {
        label: 'New Hire Onboarding',
        value: '4 mins',
        subtext: 'Down from 2 days of IT coordination',
      },
      {
        label: 'Access Audit Time',
        value: '100% Auto',
        subtext: 'Daily continuous compliance checks',
      },
      {
        label: 'Vendor Invoice Processing',
        value: '98% Auto',
        subtext: 'Matched, approved, and reconciled',
      },
    ],
    steps: [
      {
        id: 'ops-1',
        agent: 'Clarwiz Concierge',
        role: 'HR Agent',
        avatar: '📋',
        action: 'Detected new hire start date in Rippling: Senior Backend Engineer',
        status: 'completed',
        timestamp: '08:00:00 AM',
        toolUsed: 'Rippling & Okta',
        outputSummary:
          'Read employee role, manager, hardware preference, and required access groups',
      },
      {
        id: 'ops-2',
        agent: 'Clarwiz Provisioner',
        role: 'IT Security Agent',
        avatar: '🔑',
        action:
          'Provisioned Google Workspace, GitHub Org invite, Slack channels, and 1Password vault',
        status: 'completed',
        timestamp: '08:01:25 AM',
        toolUsed: 'Okta SCIM & GitHub API',
        outputSummary:
          'Assigned Least-Privilege role permissions mapped to backend engineering tier',
      },
      {
        id: 'ops-3',
        agent: 'Clarwiz Auditor',
        role: 'Compliance Agent',
        avatar: '✅',
        action: 'Logged SOC-2 onboarding evidence record and sent welcome package link',
        status: 'completed',
        timestamp: '08:02:10 AM',
        toolUsed: 'Vanta & Notion',
        outputSummary: 'Onboarding packet verified and signed. Ready for day one.',
      },
    ],
    outputData: {
      title: 'Automated Onboarding: David Zhang',
      rows: [
        { key: 'Role / Department', val: 'Senior Backend Engineer / Platform Team' },
        { key: 'Accounts Provisioned', val: 'Google, GitHub, Slack, Linear, 1Password, AWS' },
        { key: 'Security Clearance', val: 'Level 3 Production Access (Pending 2FA Setup)' },
        { key: 'Status', val: 'Completed & Certified', status: 'high' },
      ],
    },
  },
];
