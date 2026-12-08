export type ProjectCategory =
  | 'All'
  | 'Distributed Systems'
  | 'Product & UI'
  | 'Data & Pipelines';

export interface ProjectBenchmark {
  metric: string;
  before: string;
  after: string;
  delta: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  client: string;
  summary: string;
  outcome: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  diagramType?: 'pipeline' | 'edge-auth';
  stack: string[];
  challenge: string;
  solution: string;
  benchmarks: ProjectBenchmark[];
  repositoryUrl: string;
  liveUrl?: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  summary: string;
  technologies: string[];
  guarantee: string;
}

export interface ArchitectureBlueprint {
  id: string;
  label: string;
  headline: string;
  description: string;
  tradeoff: string;
  layers: {
    tier: string;
    component: string;
    detail: string;
    latency: string;
  }[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  deliverable: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  organization: string;
  context: string;
}

export interface WritingItem {
  id: string;
  date: string;
  topic: string;
  readTime: string;
  title: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const PROFILE = {
  name: 'Bright Cheteni',
  role: 'Staff Full Stack Engineer',
  location: 'London, UK',
  year: '2027',
  email: 'brightcheteni1@gmail.com',
  githubUrl: 'https://github.com/brightcheteni',
  linkedinUrl: 'https://linkedin.com/in/brightcheteni',
  availability: 'Available for Q1–Q2 2027 Staff & Principal Advisory',
  heroImage: '/src/assets/images/hero_engineer_workspace_1796712581456.jpg',
  heroImageAlt:
    'Minimalist software architect workstation in natural daylight displaying clean system architecture layouts',
};

export const KPI_METRICS = [
  {
    value: '8+ yrs',
    label: 'Production Full Stack Delivery',
    detail: 'TypeScript, Go, Rust & Postgres',
  },
  {
    value: '99.98%',
    label: 'Annual Core API Availability',
    detail: 'Measured across 14B+ yearly requests',
  },
  {
    value: '38ms',
    label: 'Median Global P95 Latency',
    detail: 'Multi-region read replicas & edge cache',
  },
  {
    value: '14',
    label: 'Shipped Production Platforms',
    detail: 'Fintech ledgers, telemetry & SaaS',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'meridian-mesh',
    index: '01',
    title: 'Meridian Compute Fabric',
    category: 'Distributed Systems',
    year: '2026',
    client: 'Northbridge Cloud',
    summary:
      'Multi-region container scheduling control plane and live topology visualizer handling 42,000 ephemeral worker placements per minute.',
    outcome: '-64% cold-start placement latency across 6 EU/US regions',
    featured: true,
    image: '/src/assets/images/project_distributed_mesh_1796712580974.jpg',
    imageAlt:
      'Isometric technical architectural rendering of a high-throughput distributed cloud compute cluster',
    stack: ['Go', 'TypeScript', 'React 19', 'PostgreSQL', 'gRPC', 'NATS JetStream'],
    challenge:
      'Regional control planes suffered from split-brain state drift during failovers, pushing median container warm-up past 1.8 seconds under peak burst traffic.',
    solution:
      'Designed an append-only Raft-backed placement journal paired with optimistic edge leases and a React WebGL topology inspector for operators to replay scheduling decisions.',
    benchmarks: [
      { metric: 'P95 Placement Latency', before: '1,840ms', after: '660ms', delta: '-64%' },
      { metric: 'Failover Recovery', before: '48s', after: '3.2s', delta: '-93%' },
      { metric: 'Control Plane Memory', before: '14.2 GB', after: '5.8 GB', delta: '-59%' },
    ],
    repositoryUrl: 'https://github.com/brightcheteni/meridian-fabric',
    liveUrl: 'https://meridian-fabric.example.dev',
  },
  {
    id: 'kestrel-grid',
    index: '02',
    title: 'Kestrel Financial Telemetry',
    category: 'Product & UI',
    year: '2026',
    client: 'Kestrel Clearing',
    summary:
      'High-density settlement inspection workbench rendering 120,000+ streaming ledger events without main-thread frame drops.',
    outcome: '60 fps virtualized ledger scrolling and -41% triage resolution time',
    image: '/src/assets/images/project_realtime_canvas_1796712581514.jpg',
    imageAlt:
      'Minimalist aluminum display on limestone desk showing an engineering analytics grid interface',
    stack: ['TypeScript', 'React', 'WebSockets', 'DuckDB-Wasm', 'Tailwind CSS', 'Node.js'],
    challenge:
      'Operations analysts waited up to 14 seconds for multi-currency reconciliation tables to filter and re-aggregate inside legacy React views.',
    solution:
      'Moved client-side ad-hoc aggregations into an in-browser DuckDB-Wasm worker synchronized via binary WebSocket deltas, paired with a strict keyboard-first command palette.',
    benchmarks: [
      { metric: 'Filter Query Time (100k rows)', before: '14,200ms', after: '68ms', delta: '-99.5%' },
      { metric: 'Main Thread Blocking', before: '910ms', after: '11ms', delta: '-98.7%' },
      { metric: 'Analyst Triage Time', before: '11.4 min', after: '6.7 min', delta: '-41%' },
    ],
    repositoryUrl: 'https://github.com/brightcheteni/kestrel-telemetry',
  },
  {
    id: 'prism-ir',
    index: '03',
    title: 'Prism Schema Compiler',
    category: 'Data & Pipelines',
    year: '2025',
    client: 'Open Source / Internal Platform',
    summary:
      'Zero-allocation TypeScript and SQL contract compiler generating end-to-end typed RPC clients, migrations, and OpenTelemetry spans from one AST.',
    outcome: 'Adopted across 28 microservices with 0 runtime validation overhead',
    image: '/src/assets/images/project_compiler_pipeline_1796712581202.jpg',
    imageAlt:
      'Precision milled brushed steel server modules and optical glass prisms arranged in a geometric grid',
    stack: ['Rust', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'OpenTelemetry'],
    challenge:
      'API contract drift between Node.js BFF services and backend Go workers caused recurring production serialization regressions.',
    solution:
      'Built a deterministic schema compiler in Rust that emits strict TypeScript types, SQLite/Postgres migration diffs, and runtime binary codecs in under 120ms during CI.',
    benchmarks: [
      { metric: 'CI Codegen Time', before: '18.4s', after: '0.11s', delta: '-99.4%' },
      { metric: 'Payload Serialization', before: '4.2ms', after: '0.35ms', delta: '-91%' },
      { metric: 'Contract Incidents / Qtr', before: '9', after: '0', delta: '-100%' },
    ],
    repositoryUrl: 'https://github.com/brightcheteni/prism-compiler',
  },
  {
    id: 'strata-ingest',
    index: '04',
    title: 'Strata Zero-Copy Ingest',
    category: 'Data & Pipelines',
    year: '2025',
    client: 'Verve Logistics',
    summary:
      'Backpressure-aware telemetry ingestion gateway batching IoT fleet heartbeats directly into partitioned Parquet object storage.',
    outcome: '$18,400/mo cloud ingestion savings with 99.995% delivery durability',
    diagramType: 'pipeline',
    stack: ['Rust', 'Kafka', 'Apache Arrow', 'ClickHouse', 'Terraform'],
    challenge:
      'Unbounded JSON ingestion bursts saturated downstream warehouse clusters and triggered costly auto-scaling spikes during morning dispatch peaks.',
    solution:
      'Replaced stateless JSON consumers with a memory-bounded Arrow IPC pipeline that compacts micro-batches into Zstd-compressed Parquet segments every 5 seconds.',
    benchmarks: [
      { metric: 'Monthly Compute Spend', before: '$26,100', after: '$7,700', delta: '-70%' },
      { metric: 'Ingest Throughput', before: '18k msg/s', after: '115k msg/s', delta: '+538%' },
      { metric: 'End-to-End Query Freshness', before: '180s', after: '6s', delta: '-96%' },
    ],
    repositoryUrl: 'https://github.com/brightcheteni/strata-ingest',
  },
  {
    id: 'gatehouse-auth',
    index: '05',
    title: 'Gatehouse Edge Session Mesh',
    category: 'Distributed Systems',
    year: '2024',
    client: 'Helios Financial',
    summary:
      'Stateless cryptographic session revocation and Passkey/WebAuthn verification layer deployed across 34 global edge PoPs.',
    outcome: 'Sub-8ms token verification with instant enterprise revocation',
    diagramType: 'edge-auth',
    stack: ['TypeScript', 'WebAuthn', 'Cloudflare Workers', 'Redis', 'PostgreSQL'],
    challenge:
      'Long-lived JWTs prevented immediate enterprise seat revocation, while centralizing introspection checks added 140ms to every European and APAC API request.',
    solution:
      'Combined short-lived Ed25519 edge tokens with a compact Bloom-filter revocation delta broadcast over pub/sub within 400ms globally.',
    benchmarks: [
      { metric: 'Auth Middleware P99', before: '146ms', after: '7.4ms', delta: '-95%' },
      { metric: 'Revocation Propagation', before: '15 min', after: '0.4s', delta: '-99.9%' },
      { metric: 'Passkey Sign-In Success', before: '89.2%', after: '98.6%', delta: '+9.4%' },
    ],
    repositoryUrl: 'https://github.com/brightcheteni/gatehouse-edge',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01.',
    title: 'Frontend & Interaction Architecture',
    summary:
      'Deterministic state machines, sub-frame virtualized data grids, WCAG AA accessibility, and zero-layout-shift React applications.',
    technologies: ['TypeScript', 'React 19', 'Next.js', 'Tailwind CSS', 'WebAssembly'],
    guarantee: 'Target < 100ms INP across complex data interfaces',
  },
  {
    index: '02.',
    title: 'Distributed Backend Systems',
    summary:
      'Idempotent payment and ledger APIs, event-driven workers, graceful degradation, and strict schema-first RPC contracts.',
    technologies: ['Node.js', 'Go', 'Rust', 'gRPC', 'GraphQL / REST'],
    guarantee: 'Designed for zero-downtime rolling upgrades',
  },
  {
    index: '03.',
    title: 'Data Modeling & Storage Engines',
    summary:
      'Relational query tuning, partitioning strategies, read-replica routing, and analytical pipelines bridging OLTP and OLAP workloads.',
    technologies: ['PostgreSQL', 'ClickHouse', 'Redis', 'DuckDB', 'Kafka'],
    guarantee: 'Predictable P95 query plans under 10x traffic spikes',
  },
  {
    index: '04.',
    title: 'Cloud Infrastructure & Observability',
    summary:
      'Reproducible Infrastructure-as-Code, OpenTelemetry distributed tracing, automated canary rollbacks, and SLO error-budget alerting.',
    technologies: ['AWS / GCP', 'Kubernetes', 'Terraform', 'OpenTelemetry', 'Docker'],
    guarantee: 'Full trace correlation from browser click to SQL span',
  },
];

export const ARCHITECTURE_BLUEPRINTS: ArchitectureBlueprint[] = [
  {
    id: 'lifecycle',
    label: 'Request Lifecycle',
    headline: 'Edge-verified ingress to transactional Postgres write path',
    description:
      'Every user mutation traverses a strict four-stage boundary that eliminates duplicate writes, validates payloads at the edge, and preserves full trace context.',
    tradeoff:
      'Accepts an extra 4ms idempotency lookup in Redis in exchange for guaranteed zero double-charges during mobile network retries.',
    layers: [
      {
        tier: 'Edge PoP',
        component: 'Ed25519 Auth & Rate Limiter',
        detail: 'Verifies short-lived session signature against replicated revocation Bloom filter.',
        latency: '6ms',
      },
      {
        tier: 'API Gateway',
        component: 'Typed RPC & Idempotency Key',
        detail: 'Validates binary schema contract and locks in-flight mutation keys.',
        latency: '4ms',
      },
      {
        tier: 'Core Service',
        component: 'Transactional Outbox Worker',
        detail: 'Commits domain state and domain event atomically inside one SQL transaction.',
        latency: '14ms',
      },
      {
        tier: 'Storage',
        component: 'Partitioned Postgres Primary',
        detail: 'Write-ahead logged commit with synchronous standby replication in region.',
        latency: '9ms',
      },
    ],
  },
  {
    id: 'sync',
    label: 'State & Realtime Sync',
    headline: 'Optimistic client reconciliation with binary delta streams',
    description:
      'Collaborative views hydrate from a fast regional read replica and subscribe to sequence-numbered WebSocket deltas without polling.',
    tradeoff:
      'Requires explicit version-vector conflict resolution on concurrent edits, avoiding heavy CRDT memory overhead for structured tabular data.',
    layers: [
      {
        tier: 'Browser',
        component: 'DuckDB-Wasm Local Store',
        detail: 'Executes instant client-side sorting, grouping, and optimistic row mutations.',
        latency: '2ms',
      },
      {
        tier: 'Transport',
        component: 'Multiplexed WebSocket Stream',
        detail: 'Streams Zstd-compressed binary diffs keyed by monotonic sequence ID.',
        latency: '18ms',
      },
      {
        tier: 'Fanout',
        component: 'NATS JetStream Broker',
        detail: 'Partitions tenant topics horizontally with automatic gap-replay support.',
        latency: '5ms',
      },
      {
        tier: 'Snapshot',
        component: 'Regional Read Replica',
        detail: 'Serves cold-boot hydration queries with zero impact on primary write IOPS.',
        latency: '12ms',
      },
    ],
  },
  {
    id: 'deploy',
    label: 'Deployment Topology',
    headline: 'Progressive canary delivery with automated SLO rollback',
    description:
      'Every commit builds deterministic containers verified against ephemeral Postgres branches before rolling out across 5%, 25%, and 100% traffic rings.',
    tradeoff:
      'Adds 4 minutes to CI merge-to-prod cycle to eliminate schema lock contention and catch tail-latency regressions pre-GA.',
    layers: [
      {
        tier: 'Build',
        component: 'Hermetic Container + SBOM',
        detail: 'Reproducible multi-stage build signed and attested before registry push.',
        latency: '45s',
      },
      {
        tier: 'Migration',
        component: 'Expand-Contract SQL Check',
        detail: 'Verifies zero exclusive table locks on shadow production schema clone.',
        latency: '18s',
      },
      {
        tier: 'Canary',
        component: '5% Shadow & Error-Budget Gate',
        detail: 'Compares P99 latency and 5xx rate against baseline over 10-minute window.',
        latency: '10m',
      },
      {
        tier: 'Global',
        component: 'Multi-Region Active-Active',
        detail: 'Promotes healthy pods across eu-west-2 and us-east-1 with DNS failover.',
        latency: '0ms',
      },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2024 — 2027',
    role: 'Staff Full Stack Engineer',
    company: 'Northbridge Cloud',
    location: 'London, UK',
    summary:
      'Technical lead for the compute control plane and customer observability console serving 1,400+ engineering teams.',
    deliverable:
      'Cut P95 scheduling latency by 64% and unified 4 legacy dashboards into one TypeScript design system.',
  },
  {
    period: '2021 — 2024',
    role: 'Senior Full Stack Engineer',
    company: 'Kestrel Clearing',
    location: 'London, UK',
    summary:
      'Architected high-throughput settlement pipelines, real-time treasury workbenches, and multi-currency Postgres ledgers.',
    deliverable:
      'Scaled peak daily clearing throughput 4.5x while maintaining 99.98% SLA across European banking rails.',
  },
  {
    period: '2019 — 2021',
    role: 'Full Stack Software Engineer',
    company: 'Verve Logistics',
    location: 'Manchester / Remote',
    summary:
      'Built route telemetry APIs, dispatch planning interfaces, and automated billing reconciliation services.',
    deliverable:
      'Reduced fleet telemetry ingestion cost by 70% through batched columnar Parquet storage.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Before Bright redesigned our scheduling console and placement journal, regional failovers required manual operator intervention. Within four months of his architecture rollout, failovers settled automatically in under four seconds and frontend support tickets dropped by half.',
    author: 'Hannah Lindstrom',
    role: 'VP of Platform Engineering',
    organization: 'Northbridge Cloud',
    context: 'Meridian Compute Fabric · 2026',
  },
  {
    quote:
      'Our reconciliation analysts were losing hours waiting on legacy dashboard queries during market close. Bright moved aggregations to an in-browser columnar engine and rebuilt the API contracts—turning 14-second waits into instant keyboard-driven triage.',
    author: 'David Okafor',
    role: 'Director of Clearing Operations',
    organization: 'Kestrel Clearing',
    context: 'Kestrel Financial Telemetry · 2025',
  },
];

export const WRITINGS: WritingItem[] = [
  {
    id: 'local-first-analytics',
    date: 'Nov 2026',
    topic: 'Frontend Systems',
    readTime: '6 min read',
    title: 'Replacing Server Pagination with DuckDB-Wasm for Operational Grids',
    excerpt:
      'Why shipping 18 MB of columnar Parquet slices to the browser beats chattering REST pagination for financial and telemetry workbenches.',
    sections: [
      {
        heading: 'The Pagination Tax on Dense Operational UIs',
        body: 'Traditional offset pagination breaks down the moment an analyst wants to cross-filter 80,000 settlement records by three columns and inspect live subtotals. Every filter change triggers a network round-trip, a skeleton flicker, and redundant database scans.',
      },
      {
        heading: 'Columnar Snapshots + Binary Delta Streams',
        body: 'By fetching an initial Zstd-compressed snapshot into DuckDB-Wasm and applying lightweight WebSocket row deltas in a dedicated Web Worker, filter and group-by operations settle in under 70ms while the main React thread stays locked at 60 fps.',
      },
      {
        heading: 'When Not to Do This',
        body: 'Datasets exceeding 250 MB per active session or strict row-level PII boundaries still belong behind server-side OLAP engines. The sweet spot is operational working sets between 10,000 and 500,000 rows.',
      },
    ],
  },
  {
    id: 'transactional-outbox-postgres',
    date: 'Aug 2026',
    topic: 'Distributed Systems',
    readTime: '5 min read',
    title: 'Practical Idempotency and Outbox Polling on Partitioned Postgres',
    excerpt:
      'Avoiding distributed two-phase commits by pairing deterministic idempotency keys with LISTEN/NOTIFY outbox relays.',
    sections: [
      {
        heading: 'Dual Writes Fail Quietly',
        body: 'Writing to Postgres and publishing to Kafka as two separate network calls guarantees eventual inconsistency under pod restarts. A single ACID transaction writing both the domain row and an outbox record eliminates the failure window.',
      },
      {
        heading: 'Keeping Polling Pressure Near Zero',
        body: 'Instead of hammering the primary database every 100ms, the relay worker subscribes to Postgres NOTIFY channels for sub-15ms wakeups and keeps a 5-second fallback sweep using SKIP LOCKED.',
      },
    ],
  },
  {
    id: 'zero-drift-contracts',
    date: 'Apr 2026',
    topic: 'Tooling & Compilers',
    readTime: '4 min read',
    title: 'One AST for Migrations, TypeScript Clients, and Trace Attributes',
    excerpt:
      'How unifying database schemas and API contracts cut cross-team integration bugs without slowing local iteration.',
    sections: [
      {
        heading: 'Contract Drift Is a Build Graph Problem',
        body: 'Manual OpenAPI YAML files fall out of sync within weeks of shipping. Treating a single strongly typed schema definition as the source of truth for SQL migrations, runtime encoders, and React hooks removes whole classes of runtime mismatches.',
      },
      {
        heading: 'Fast Feedback Matters Most',
        body: 'If codegen takes 15 seconds, engineers bypass it. Moving our AST compiler to Rust dropped full-monorepo regeneration to 110ms on save.',
      },
    ],
  },
];
