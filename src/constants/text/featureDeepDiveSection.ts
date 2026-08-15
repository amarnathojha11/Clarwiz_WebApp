export const FEATURE_DEEP_DIVE_TEXT = {
  sectionEyebrow: '• The Solution •',
  headingLine1: 'AI that remembers, finishes the job,',
  headingLine2: 'and answers to your team.',

  memory: {
    coreTitle: 'Ambient Business Memory Core',
    coreSubtitle: 'Continuous Knowledge Graph · 12,480 entities',
    compoundingBadge: 'Compounding 24/7',

    pricesTitle: 'Acme Corp — Custom Tier Pricing Exception',
    pricesStatus: 'Month 12 Active',
    pricesBody:
      '"Preserve 15% annual rebate + Net-60 payment term negotiated in Q2 by VP Sales. Never reset to standard Net-30."',
    pricesSource: 'Source: Salesforce Contract #8821',
    pricesConfidence: 'Recall Confidence: 99.8%',

    policyTitle: 'Emergency Return Policy Exception',
    policyStatus: 'Rule #POL-401',
    policyBody:
      '"For enterprise tier, courier pickup is auto-authorized up to $500 without manager manual review."',
    policySource: 'Source: Operations Playbook v3.4',
    policyDecay: 'Decay: Permanent',

    customerTitle: 'Stakeholder Communication Preference',
    customerStatus: 'Real-time Synced',
    customerBody:
      '"Sarah Jenkins (CTO) prefers direct Slack alerts over email tickets. Timezone: GMT-8 (PST)."',
    customerSource: 'Source: Slack Thread #enterprise-support',
    customerVerified: 'Last verified: Today',

    dreamingBanner: 'Dreaming & Decay Engine: Consolidated 420 interactions overnight',
    dreamingWeight: 'Weight: 0.99',
  },

  swarm: {
    runTitle: 'Parallel Swarm Run #SW-9042',
    runSubtitle: 'Trigger: Delayed Delivery Complaint · Run Duration: 4m 12s',
    liveLabel: '● Live Parallel Stream',
    pausedLabel: '⏸ Paused',

    agent1Title: 'Agent 1 · Warehouse Check',
    agent1Body: 'Verified stock SKU-8841 at Seattle Depot: 420 units available',
    agent1Status: ' Done (120ms)',

    agent2Title: 'Agent 2 · Courier Booking & Dispatch',
    agent2Body: 'Dispatched FedEx Priority Pickup #FX-9920 · Scheduled for 2:00 PM',
    agent2Status: 'In Progress (3s)',

    agent3Title: 'Agent 3 · Customer Notification',
    agent3Body: 'Drafted personalized resolution email + tracking link',
    agent3Status: ' Done (450ms)',

    escalationBanner: 'Auto-Escalation Monitor: 0 human bottlenecks · Full context attached',
    escalationBadge: '3000+ APIs',
  },

  search: {
    channelsBadge: 'Slack · Teams · CLI',
    verifiedSourcesLabel: 'Verified Sources:',
    sourceSlack: '💬 Slack #ops-alerts',
    sourcePostgres: '🗄️ PostgreSQL (orders_v2)',
    sourceZendesk: '🎫 Zendesk Tickets',

    tableHeaderEntity: 'Order / Entity',
    tableHeaderCustomer: 'Customer',
    tableHeaderStatus: 'Status / Delay',
    tableHeaderAction: 'Action',

    openStory: 'Open Full Story',

    pinnedActive: '📌 Pinned as Live View',
    pinnedInactive: 'Pin as Live View',
    alertActive: '✓ Smart Alert Active',
    alertInactive: 'Set as Smart Alert',
    nextPrompt: 'Next Prompt',
  },

  governance: {
    gateTitle: 'Human-in-the-Loop Sign-off Gate',
    gateSubtitle: 'Governance Gate #G-8812 · Money & Promises Threshold',
    reviewBadge: 'Human Review Required',

    autonomyDialLabelPrefix: 'Autonomy Dial: Level ',
    autonomyDialLabelSuffix: ' of 4',
    autonomyL1: 'L1: Copilot Only',
    autonomyL2: 'L2: Semi-Autonomous',
    autonomyL3: 'L3: Supervised (Actions > $1k Sign-off)',
    autonomyL4: 'L4: Full Autonomy',
    levelPrefix: 'Level ',

    refundTitle: 'Stripe Refund Request: $4,250.00 to Acme Corp',
    refundStatus: 'Requires Person',
    refundBody:
      '"Trigger: Refund value exceeds $1,000 threshold requirement. Full resolution story and logs attached below."',

    signExecute: 'Sign & Execute',
    reject: 'Reject',
    approvedLabel: 'Approved by Team Lead · Autonomy Step Earned',
    reset: 'Reset',
    rejectedLabel: 'Refund Cancelled by Operator',

    emergencyStopped: '🛑 ALL AGENTS FROZEN IMMEDIATELY',
    emergencyIdle: '1-Button Emergency Kill Switch',
    resumeLabel: 'Resume Normal Runs',
    stopLabel: 'Stop Everything',
  },
} as const;
