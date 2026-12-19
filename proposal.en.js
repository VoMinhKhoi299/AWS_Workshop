import { proposal as vi } from './proposal.js';

export const proposalEn = {
  ...vi,
  title: 'GHN Logistics Analytics Platform',
  vietnameseTitle: 'End-to-end logistics data platform for GHN',
  metadata: [
    { label: 'Scope', value: 'An end-to-end logistics data platform integrated with Giao Hang Nhanh (GHN)' },
    { label: 'Architecture', value: 'Webhook-first, event-driven, dual-path serving and analytical lakehouse' },
    { label: 'Project repository', value: 'GHN Logistics Analytics Platform', url: 'https://github.com/nguyendinhtanloc-Org/aws-workshop/' }
  ],
  summary: {
    description: 'GHN Logistics Analytics Platform collects shipment data, processes it near real time, preserves status history and provides data for operational reporting. The same source supports two audiences: customer support and operations teams looking up the current status of an order, and BI/management teams tracking delivery quality, returns, lead time and regional performance.',
    headers: ['Need', 'Operational serving', 'Analytical reporting'],
    rows: [
      ['Purpose', 'Fast lookup of an order’s current status', 'Track FADR, Return Rate, Lead Time, COD and Shipping Fee'],
      ['Data flow', 'Webhook → SQS FIFO → Lambda → DynamoDB', 'S3 / Iceberg → Athena → QuickSight'],
      ['Reliability', 'Conditional writes, state machine and DLQ', 'Raw backup, reconciliation, Iceberg history and replay']
    ],
    decisions: [
      'Webhook-first instead of continuous polling: GHN sends callbacks when an order is created or changes status. Scheduled reconciliation is a fallback for missed webhooks or connection interruptions.',
      'Separate serving paths: DynamoDB optimizes operational point lookups, while S3/Iceberg/Athena stores history and aggregates data for BI.',
      'Protect data throughout the platform: Raw backups, least privilege, masked views, PII-free Gold KPIs and redaction fences support audit and privacy requirements.'
    ],
    cost: 'Estimated platform cost: about $40 per month.'
  },
  context: {
    description: 'Logistics operations and data characteristics shape the platform architecture:',
    points: [
      'GHN does not provide a list-orders flow suitable for continuous polling. A DynamoDB Watchlist tracks open orders and removes them from reconciliation after a terminal state.',
      'Events can be duplicated or arrive out of order. A two-level state machine applies is_terminal > delivery_attempt > phase_rank > updated_at, protecting terminal states while allowing a valid redelivery.',
      'Sending events directly to a queue without first saving the original payload reduces recovery options. The Webhook Receiver writes to S3 Raw before continuing so payloads can be audited, replayed or backfilled.',
      'Shipment payloads contain recipient names, phone numbers and addresses. Raw data must be protected; BI uses masked views and Gold KPIs contain no PII.',
      'Raw retention must be managed: Standard for 30 days, then Glacier, and expiry after 365 days. Objects must be restored before replay or backfill.'
    ]
  },
  goals: [
    'Receive GHN shipment events through webhooks.',
    'Reduce data loss through Raw backups, a DLQ and reconciliation.',
    'Process events according to each order’s logical state progression.',
    'Provide fast point lookups through DynamoDB.',
    'Preserve status history and current state in Iceberg.',
    'Create Gold KPIs for QuickSight and business analysis.',
    'Provide masked views so BI users cannot see raw PII.',
    'Encrypt stored data, control access and support approved PII redaction.',
    'Enable local testing before deployment to AWS staging.'
  ],
  inScope: [
    'GHN Webhook Receiver, API Gateway, Daily Reconciliation Lambda, SQS FIFO, DLQ and replay.',
    'Processor Lambda, state machine, and DynamoDB Orders/Watchlist/Reconciliation State.',
    'S3 Raw/Bronze, Iceberg Silver/Gold, Athena v3, local Trino and Step Functions.',
    'QuickSight data sources and KPI queries, KMS, S3 lifecycle, IAM boundaries, masking, redaction, monitoring, alarms, budget guardrails and runbooks.'
  ],
  outOfScope: [
    'Product catalog, inventory and OMS management.',
    'Full payment processing and financial reconciliation.',
    'Management of GHN internal systems or formal third-party SLA commitments.',
    'Production deployment without the required account, approvals and operating procedures.'
  ],
  architecture: {
    headers: ['Layer', 'Technology', 'Role', 'Retention / protection'],
    rows: [
      ['Raw', 'S3', 'Original webhook, master-data and reconciliation payloads', 'KMS CMK, private bucket, 30 days Standard → Glacier, expiry after 365 days'],
      ['Bronze', 'S3 / Iceberg', 'Event metadata, raw URI and staging data; pipeline access only', 'Not queried directly by BI'],
      ['Silver order_events', 'Iceberg', 'Append-only shipment status history', 'Source for history and KPIs'],
      ['Silver orders', 'Iceberg', 'Current state of each order', 'Detailed data; BI accesses through a view'],
      ['Gold delivery_kpis', 'Iceberg', 'Aggregated daily/route KPIs without PII', 'Suitable for BI'],
      ['Serving', 'DynamoDB', 'Point lookup and operational state', 'Restricted access'],
      ['Failed', 'SQS DLQ', 'Records awaiting investigation and replay', '14-day retention']
    ]
  },
  figures: [
    {
      src: './assets/images/proposal/aws-architecture.png',
      alt: 'Overall GHN Logistics Analytics Platform architecture on AWS ap-southeast-1',
      caption: 'Overall serverless dual-path data lakehouse architecture on AWS (ap-southeast-1)',
      downloadUrl: 'https://nguyendinhtanloc-org.github.io/ndtloc_fcaj/files/aws-architecture.drawio.xml',
      downloadLabel: 'Download draw.io diagram (.xml)'
    }
  ],
  components: [
    { title: 'API Gateway and Webhook Receiver', details: ['Authenticate callbacks with HMAC or a shared token; parse, normalize and enrich data as needed.', 'Write original payloads to S3 Raw, add eligible orders to the Watchlist and publish normalized events to SQS FIFO.', 'The receiver does not calculate KPIs or directly update Silver/Gold tables.'] },
    { title: 'SQS FIFO and Reconciliation', details: ['Use order_code as MessageGroupId to sequence events for each order while processing different orders in parallel.', 'The reconciler reads non-terminal orders from the Watchlist, fetches snapshots on schedule and uses a fencing lease to prevent concurrent processing.', 'business_hash skips unchanged payloads; reconciliation recovers missed webhooks.'] },
    { title: 'Processor and DynamoDB', details: ['The processor validates payloads, normalizes statuses/timestamps, calculates delivery_attempt and phase_rank, applies the state machine and writes to DynamoDB.', 'DynamoDB supports point lookups using pk = ORDER#<order_code> and sk = <created_date>; the Watchlist and reconciliation state use separate access patterns.', 'Failed records go to the DLQ; Bronze metadata stores the raw URI and hash for traceability.'] },
    { title: 'Lakehouse, Athena and QuickSight', details: ['Data flow: Bronze events → bronze_staging.normalized_orders → MERGE order_events + MERGE orders → Gold delivery_kpis.', 'Athena v3 runs on AWS; Trino is the local harness for validating SQL and Iceberg before deployment.', 'QuickSight reads delivery_kpis and orders_masked; it does not directly access orders, Raw or Bronze.'] }
  ],
  costs: {
    headers: ['Service', 'Role', 'Estimated monthly cost'],
    rows: [
      ['API Gateway + Lambda', 'Receiver, Processor, Reconciliation', '~$1.20'],
      ['SQS FIFO + DLQ', 'Buffering, ordering and retries', '~$0.40'],
      ['S3', 'Raw/curated data and Iceberg metadata', '~$1.20'],
      ['DynamoDB', 'Serving lookup and Watchlist', '~$2.50'],
      ['Athena v3', 'MERGE, KPIs and BI queries', '~$1.50'],
      ['QuickSight', 'BI dashboards', '~$29.00'],
      ['KMS, CloudWatch, Secrets Manager', 'Security, logs and alerts', '~$4.50'],
      ['Estimated total', 'Full platform', '~$40/month']
    ]
  },
  costPrinciples: [
    'Avoid a NAT Gateway unless the workload requires private egress.',
    'Use Parquet, partition pruning and bytes-scanned limits.',
    'Transition Raw data to Glacier after 30 days and use DynamoDB On-Demand for variable loads.',
    'Enable budget alerts and review the CDK diff before deployment.'
  ],
  timeline: {
    headers: ['Phase', 'Work', 'Outcome'],
    rows: [
      ['Week 1', 'Local harness, Docker, LocalStack, MinIO and Trino', 'Local development environment'],
      ['Week 2', 'Webhook Receiver, SQS FIFO, Processor and state machine', 'Operational fast path'],
      ['Week 3', 'Bronze/Silver/Gold and Iceberg MERGE', 'Analytical lakehouse'],
      ['Week 4', 'Athena, Step Functions, maintenance and BI', 'Orchestration and dashboard path'],
      ['Week 5', 'Chaos tests, reconciliation tests and security review', 'Evidence and acceptance report']
    ]
  },
  teamDomains: [
    ['Ingestion & Integration', 'Webhooks, reconciliation, local harness and infrastructure integration.'],
    ['Operational Serving', 'Processor, DynamoDB, state machine and DLQ routing.'],
    ['Lakehouse & Analytics', 'Iceberg, Athena SQL, Gold KPIs, orchestration and BI data paths.'],
    ['Security & Compliance', 'KMS, lifecycle, IAM boundaries, masking, redaction and compliance evidence.'],
    ['Quality & BI', 'Chaos testing, reconciliation validation, KPI verification and dashboard kit.']
  ],
  milestones: [
    'Finalize the data contract and state machine.',
    'Set up the local environment and connect webhook → SQS FIFO → Processor.',
    'Create Bronze staging and Iceberg tables, then run Silver/Gold curation.',
    'Create masked views and BI queries; add KMS, lifecycle, IAM and redaction controls.',
    'Run local integration and chaos tests, review PRs and prepare AWS staging.'
  ],
  risks: {
    headers: ['Risk', 'Impact', 'Mitigation'],
    rows: [
      ['Lost webhook', 'Missing event', 'Raw backup, reconciliation, Watchlist and replay.'],
      ['Out-of-order event', 'Incorrect current state', 'FIFO, state machine and terminal immunity.'],
      ['New GHN status', 'Unmapped status', 'Assign unknown_state, monitor it and keep the pipeline running.'],
      ['PII exposure to BI or restored after redaction', 'Privacy or deletion requirement breach', 'Masked views, PII-free Gold, IAM boundaries, PII scans and the is_redacted fence.'],
      ['Large Athena scans or urgent Glacier reads', 'Higher cost or slower replay', 'Partition pruning, bytes-scanned cutoff and restore objects through the runbook.'],
      ['Iceberg commit conflict', 'Curation failure', 'Separate MERGE and maintenance schedules with Step Functions.'],
      ['Cross-module regression or outdated docs', 'Impact to modules or deployment', 'PR reviews, contract tests, full suite, ADR, synth and runbook synchronization.']
    ]
  },
  references: [
    { label: 'GitHub Repository: GHN Logistics Analytics Platform', url: 'https://github.com/nguyendinhtanloc-Org/aws-workshop/' },
    { label: 'Apache Iceberg Documentation', url: 'https://iceberg.apache.org/docs/latest/' },
    { label: 'Amazon Athena Iceberg Tables Guide', url: 'https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg.html' },
    { label: 'AWS CDK Python Reference', url: 'https://docs.aws.amazon.com/cdk/api/v2/python/' }
  ]
};

export function proposalForLanguage(language) {
  return language === 'en' ? proposalEn : vi;
}
