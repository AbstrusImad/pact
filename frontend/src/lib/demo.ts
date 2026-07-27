export type EscrowStatus = 'open' | 'progress' | 'review' | 'settled' | 'disputed' | 'expired';

export interface EscrowRecord {
  id: string;
  title: string;
  description: string;
  spec: string;
  client: string;
  clientName: string;
  freelancer: string;
  freelancerName: string;
  amount: string;
  amountAtto: bigint;
  status: EscrowStatus;
  category: string;
  createdAt: string;
  deadline: string;
  deliverable?: string;
  verdict?: {
    decision: 'APPROVE' | 'REJECT' | 'PARTIAL';
    score: number;
    note: string;
  };
  chronicle: Array<{
    action: string;
    actor: string;
    timestamp: string;
    detail?: string;
  }>;
}

const ATTO = 10n ** 18n;

function genToAtto(amount: string): bigint {
  const parts = amount.split('.');
  const whole = BigInt(parts[0] || '0') * ATTO;
  if (!parts[1]) return whole;
  const frac = BigInt(parts[1].padEnd(18, '0').slice(0, 18));
  return whole + frac;
}

const DEMO_RECORDS: EscrowRecord[] = [
  {
    id: 'esc-001',
    title: 'Brand Identity System',
    description: 'Complete logo design with wordmark, icon mark, and brand guidelines document. Must include color palette, typography system, and usage examples for print and digital.',
    spec: 'Deliverables: SVG logo files (full color, mono, reversed), brand guidelines PDF (min 12 pages), color palette with hex/rgb values, font recommendations. Timeline: 14 days from acceptance.',
    client: '0x1a2B3c4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F9a0B',
    clientName: 'Aurora Labs',
    freelancer: '0x9F8e7D6c5B4a3F2e1D0c9B8a7F6e5D4c3B2a1F0e',
    freelancerName: 'Studio Helix',
    amount: '250.0',
    amountAtto: genToAtto('250'),
    status: 'settled',
    category: 'Design',
    createdAt: '2026-07-03T14:30:00Z',
    deadline: '2026-07-17T14:30:00Z',
    deliverable: 'Delivered complete brand identity system: 3 logo variations in SVG, 18-page brand guidelines PDF, color palette with 6 primary and 12 secondary colors, Inter + Space Grotesk typography pairing. All assets organized in Figma and exported as production-ready files.',
    verdict: { decision: 'APPROVE', score: 87, note: 'Comprehensive deliverable exceeding spec requirements. Brand guidelines are thorough and professionally structured.' },
    chronicle: [
      { action: 'CREATED', actor: '0x1a2B...9a0B', timestamp: '2026-07-03T14:30:00Z', detail: 'Escrow funded with 250.0 GEN' },
      { action: 'ACCEPTED', actor: '0x9F8e...1F0e', timestamp: '2026-07-04T09:15:00Z', detail: 'Freelancer accepted the gig' },
      { action: 'DELIVERED', actor: '0x9F8e...1F0e', timestamp: '2026-07-15T16:45:00Z', detail: 'Deliverable submitted for review' },
      { action: 'SETTLED', actor: 'CONSENSUS', timestamp: '2026-07-15T19:22:00Z', detail: 'APPROVE (score: 87). Funds released to freelancer.' },
    ],
  },
  {
    id: 'esc-002',
    title: 'REST API Migration',
    description: 'Migrate legacy SOAP endpoints to modern REST API with OpenAPI 3.0 documentation. Must maintain backward compatibility during transition period.',
    spec: 'Technical requirements: Node.js + Express, OpenAPI 3.0 spec, JWT authentication, rate limiting, comprehensive test suite (min 80% coverage). Must include migration guide for existing API consumers.',
    client: '0x2B3c4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F9a0B1c',
    clientName: 'Nexus Corp',
    freelancer: '0x8e7D6c5B4a3F2e1D0c9B8a7F6e5D4c3B2a1F0e9D',
    freelancerName: 'DevForge',
    amount: '500.0',
    amountAtto: genToAtto('500'),
    status: 'review',
    category: 'Development',
    createdAt: '2026-07-08T10:00:00Z',
    deadline: '2026-07-29T10:00:00Z',
    deliverable: 'Completed REST API with 24 endpoints, OpenAPI 3.0 documentation, JWT auth middleware, rate limiting (100 req/min), and test suite at 87% coverage. Migration guide included as markdown documentation.',
    chronicle: [
      { action: 'CREATED', actor: '0x2B3c...0B1c', timestamp: '2026-07-08T10:00:00Z', detail: 'Escrow funded with 500.0 GEN' },
      { action: 'ACCEPTED', actor: '0x8e7D...0e9D', timestamp: '2026-07-09T08:30:00Z', detail: 'Freelancer accepted the gig' },
      { action: 'DELIVERED', actor: '0x8e7D...0e9D', timestamp: '2026-07-22T11:20:00Z', detail: 'Deliverable submitted for review' },
      { action: 'REVIEW', actor: 'CONSENSUS', timestamp: '2026-07-22T11:20:00Z', detail: 'Validators deliberating...' },
    ],
  },
  {
    id: 'esc-003',
    title: 'Product Photography Series',
    description: 'Professional product photography for e-commerce catalog. 40 products, 3 angles each, white background with lifestyle shots.',
    spec: '120 high-resolution images (4000x4000px), 3 angles per product (front, side, 45-degree), white background and 2 lifestyle settings. RAW + JPEG delivery, color-corrected. Turnaround: 10 days.',
    client: '0x3c4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F9a0B1c2D',
    clientName: 'Verdant Goods',
    freelancer: '0x7D6c5B4a3F2e1D0c9B8a7F6e5D4c3B2a1F0e9D8c',
    freelancerName: 'Lens & Light',
    amount: '180.0',
    amountAtto: genToAtto('180'),
    status: 'open',
    category: 'Photography',
    createdAt: '2026-07-20T16:00:00Z',
    deadline: '2026-07-30T16:00:00Z',
    chronicle: [
      { action: 'CREATED', actor: '0x3c4D...1c2D', timestamp: '2026-07-20T16:00:00Z', detail: 'Escrow funded with 180.0 GEN' },
    ],
  },
  {
    id: 'esc-004',
    title: 'Landing Page Redesign',
    description: 'Redesign the main marketing landing page with modern aesthetics, improved conversion funnel, and A/B test variants.',
    spec: 'Figma deliverables: desktop + mobile layouts, component library, 2 hero variants for A/B testing. Must include responsive breakpoints at 1440, 1024, 768, and 375px. Copy recommendations welcome.',
    client: '0x4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F9a0B1c2D3e',
    clientName: 'SkyPilot',
    freelancer: '0x6c5B4a3F2e1D0c9B8a7F6e5D4c3B2a1F0e9D8c7B',
    freelancerName: 'Pixel Craft',
    amount: '320.0',
    amountAtto: genToAtto('320'),
    status: 'progress',
    category: 'Design',
    createdAt: '2026-07-14T08:45:00Z',
    deadline: '2026-07-28T08:45:00Z',
    chronicle: [
      { action: 'CREATED', actor: '0x4D5e...2D3e', timestamp: '2026-07-14T08:45:00Z', detail: 'Escrow funded with 320.0 GEN' },
      { action: 'ACCEPTED', actor: '0x6c5B...8c7B', timestamp: '2026-07-15T11:00:00Z', detail: 'Freelancer accepted the gig' },
      { action: 'PROGRESS', actor: '0x6c5B...8c7B', timestamp: '2026-07-19T14:30:00Z', detail: 'Wireframes delivered for feedback' },
    ],
  },
  {
    id: 'esc-005',
    title: 'Technical Blog Series',
    description: 'Write a 6-part technical blog series on distributed systems patterns for a developer audience.',
    spec: '6 articles, 1500-2500 words each. Topics: consensus algorithms, CAP theorem, event sourcing, CQRS, saga patterns, distributed tracing. Must include code examples and diagrams. SEO-optimized with target keywords provided.',
    client: '0x5e6F7a8B9c0D1e2F3a4B5c6D7e8F9a0B1c2D3e4F',
    clientName: 'DataWeave',
    freelancer: '0x5B4a3F2e1D0c9B8a7F6e5D4c3B2a1F0e9D8c7B6a',
    freelancerName: 'TechScribe',
    amount: '420.0',
    amountAtto: genToAtto('420'),
    status: 'settled',
    category: 'Writing',
    createdAt: '2026-06-28T12:00:00Z',
    deadline: '2026-07-19T12:00:00Z',
    deliverable: 'Completed all 6 articles with code examples in Go and Rust, Mermaid diagrams for each pattern, SEO metadata, and internal linking strategy. Total word count: 13,847 words across the series.',
    verdict: { decision: 'APPROVE', score: 92, note: 'Exceptional technical depth with accessible prose. Code examples are production-quality and diagrams enhance understanding.' },
    chronicle: [
      { action: 'CREATED', actor: '0x5e6F...3e4F', timestamp: '2026-06-28T12:00:00Z', detail: 'Escrow funded with 420.0 GEN' },
      { action: 'ACCEPTED', actor: '0x5B4a...7B6a', timestamp: '2026-06-29T10:00:00Z', detail: 'Freelancer accepted the gig' },
      { action: 'DELIVERED', actor: '0x5B4a...7B6a', timestamp: '2026-07-17T09:45:00Z', detail: 'All 6 articles submitted' },
      { action: 'SETTLED', actor: 'CONSENSUS', timestamp: '2026-07-17T12:30:00Z', detail: 'APPROVE (score: 92). Funds released to freelancer.' },
    ],
  },
  {
    id: 'esc-006',
    title: 'Mobile App UI Kit',
    description: 'Design a comprehensive UI kit for a fintech mobile application with dark and light themes.',
    spec: 'Figma component library: 80+ components, atomic design structure, dark + light theme tokens, interaction prototypes for key flows (onboarding, transfer, portfolio). iOS and Android variants.',
    client: '0x6F7a8B9c0D1e2F3a4B5c6D7e8F9a0B1c2D3e4F5a',
    clientName: 'CoinVault',
    freelancer: '',
    freelancerName: '',
    amount: '600.0',
    amountAtto: genToAtto('600'),
    status: 'open',
    category: 'Design',
    createdAt: '2026-07-24T09:00:00Z',
    deadline: '2026-08-14T09:00:00Z',
    chronicle: [
      { action: 'CREATED', actor: '0x6F7a...4F5a', timestamp: '2026-07-24T09:00:00Z', detail: 'Escrow funded with 600.0 GEN' },
    ],
  },
  {
    id: 'esc-007',
    title: 'Smart Contract Audit Report',
    description: 'Security audit of an ERC-4626 vault contract. Identify vulnerabilities, gas optimizations, and best practice violations.',
    spec: 'Audit scope: 1200 LOC Solidity, 3 core contracts. Deliverable: detailed audit report with severity classification (critical/high/medium/low/info), PoC exploits for findings, remediation recommendations.',
    client: '0x7a8B9c0D1e2F3a4B5c6D7e8F9a0B1c2D3e4F5a6B',
    clientName: 'VaultFi',
    freelancer: '0x3F2e1D0c9B8a7F6e5D4c3B2a1F0e9D8c7B6a5F4e',
    freelancerName: 'Shield Audit',
    amount: '750.0',
    amountAtto: genToAtto('750'),
    status: 'disputed',
    category: 'Security',
    createdAt: '2026-07-01T11:30:00Z',
    deadline: '2026-07-22T11:30:00Z',
    deliverable: 'Audit report with 14 findings: 1 critical, 2 high, 4 medium, 5 low, 2 informational. Includes PoC scripts and gas optimization recommendations estimated at 18% gas reduction.',
    verdict: { decision: 'PARTIAL', score: 64, note: 'Report covers major attack vectors but misses reentrancy edge case in withdraw flow. Partial release recommended.' },
    chronicle: [
      { action: 'CREATED', actor: '0x7a8B...5a6B', timestamp: '2026-07-01T11:30:00Z', detail: 'Escrow funded with 750.0 GEN' },
      { action: 'ACCEPTED', actor: '0x3F2e...5F4e', timestamp: '2026-07-02T09:00:00Z', detail: 'Freelancer accepted the gig' },
      { action: 'DELIVERED', actor: '0x3F2e...5F4e', timestamp: '2026-07-19T15:00:00Z', detail: 'Audit report submitted' },
      { action: 'DISPUTED', actor: '0x7a8B...5a6B', timestamp: '2026-07-20T10:00:00Z', detail: 'Client disputes: critical reentrancy vector missed' },
      { action: 'PARTIAL', actor: 'CONSENSUS', timestamp: '2026-07-20T14:15:00Z', detail: 'PARTIAL (score: 64). 60% released to freelancer, 40% refunded to client.' },
    ],
  },
  {
    id: 'esc-008',
    title: 'Video Explainer Production',
    description: 'Create a 3-minute animated explainer video for a SaaS product launch with voiceover and motion graphics.',
    spec: 'Deliverables: 3-min motion graphics video (1080p), professional voiceover (EN), background music licensed for commercial use, 3x 15-sec social media cuts. Script approval before animation begins.',
    client: '0x8B9c0D1e2F3a4B5c6D7e8F9a0B1c2D3e4F5a6B7c',
    clientName: 'FlowStack',
    freelancer: '0x2e1D0c9B8a7F6e5D4c3B2a1F0e9D8c7B6a5F4e3D',
    freelancerName: 'MotionLab',
    amount: '380.0',
    amountAtto: genToAtto('380'),
    status: 'progress',
    category: 'Video',
    createdAt: '2026-07-16T13:00:00Z',
    deadline: '2026-08-06T13:00:00Z',
    chronicle: [
      { action: 'CREATED', actor: '0x8B9c...6B7c', timestamp: '2026-07-16T13:00:00Z', detail: 'Escrow funded with 380.0 GEN' },
      { action: 'ACCEPTED', actor: '0x2e1D...4e3D', timestamp: '2026-07-17T10:30:00Z', detail: 'Freelancer accepted the gig' },
      { action: 'PROGRESS', actor: '0x2e1D...4e3D', timestamp: '2026-07-21T16:00:00Z', detail: 'Script approved, storyboards in progress' },
    ],
  },
  {
    id: 'esc-009',
    title: 'Data Pipeline Architecture',
    description: 'Design and implement an ETL pipeline for real-time event processing with analytics dashboard integration.',
    spec: 'Stack: Apache Kafka, Apache Flink, PostgreSQL, Grafana. Must handle 10k events/sec, sub-second latency, exactly-once semantics. Include infrastructure-as-code (Terraform) and runbook documentation.',
    client: '0x9c0D1e2F3a4B5c6D7e8F9a0B1c2D3e4F5a6B7c8D',
    clientName: 'StreamLogic',
    freelancer: '0x1D0c9B8a7F6e5D4c3B2a1F0e9D8c7B6a5F4e3D2c',
    freelancerName: 'PipelinePro',
    amount: '850.0',
    amountAtto: genToAtto('850'),
    status: 'settled',
    category: 'Engineering',
    createdAt: '2026-06-20T09:00:00Z',
    deadline: '2026-07-18T09:00:00Z',
    deliverable: 'Deployed ETL pipeline handling 12k events/sec at p99 latency of 340ms. Includes Kafka cluster (3 brokers), Flink job with exactly-once checkpointing, PostgreSQL sink, Grafana dashboards, Terraform modules, and operational runbook.',
    verdict: { decision: 'APPROVE', score: 95, note: 'Pipeline exceeds performance requirements with robust error handling and comprehensive documentation.' },
    chronicle: [
      { action: 'CREATED', actor: '0x9c0D...7c8D', timestamp: '2026-06-20T09:00:00Z', detail: 'Escrow funded with 850.0 GEN' },
      { action: 'ACCEPTED', actor: '0x1D0c...3D2c', timestamp: '2026-06-21T14:00:00Z', detail: 'Freelancer accepted the gig' },
      { action: 'DELIVERED', actor: '0x1D0c...3D2c', timestamp: '2026-07-16T17:30:00Z', detail: 'Pipeline deployed and documented' },
      { action: 'SETTLED', actor: 'CONSENSUS', timestamp: '2026-07-16T20:45:00Z', detail: 'APPROVE (score: 95). Funds released to freelancer.' },
    ],
  },
  {
    id: 'esc-010',
    title: 'E-commerce Platform QA',
    description: 'End-to-end QA testing for a new e-commerce checkout flow covering 47 user stories across 5 browsers.',
    spec: 'Test 47 user stories across Chrome, Firefox, Safari, Edge, and mobile Chrome. Deliverables: test execution report, bug reports with reproduction steps and screenshots, regression test suite (Playwright).',
    client: '0x0D1e2F3a4B5c6D7e8F9a0B1c2D3e4F5a6B7c8D9e',
    clientName: 'ShopGrid',
    freelancer: '0x0c9B8a7F6e5D4c3B2a1F0e9D8c7B6a5F4e3D2c1B',
    freelancerName: 'QAForce',
    amount: '200.0',
    amountAtto: genToAtto('200'),
    status: 'expired',
    category: 'QA',
    createdAt: '2026-06-25T10:00:00Z',
    deadline: '2026-07-16T10:00:00Z',
    chronicle: [
      { action: 'CREATED', actor: '0x0D1e...8D9e', timestamp: '2026-06-25T10:00:00Z', detail: 'Escrow funded with 200.0 GEN' },
      { action: 'ACCEPTED', actor: '0x0c9B...2c1B', timestamp: '2026-06-26T11:00:00Z', detail: 'Freelancer accepted the gig' },
      { action: 'EXPIRED', actor: 'SYSTEM', timestamp: '2026-07-16T10:00:00Z', detail: 'Deadline passed without delivery. Escrow refunded to client.' },
    ],
  },
  {
    id: 'esc-011',
    title: 'Podcast Intro Composition',
    description: 'Compose an original podcast intro jingle with sound design for a tech podcast, including stingers and transitions.',
    spec: 'Deliverables: 15-sec intro jingle, 5-sec outro, 3 transition stingers, loop background bed. Format: WAV 48kHz/24bit + MP3 320kbps. Must include stems for future remixing. Style: modern electronic with warm analog feel.',
    client: '0x1e2F3a4B5c6D7e8F9a0B1c2D3e4F5a6B7c8D9e0F',
    clientName: 'ByteWave FM',
    freelancer: '',
    freelancerName: '',
    amount: '150.0',
    amountAtto: genToAtto('150'),
    status: 'open',
    category: 'Audio',
    createdAt: '2026-07-25T15:30:00Z',
    deadline: '2026-08-08T15:30:00Z',
    chronicle: [
      { action: 'CREATED', actor: '0x1e2F...9e0F', timestamp: '2026-07-25T15:30:00Z', detail: 'Escrow funded with 150.0 GEN' },
    ],
  },
  {
    id: 'esc-012',
    title: 'Localization: English to Japanese',
    description: 'Translate and culturally adapt a 12,000-word SaaS product documentation from English to Japanese.',
    spec: 'Scope: 12,000 words of product docs (user guide, API reference, FAQ). Must preserve markdown structure, code block integrity, and internal links. Native Japanese translator with technical writing experience. Glossary provided.',
    client: '0x2F3a4B5c6D7e8F9a0B1c2D3e4F5a6B7c8D9e0F1a',
    clientName: 'DocuFlow',
    freelancer: '0x9B8a7F6e5D4c3B2a1F0e9D8c7B6a5F4e3D2c1B0a',
    freelancerName: 'LinguaBridge',
    amount: '280.0',
    amountAtto: genToAtto('280'),
    status: 'disputed',
    category: 'Translation',
    createdAt: '2026-07-05T08:00:00Z',
    deadline: '2026-07-26T08:00:00Z',
    deliverable: 'Translated documentation: 12,240 words in Japanese, markdown structure preserved, code blocks intact, glossary terms applied consistently. Includes reviewer notes on 8 cultural adaptations made.',
    verdict: { decision: 'REJECT', score: 48, note: 'Technical terminology inconsistently translated across API reference sections. Several code examples contain broken placeholder strings.' },
    chronicle: [
      { action: 'CREATED', actor: '0x2F3a...0F1a', timestamp: '2026-07-05T08:00:00Z', detail: 'Escrow funded with 280.0 GEN' },
      { action: 'ACCEPTED', actor: '0x9B8a...1B0a', timestamp: '2026-07-06T09:00:00Z', detail: 'Freelancer accepted the gig' },
      { action: 'DELIVERED', actor: '0x9B8a...1B0a', timestamp: '2026-07-23T14:00:00Z', detail: 'Translation submitted' },
      { action: 'DISPUTED', actor: '0x2F3a...0F1a', timestamp: '2026-07-24T10:00:00Z', detail: 'Client disputes: inconsistent terminology in API section' },
      { action: 'REJECTED', actor: 'CONSENSUS', timestamp: '2026-07-24T16:30:00Z', detail: 'REJECT (score: 48). Funds refunded to client.' },
    ],
  },
];

export function getDemoEscrows(): EscrowRecord[] {
  return [...DEMO_RECORDS];
}

export function getDemoEscrow(id: string): EscrowRecord | undefined {
  return DEMO_RECORDS.find((r) => r.id === id);
}

export function getDemoEscrowsByStatus(status: EscrowStatus): EscrowRecord[] {
  return DEMO_RECORDS.filter((r) => r.status === status);
}

export function getDemoStats() {
  const records = DEMO_RECORDS;
  const totalValue = records.reduce((sum, r) => sum + r.amountAtto, 0n);
  const settled = records.filter((r) => r.status === 'settled');
  const settledValue = settled.reduce((sum, r) => sum + r.amountAtto, 0n);
  return {
    total: records.length,
    open: records.filter((r) => r.status === 'open').length,
    progress: records.filter((r) => r.status === 'progress' || r.status === 'review').length,
    settled: settled.length,
    disputed: records.filter((r) => r.status === 'disputed').length,
    expired: records.filter((r) => r.status === 'expired').length,
    totalValueAtto: totalValue,
    settledValueAtto: settledValue,
  };
}

export function getDemoChronicle(): Array<{
  escrowId: string;
  escrowTitle: string;
  action: string;
  actor: string;
  timestamp: string;
  detail?: string;
}> {
  const entries: Array<{
    escrowId: string;
    escrowTitle: string;
    action: string;
    actor: string;
    timestamp: string;
    detail?: string;
  }> = [];
  for (const record of DEMO_RECORDS) {
    for (const entry of record.chronicle) {
      entries.push({
        escrowId: record.id,
        escrowTitle: record.title,
        ...entry,
      });
    }
  }
  entries.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  return entries;
}
