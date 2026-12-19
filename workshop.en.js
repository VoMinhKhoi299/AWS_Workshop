import { workshop as vi } from './workshop.js?v=4';

const exact = new Map([
  ['Workshop: GHN Logistics Analytics Platform – Data Lakehouse & Apache Iceberg', 'Workshop: GHN Logistics Analytics Platform – Data Lakehouse & Apache Iceberg'],
  ['Mã nguồn Workshop', 'Workshop source'],
  ['Dự án', 'Project'],
  ['Kiến trúc', 'Architecture'],
  ['Mã nguồn', 'Source repository'],
  ['Trạng thái triển khai', 'Implementation status'],
  ['Tổng Quan Kiến Trúc & ADR 005', 'Architecture Overview & ADR 005'],
  ['Chuẩn Bị Môi Trường Local Docker', 'Local Docker Environment Setup'],
  ['Khởi Tạo Lakehouse & Bảng Apache Iceberg (DDL)', 'Initialize the Lakehouse & Apache Iceberg Tables (DDL)'],
  ['Luồng Bronze & Bronze Staging Projection', 'Bronze & Bronze Staging Data Flow'],
  ['Tầng Silver & Two-Level State Machine', 'Silver Layer & Two-Level State Machine'],
  ['Tầng Gold KPIs & Bảo Trì', 'Gold KPIs & Maintenance'],
  ['Masking View & QuickSight BI', 'Masking View & QuickSight BI'],
  ['Hạ Tầng AWS CDK & Step Functions', 'AWS CDK & Step Functions Infrastructure'],
  ['Kiểm Thử Tự Động & Chaos Testing', 'Automated Testing & Chaos Testing'],
  ['Ước Tính Chi Phí', 'Cost Estimation'],
  ['Dọn Dẹp Tài Nguyên', 'Resource Cleanup'],
  ['Trạng thái triển khai', 'Implementation status'],
  ['Tổng Quan Kiến Trúc 5 Modules', 'Overview of the 5-Module Architecture'],
  ['Nội Dung 11 Chương Hướng Dẫn Thực Hành', '11 Practical Workshop Chapters'],
  ['Luồng Dữ Liệu & Kiến Trúc Chi Tiết', 'Data Flow & Detailed Architecture'],
  ['Mở Workshop nguồn', 'Open the source Workshop'],
  ['Tổng quan Workshop', 'Workshop overview'],
  ['Workshop GHN Logistics', 'GHN Logistics Workshop'],
  ['Data Lakehouse & Apache Iceberg', 'Data Lakehouse & Apache Iceberg'],
  ['aws-workshop', 'aws-workshop'],
  ['Cài đặt Python, Docker Compose (LocalStack, MinIO, Iceberg REST, Trino 435)', 'Set up Python and Docker Compose (LocalStack, MinIO, Iceberg REST, Trino 435)'],
  ['Tạo schema bronze_staging, ghn_analytics và các bảng Iceberg phân vùng', 'Create bronze_staging and ghn_analytics schemas and partitioned Iceberg tables'],
  ['Lưu JSON bất biến, cách ly dữ liệu lỗi và chiếu dữ liệu sang Staging', 'Store immutable JSON, isolate invalid data and project it into Staging'],
  ['Xử lý order_events bất biến và orders chống clock-skew / stale out-of-order', 'Process immutable order_events and protect current order state from clock skew and stale out-of-order events'],
  ['Tổng hợp KPIs và bảo trì bảng Iceberg bằng OPTIMIZE / VACUUM', 'Aggregate KPIs and maintain Iceberg tables with OPTIMIZE / VACUUM'],
  ['Che mờ PII theo Luật 91/2025 và hiển thị bộ 7 KPI trên QuickSight', 'Mask PII under Law 91/2025 and present the 7 KPI groups in QuickSight'],
  ['Triển khai AnalyticsStack: Glue Catalog, Athena v3 Workgroup & 2 State Machines', 'Deploy AnalyticsStack: Glue Catalog, Athena v3 Workgroup and 2 State Machines'],
  ['Chạy 69 Unit Tests, validate_lakehouse.py, verify_webhook_replay.py & 6 Chaos Tests', 'Run 69 Unit Tests, validate_lakehouse.py, verify_webhook_replay.py and 6 Chaos Tests'],
  ['Bảng chi phí chi tiết từng dịch vụ & tối ưu chi phí Lakehouse dưới $2/tháng', 'Detailed service cost table and Lakehouse cost optimization below $2/month'],
  ['Tắt môi trường Docker local và thu hồi tài nguyên AWS CDK', 'Stop the local Docker environment and remove AWS CDK resources'],
  ['Đã kiểm thử hoàn chỉnh trên môi trường Local Docker (LocalStack + MinIO + Iceberg REST + Trino 435) với 69/69 Unit Tests & 6/6 Chaos Tests; hạ tầng AWS CDK (Python) đã vượt qua cdk synth và đang trong quá trình triển khai lên AWS Staging.', 'The complete Local Docker environment (LocalStack + MinIO + Iceberg REST + Trino 435) passed 69/69 Unit Tests and 6/6 Chaos Tests. The AWS CDK infrastructure in Python passed cdk synth and is being deployed to AWS Staging.']
  ,
  ['Hướng Dẫn Dọn Dẹp Tài Nguyên (Clean-up)', 'Resource Cleanup Guide'],
  ['Sau khi hoàn thành kiểm thử hoặc kết thúc phiên demo, thực hiện đầy đủ các bước dưới đây để thu hồi triệt để toàn bộ tài nguyên trên AWS và Local Docker, tránh phát sinh chi phí ngoài ý muốn.', 'After testing or a demo, follow all the steps below to remove every AWS and local Docker resource and avoid unexpected charges.'],
  ['Lưu ý quan trọng: Các tài nguyên lưu trữ dữ liệu cốt lõi trong CDK (S3 Buckets, DynamoDB Tables, KMS CMKs, SQS DLQs và Secrets Manager) được cấu hình RemovalPolicy.RETAIN để bảo vệ dữ liệu production. Do đó, chạy cdk destroy --all chỉ xóa phần tính toán - bắt buộc thực hiện thêm Bước 2 để dọn sạch các tài nguyên giữ lại.', 'Important: Core data resources in CDK (S3 Buckets, DynamoDB Tables, KMS CMKs, SQS DLQs and Secrets Manager) use RemovalPolicy.RETAIN to protect production data. Running cdk destroy --all removes the compute resources only, so Step 2 is required to delete retained resources.'],
  ['Phần A — Dọn Dẹp Tài Nguyên Trên AWS', 'Part A — Clean Up AWS Resources'],
  ['Bước 1: Hủy Toàn Bộ 5 AWS CDK Stacks', 'Step 1: Destroy All 5 AWS CDK Stacks'],
  ['Bước 2: Xóa Các Tài Nguyên Có RemovalPolicy.RETAIN', 'Step 2: Delete Resources with RemovalPolicy.RETAIN'],
  ['2.1. Làm rỗng và xóa S3 Buckets (raw, curated, athena-results)', '2.1. Empty and delete S3 Buckets (raw, curated, athena-results)'],
  ['2.2. Xóa các bảng DynamoDB (orders, watchlist, recon-state)', '2.2. Delete DynamoDB tables (orders, watchlist, recon-state)'],
  ['2.3. Xóa các SQS Dead-Letter Queues (ingest-dlq, webhook-dlq, processing-dlq)', '2.3. Delete SQS Dead-Letter Queues (ingest-dlq, webhook-dlq, processing-dlq)'],
  ['2.4. Xóa Secrets trong AWS Secrets Manager ($0.40/secret/tháng)', '2.4. Delete AWS Secrets Manager secrets ($0.40/secret/month)'],
  ['2.5. Lên lịch xóa khóa AWS KMS CMK ($1.00/key/tháng)', '2.5. Schedule AWS KMS CMK deletion ($1.00/key/month)'],
  ['2.6. Xóa AWS Glue Database & CloudWatch Log Groups', '2.6. Delete the AWS Glue database and CloudWatch log groups'],
  ['Bước 3: Hủy Amazon QuickSight (Nếu Đã Kích Hoạt Cho Demo)', 'Step 3: Cancel Amazon QuickSight if Enabled for the Demo'],
  ['Bước 4: Kiểm Tra Lại Trên AWS Billing & Cost Explorer', 'Step 4: Verify AWS Billing and Cost Explorer'],
  ['Phần B — Dọn Dẹp Môi Trường Local Docker', 'Part B — Clean Up the Local Docker Environment']
]);

const replacements = [
  [/Đã kiểm thử hoàn chỉnh/g, 'Completed testing for'],
  [/hạ tầng/g, 'infrastructure'],
  [/triển khai/g, 'deployment'],
  [/môi trường/g, 'environment'],
  [/Cài đặt/g, 'Set up'],
  [/Tạo/g, 'Create'],
  [/bảng/g, 'tables'],
  [/phân vùng/g, 'partitioned'],
  [/bất biến/g, 'immutable'],
  [/cách ly/g, 'isolate'],
  [/dữ liệu/g, 'data'],
  [/sang/g, 'to'],
  [/chiếu/g, 'project'],
  [/Xử lý/g, 'Process'],
  [/chống/g, 'protect against'],
  [/Tổng hợp/g, 'Aggregate'],
  [/Che mờ/g, 'Mask'],
  [/hiển thị/g, 'present'],
  [/theo/g, 'under'],
  [/Chạy/g, 'Run'],
  [/Bảng/g, 'Table'],
  [/chi phí/g, 'cost'],
  [/chi tiết/g, 'detailed'],
  [/từng/g, 'for each'],
  [/tối ưu/g, 'optimization'],
  [/dưới/g, 'below'],
  [/Tắt/g, 'Stop'],
  [/thu hồi/g, 'remove'],
  [/Mã nguồn/g, 'Source'],
  [/Trạng thái/g, 'Status'],
  [/hướng dẫn/g, 'guide'],
  [/thực hành/g, 'practical'],
  [/Lưu/g, 'Store'],
  [/lỗi/g, 'invalid'],
  [/luật/g, 'Law'],
  [/Kiến trúc Tổng thể Serverless Dual-Path/g, 'Serverless dual-path overall architecture'],
  [/Kiến trúc chi tiết/g, 'Detailed architecture'],
  [/Cơ chế tính phí/g, 'Pricing model'],
  [/Chi phí ước tính/g, 'Estimated cost'],
  [/Mục đích & Chiến lược phân vùng/g, 'Purpose & partitioning strategy'],
  [/Tầng/g, 'Layer'],
  [/Trình bày/g, 'Description'],
  [/Thành phần cốt lõi/g, 'Core component'],
  [/Trọng tâm/g, 'Core module'],
  [/Phụ trách/g, 'Owner'],
  [/Trạng thái/g, 'Status'],
  [/Vai trò/g, 'Role'],
  [/Tóm/g, 'Summary'],
  [/Kiểm thử/g, 'Testing'],
  [/Kịch bản/g, 'Scenario'],
  [/Kết quả/g, 'Result'],
  [/Kết quả kỳ vọng/g, 'Expected result'],
  [/Dữ liệu/g, 'Data'],
  [/Kiến trúc/g, 'Architecture'],
  [/Tài nguyên/g, 'Resources'],
  [/Chi phí/g, 'Cost'],
  [/Bảo trì/g, 'Maintenance'],
  [/Hướng dẫn/g, 'Guide'],
  [/Mở/g, 'Open'],
  [/Chương/g, 'Chapter'],
  [/Tải/g, 'Download'],
  [/Thời gian/g, 'Time'],
  [/Xác nhận/g, 'Confirmation'],
  [/Môi trường/g, 'Environment'],
  [/Cơ sở dữ liệu/g, 'Database'],
  [/Mã/g, 'Code'],
  [/Tổng cộng/g, 'Total'],
  [/Dịch vụ/g, 'Service'],
  [/tháng/g, 'month'],
  [/ngày/g, 'day'],
  [/thực tế/g, 'practice'],
  [/dữ liệu/g, 'data'],
  [/kiến trúc/g, 'architecture'],
  [/tài nguyên/g, 'resources'],
  [/bảo mật/g, 'security'],
  [/bảo trì/g, 'maintenance'],
  [/kiểm thử/g, 'testing'],
  [/hướng dẫn/g, 'guide'],
  [/môi trường/g, 'environment'],
  [/và/g, 'and'],
  [/Các/g, 'The'],
  [/các/g, 'the'],
  [/của/g, 'of'],
  [/trên/g, 'on'],
  [/cho/g, 'for'],
  [/đã/g, ''],
  [/toàn bộ/g, 'all'],
  [/đến/g, 'to'],
  [/trong/g, 'in'],
  [/với/g, 'with'],
  [/được/g, ''],
  [/để/g, 'to'],
  [/một/g, 'a'],
  [/những/g, 'the'],
  [/là/g, 'is'],
  [/sau/g, 'after'],
  [/trước/g, 'before'],
  [/cần/g, 'must'],
  [/có/g, 'has']
];

function translateText(value) {
  if (typeof value !== 'string') return value;
  if (exact.has(value)) return exact.get(value);
  let text = value;
  for (const [pattern, replacement] of replacements) text = text.replace(pattern, replacement);
  return text.replace(/\s{2,}/g, ' ').trim();
}

function translateValue(value) {
  if (typeof value === 'string') {
    if (/^https?:\/\//.test(value) || /^\.?\//.test(value)) return value;
    return translateText(value);
  }
  if (Array.isArray(value)) return value.map(translateValue);
  if (value && typeof value === 'object') {
    const output = {};
    for (const [key, child] of Object.entries(value)) {
      if (key === 'text' && value.type === 'code') output[key] = child;
      else if (key === 'url' || key === 'src' || key === 'slug' || key === 'id') output[key] = child;
      else output[key] = translateValue(child);
    }
    return output;
  }
  return value;
}

export const workshopEn = {
  ...translateValue(JSON.parse(JSON.stringify(vi))),
  title: 'Workshop: GHN Logistics Analytics Platform – Data Lakehouse & Apache Iceberg',
  sourceUrl: vi.sourceUrl,
  metadata: [
    { label: 'Project', value: 'GHN Logistics Analytics Platform' },
    { label: 'Architecture', value: 'Webhook-first, event-driven, Apache Iceberg, Athena v3, DynamoDB and QuickSight' },
    { label: 'Source repository', value: 'aws-workshop', url: 'https://github.com/nguyendinhtanloc-Org/aws-workshop/' }
  ],
  overview: 'This Workshop explains how to build and validate the complete logistics data platform, from ingestion and operational serving to the analytical lakehouse, BI, security and resilience. The goal is to understand how the system handles failures, duplicates, out-of-order events, personal data, access boundaries and cost constraints.',
  flow: ['GHN Webhook', 'API Gateway / Webhook Receiver', 'S3 Raw + SQS FIFO', 'Processor Lambda', 'DynamoDB + Bronze', 'Iceberg Silver', 'Gold KPI / Masked View', 'QuickSight'],
  goals: [
    'Explain the end-to-end data flow and the difference between operational and analytical serving.',
    'Combine S3, SQS, Lambda, DynamoDB, Iceberg, Athena and QuickSight in one architecture.',
    'Understand the data contract, PII fields, state machine and idempotency.',
    'Validate masked views, the BI data boundary, KMS, S3 lifecycle, IAM boundaries and redaction.',
    'Run the local pipeline before preparing an AWS staging deployment.'
  ],
  problems: [
    { title: 'Prevent data loss', text: 'Write to S3 Raw before sending events to SQS; use the DLQ for failed records and reconciliation for missed events. Replay must support dry-run and preserve payloads.' },
    { title: 'Keep order state correct', text: 'SQS FIFO sequences events by order; the Processor and Lakehouse state machine protect against stale events, terminal-state overwrites and duplicate writes.' },
    { title: 'Keep raw PII out of BI', text: 'The orders table is a protected surface. BI uses orders_masked and delivery_kpis; the masked view must preserve REDACTED values.' },
    { title: 'Make redaction durable', text: 'Redaction updates DynamoDB and Iceberg, sets is_redacted=true and prevents later write paths from restoring PII.' }
  ],
  architecture: [
    { title: 'Ingestion', items: ['GHN calls the Webhook Receiver through API Gateway; the receiver authenticates callbacks.', 'Write payloads to S3 Raw, then publish events to SQS FIFO with MessageGroupId = order_code.', 'The reconciler uses a Watchlist and fencing lease.'] },
    { title: 'Processing and serving', items: ['The Processor reads SQS events; the Transformer normalizes status, timestamps, numeric fields and delivery attempts.', 'OrderWriter uses conditional expressions for DynamoDB; malformed records and write failures go to the DLQ.', 'The Bronze writer stores the raw URI and hash for traceability.'] },
    { title: 'Lakehouse', items: ['Bronze stores event metadata and raw object references; Bronze staging flattens JSON and normalizes types.', 'Silver order_events is append-only history; Silver orders stores current state.', 'Gold delivery_kpis contains no PII; Athena/Trino runs MERGE, KPI refresh and maintenance.'] }
  ],
  security: {
    encryption: ['S3 Raw uses RawDataKey; S3 Curated uses CuratedDataKey; rotation is enabled for both keys.', 'S3 enables Block Public Access, SSL enforcement and versioning; Raw transitions from Standard to Glacier after 30 days and expires after 365 days.', 'DynamoDB/SQS use AWS-managed KMS encryption within the agreed scope.'],
    masking: ['to_name → N***', 'to_phone → 090*****89', 'to_address → excluded from orders_masked', 'REDACTED → preserved'],
    access: ['BI Analyst: orders_masked and delivery_kpis only.', 'Customer Support/Operations: business-scoped point lookup.', 'Processor/Reconciler: least privilege for pipeline paths.', 'Athena/Step Functions: required curation permissions.', 'Security/Admin: audit and approved redaction.'],
    forgotten: ['Redaction sets to_name, to_phone and to_address to REDACTED in DynamoDB Orders and Iceberg orders.', 'Set is_redacted=true and redacted_at; redact_order.py defaults to dry-run and supports --apply and idempotency.'],
    audit: ['scan_pii.py checks masked views, Gold SQL, BI SQL, sanitized fixtures and log patterns that could expose raw order data.']
  },
  timeline: [
    { title: 'Step 1 — Review documentation and data contract', items: ['Review the Proposal, ADR, architecture and data contract.', 'Identify each layer’s source of truth, PII fields and access boundaries.'] },
    { title: 'Step 2 — Set up the local environment', items: ['LocalStack emulates S3, DynamoDB, SQS and required AWS APIs.', 'MinIO stores objects; Iceberg REST manages the catalog; Trino provides the SQL engine.'], code: 'docker compose up -d\npython3 scripts/init_local_env.py\npython3 scripts/init_lakehouse_local.py' },
    { title: 'Step 3 — Seed and run sample data', items: ['Seed GHN demo events, project Bronze to staging, and refresh Silver and Gold.', 'Check current state, event history and KPI output.'] },
    { title: 'Step 4 — Validate BI and masking', items: ['Create orders_masked and run scripts/verify_bi_kpis.py.', 'Check masked names/phone numbers and confirm BI contains no raw phone numbers.'] },
    { title: 'Step 5 — Validate CDK and lifecycle', items: ['Run cdk synth --app "python3 cdk/app.py".', 'Verify the 30-day Glacier transition, 365-day expiration and enabled KMS key rotation.'] },
    { title: 'Step 6 — Validate redaction', items: ['Create a DynamoDB item with synthetic PII; run a redaction dry-run, then --apply.', 'Verify REDACTED in DynamoDB and Iceberg, refresh Silver, confirm PII does not return and confirm a repeat run reports already-redacted.'] },
    { title: 'Step 7 — Review and hand over', items: ['Run the PII scan, validate fixtures and run the full test suite; review shared Processor/Iceberg contracts.', 'Create a PR to develop and document local verification plus outstanding AWS staging checks.'] }
  ],
  modules: {
    headers: ['Domain', 'Scope', 'Key deliverables'],
    rows: [
      ['Ingestion', 'Webhook, reconciliation and event intake', 'Webhook Receiver, Reconciliation, Watchlist, SQS FIFO'],
      ['Serving', 'Shipment state processing and operational lookup', 'Transformer, DynamoDB writer, state machine, DLQ routing'],
      ['Lakehouse', 'History, current state and analytics', 'Iceberg schema, staging, MERGE, Gold KPIs, maintenance'],
      ['Security / Compliance', 'Data protection and access control', 'KMS/lifecycle, masking, IAM matrix, redaction, PII scan'],
      ['QA / BI', 'Reliability validation and KPI delivery', 'Chaos suite, reconciliation checks, KPI verification, dashboard kit']
    ]
  },
  figures: [
    {
      src: './assets/images/proposal/aws-architecture.png',
      alt: 'Overall GHN Logistics Analytics Platform architecture on AWS ap-southeast-1',
      caption: 'Overall serverless dual-path data lakehouse architecture on AWS (ap-southeast-1)',
      links: [{ label: 'Download draw.io diagram (.xml)', url: 'https://nguyendinhtanloc-org.github.io/ndtloc_fcaj/files/aws-architecture.drawio.xml' }]
    }
  ],
  securityDeliverables: [
    'ADR 006 and security/compliance documentation.',
    'BaseStack KMS/lifecycle controls and sql/05_create_masked_views.sql.',
    'docs/iam-role-matrix.md and persona-based access.',
    'scripts/redact_order.py, scripts/scan_pii.py and sql/08_add_redaction_columns.sql.',
    'Redaction fence in Processor/Iceberg MERGE, runbook and compliance evidence.'
  ],
  limitations: [
    'cdk synth validates templates only; it does not change an AWS account.',
    'LocalStack, MinIO and Trino do not fully replace real AWS services.',
    'Production Athena uses a dynamic view; a local Trino fallback may materialize a masked table that must be rebuilt after source changes.',
    'Verify IAM Analyst AccessDenied behavior and audit CloudWatch logs after deploying Lambda to AWS staging.',
    'Never place real credentials or PII in fixtures, logs, Git or the website.',
    'Restore Raw objects from Glacier before replay or backfill.'
  ]
};

export function workshopForLanguage(language) {
  return language === 'en' ? workshopEn : vi;
}
