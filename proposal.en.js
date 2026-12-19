import { proposal as vi } from './proposal.js';

export const proposalEn = {
  ...vi,
  title: 'GHN Logistics Analytics Platform',
  vietnameseTitle: 'GHN Logistics Data Platform',
  teamMember: { name: 'Võ Minh Khôi', role: 'Member 4: Security & Compliance' },
  proposedBy: vi.proposedBy,
  metadata: [
    { label: 'System role', value: 'An enterprise and partner-integrated data platform for Giao Hang Nhanh (GHN) logistics operations', url: undefined },
    { label: 'Project source', value: 'GitHub Repository: GHN Logistics Analytics Platform', url: 'https://github.com/nguyendinhtanloc-Org/aws-workshop/' },
    { label: 'Status', value: 'Architecture finalized; local Docker testing completed (Trino + MinIO + Iceberg REST + LocalStack); AWS CDK deployment is in progress on AWS Staging' }
  ],
  summary: {
    description: 'The system ingests, processes, and analyzes GHN order data on AWS through two separate serving paths:',
    headers: ['Criterion', 'Operational Serving Path', 'Analytics Lakehouse Path'],
    rows: [
      ['Primary source', 'Webhook (GHN pushes events)', 'Webhook plus daily reconciliation at 03:00'],
      ['Serving storage', 'Amazon DynamoDB (single-order lookup)', 'Apache Iceberg on S3 (Bronze → Staging → Silver → Gold)'],
      ['Processing engine', 'AWS Lambda', 'Amazon Athena Engine v3 Serverless (MERGE INTO)'],
      ['Data freshness', '< 5 seconds', '<= 60 minutes'],
      ['Users', 'Customer support, Operations', 'BI / Analytics (Amazon QuickSight)']
    ],
    decisions: [
      'Webhook-first, polling only for reconciliation: Polling every 5 minutes across 60,000–90,000 open orders would generate 17–26 million API calls per day (about 200–300 calls per second) and would likely trigger GHN rate limits (429). The system therefore receives webhooks as the primary path and reconciles missed events once per day at 03:00.',
      'Apache Iceberg + Athena v3 Serverless instead of AWS Glue PySpark (ADR 005): Orders change status 5–7 times during their lifecycle, so row-level upserts are required. Athena v3 MERGE INTO provides the solution serverlessly for less than $2 per month, compared with Glue Spark clusters running hourly at $30–$60 per month.',
      'Never overwrite a terminal state (Two-Level State Machine): A delivered order or another terminal state is not overwritten by a late stale event, while a valid redelivery attempt (delivery_attempt = 2) remains allowed.'
    ],
    cost: 'Estimated platform cost: about $40 per month, within the $200 credit budget for three months.'
  },
  context: {
    description: 'Three characteristics of GHN order data determine the architecture:',
    points: [
      'Scale: about 30,000 orders per day and 60,000–90,000 open orders at any time.',
      'Mutable status: Each order moves through 5–7 statuses, so this is not purely append-only data.',
      'No list-orders API: Detail data can be fetched only when the order_code is known, so open orders (the Watchlist) must be managed as pipeline state in DynamoDB.'
    ]
  },
  goals: [
    'Capture 100% of status events for every order, even when a webhook is lost.',
    'Retrieve one order status from DynamoDB in less than 15 ms.',
    'Refresh operational KPI reports (FADR, Return Rate, OTDR, Lead Time) within 60 minutes.',
    'Comply with Personal Data Protection Law 91/2025/QH15: the BI tier must not see raw PII, using the orders_masked view and REDACTED workflow.'
  ],
  outOfScope: [
    'Product catalogs, inventory, and cash reconciliation are not managed.',
    'The platform does not replace an enterprise internal OMS.'
  ],
  architecture: {
    headers: ['Layer', 'Storage', 'Source of truth', 'Retention'],
    rows: [
      ['Raw', 'S3 raw/', 'Immutable backup of every original webhook/API payload', '30 days in Standard, then Glacier; expiry after 365 days'],
      ['Bronze & Staging', 'S3 bronze_staging/ (JSON + Iceberg)', 'Normalized input data and quarantine_records table', 'Rolling 7–30 day buffer'],
      ['Silver', 'Iceberg ghn_analytics.orders & order_events', 'Current order state plus immutable status history', 'Unlimited'],
      ['Gold', 'Iceberg ghn_analytics.delivery_kpis, shop_daily_kpis, route_kpis', 'Aggregated operational KPIs with no PII columns', 'Unlimited'],
      ['Serving', 'DynamoDB (orders, watchlist, state)', 'Sub-15 ms single-order lookup and distributed locking', 'Unlimited'],
      ['Errors (DLQ)', 'SQS DLQ', 'Malformed records retained for replay through replay_dlq.py', '14 days']
    ]
  },
  figures: [
    { ...vi.figures[0], alt: 'GHN Logistics Analytics Platform overall AWS architecture diagram in ap-southeast-1', caption: 'Figure 1: Serverless Dual-Path Architecture - GHN Logistics Analytics Platform on AWS (ap-southeast-1)', downloadLabel: 'Download draw.io diagram (.xml)' },
    { ...vi.figures[1], alt: 'Module 03 - Apache Iceberg Medallion Lakehouse architecture', caption: 'Figure 2: Module 03 - Medallion Data Lakehouse architecture on Apache Iceberg (Member 3)' }
  ],
  stateMachine: {
    precedence: vi.stateMachine.precedence,
    points: [
      'Terminal states are immutable: seven terminal states (delivered, returned, cancelled, lost, damage, scrap, exception) cannot be overwritten by stale events.',
      'Delivery attempt count: calculated from the historical log array (1 plus the number of earlier delivery_fail events). A later redelivery (attempt = 2) validly supersedes the failed attempt (attempt = 1).',
      'Lakehouse maintenance is scheduled separately to avoid Iceberg OCC conflicts: Step Functions runs MERGE every hour, while OPTIMIZE REWRITE DATA USING BIN_PACK and VACUUM run separately at 02:00 ICT each day.'
    ]
  },
  security: [
    'Encryption at rest: S3 Raw/Curated uses an AWS KMS customer-managed key with rotation; DynamoDB and SQS use AWS-managed KMS keys.',
    'BI masking: The ghn_analytics.orders_masked view masks to_phone (090*****89) and to_name (N***).',
    'Right to be forgotten: scripts/redact_order.py updates PII to REDACTED consistently across DynamoDB and Iceberg silver.orders.'
  ],
  tests: [
    '69/69 unit tests pass 100% offline (python3 run_tests.py).',
    'Six chaos scenarios (TC-01 to TC-06) run in the Docker harness (Trino 435 + MinIO + Iceberg REST + LocalStack) and verify FIFO sequencing, redelivery, stale-event protection, idempotency, log expansion, and Athena/Trino SQL parity.'
  ],
  costs: {
    headers: ['AWS service', 'Specification and expected load', 'Monthly cost (USD)'],
    rows: [
      ['API Gateway + Lambda', 'Webhook receiver (about 100k requests/month) + processor + reconciler', 'about $1.20'],
      ['SQS FIFO + DLQ', 'Ordered queue by order_code', 'about $0.40'],
      ['Amazon S3', '10 GB Raw (Glacier) + 20 GB Silver/Gold Iceberg', 'about $1.20'],
      ['Amazon DynamoDB', 'On-demand (about 1M writes + 2M reads/month)', 'about $2.50'],
      ['Amazon Athena v3 Serverless', '24 MERGE operations/day (about 50 MB scanned each) + BI queries', 'about $1.50'],
      ['Amazon QuickSight', '1 Author + Reader sessions', 'about $29.00'],
      ['KMS, CloudWatch, Secrets Manager', 'Key rotation, 14-day log retention, budget alerts', 'about $4.50'],
      ['Total', 'Full end-to-end platform', 'about $40.30/month']
    ]
  },
  references: vi.references
};

export function proposalForLanguage(language) {
  return language === 'en' ? proposalEn : vi;
}
