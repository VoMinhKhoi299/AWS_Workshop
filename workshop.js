const workshopBase = 'https://nguyendinhtanloc-org.github.io/ndtloc_fcaj/5-workshop/';
const workshopImages = 'https://nguyendinhtanloc-org.github.io/ndtloc_fcaj/images/5-Workshop/';

export const workshop = {
  title: 'Workshop: GHN Logistics Analytics Platform – Data Lakehouse & Apache Iceberg',
  sourceUrl: `${workshopBase}`,
  metadata: [
    { label: 'Dự án', value: 'GHN Logistics Analytics Platform' },
    { label: 'Kiến trúc', value: 'Webhook-first, event-driven, Apache Iceberg, Athena v3, DynamoDB và QuickSight' },
    { label: 'Mã nguồn', value: 'aws-workshop', url: 'https://github.com/nguyendinhtanloc-Org/aws-workshop/' }
  ],
  overview: 'Workshop trình bày cách dựng và kiểm chứng toàn bộ nền tảng dữ liệu logistics, từ ingestion và operational serving đến analytical lakehouse, BI, bảo mật và khả năng phục hồi. Mục tiêu là hiểu cách toàn hệ thống phối hợp khi có lỗi, duplicate, event sai thứ tự, dữ liệu cá nhân và các giới hạn về quyền truy cập/chi phí.',
  flow: ['GHN Webhook', 'API Gateway / Webhook Receiver', 'S3 Raw + SQS FIFO', 'Processor Lambda', 'DynamoDB + Bronze', 'Iceberg Silver', 'Gold KPI / Masked View', 'QuickSight'],
  goals: [
    'Giải thích end-to-end data flow và sự khác nhau giữa operational serving với analytical serving.',
    'Kết hợp S3, SQS, Lambda, DynamoDB, Iceberg, Athena và QuickSight trong một kiến trúc thống nhất.',
    'Nhận biết data contract, trường PII, state machine và idempotency.',
    'Kiểm tra masked view, BI data boundary, KMS, S3 lifecycle, IAM boundary và redaction.',
    'Chạy pipeline local trước khi chuẩn bị triển khai AWS staging.'
  ],
  prerequisites: [
    'Python >= 3.11, Docker Desktop/Docker Compose, Git và một terminal.',
    'AWS CLI và AWS CDK CLI chỉ cần khi synth/deploy hoặc kiểm tra AWS staging.',
    'Biết cơ bản về JSON, SQL, IAM và command line.',
    'Local harness có thể chạy bằng LocalStack, MinIO, Iceberg REST và Trino mà chưa cần deploy AWS thật.'
  ],
  learningPath: [
    'Hiểu bài toán, data contract và data flow.',
    'Dựng local environment.',
    'Chạy ingestion, operational serving và lakehouse.',
    'Kiểm tra state machine, idempotency, masking và redaction.',
    'Review kết quả, chuẩn bị staging và cleanup.'
  ],
  problems: [
    { title: 'Không mất dữ liệu', text: 'S3 Raw được ghi trước khi event vào SQS; DLQ giữ record lỗi; reconciliation bù event thiếu. Replay cần dry-run và không được làm mất payload.' },
    { title: 'Trạng thái đơn chính xác', text: 'SQS FIFO giữ thứ tự theo đơn; Processor và Lakehouse dùng state machine để chống stale event, terminal overwrite và duplicate write.' },
    { title: 'BI không thấy PII thô', text: 'Bảng orders là protected surface. BI chỉ dùng orders_masked và delivery_kpis; masked view phải giữ nguyên giá trị REDACTED.' },
    { title: 'Redaction bền vững', text: 'Redaction cập nhật DynamoDB và Iceberg, đặt is_redacted=true và ngăn các write path sau đó khôi phục PII.' }
  ],
  architecture: [
    { title: 'Ingestion', items: ['GHN gọi Webhook Receiver qua API Gateway; Receiver xác thực callback.', 'Payload được ghi vào S3 Raw rồi event được đưa vào SQS FIFO với MessageGroupId = order_code.', 'Reconciler dùng Watchlist và fencing lease để đối soát.'] },
    { title: 'Processing và serving', items: ['Processor đọc event từ SQS; Transformer chuẩn hóa status, timestamp, numeric fields và delivery attempt.', 'OrderWriter ghi DynamoDB bằng conditional expression; record malformed hoặc write failure được đưa vào DLQ.', 'Bronze writer lưu raw URI và hash để truy vết.'] },
    { title: 'Lakehouse', items: ['Bronze giữ event metadata và raw object reference; Bronze staging làm phẳng JSON và chuẩn hóa kiểu dữ liệu.', 'Silver order_events là lịch sử append-only; Silver orders là current state.', 'Gold delivery_kpis không có PII; Athena/Trino chạy MERGE, refresh KPI và maintenance.'] }
  ],
  security: {
    encryption: ['S3 Raw dùng RawDataKey; S3 Curated dùng CuratedDataKey; cả hai key bật rotation.', 'S3 bật Block Public Access, SSL enforcement và versioning; Raw chuyển Standard → Glacier sau 30 ngày và hết hạn sau 365 ngày.', 'DynamoDB/SQS dùng AWS-managed KMS encryption theo scope đã chốt.'],
    masking: ['to_name → N***', 'to_phone → 090*****89', 'to_address không xuất hiện trong orders_masked', 'REDACTED được giữ nguyên.'],
    access: ['BI Analyst: chỉ orders_masked và delivery_kpis.', 'CSKH/Operations: point lookup theo nghiệp vụ.', 'Processor/Reconciler: quyền tối thiểu cho pipeline path.', 'Athena/Step Functions: quyền curation cần thiết.', 'Security/Admin: audit và redaction theo approval.'],
    forgotten: ['Redaction cập nhật to_name, to_phone, to_address thành REDACTED trên DynamoDB Orders và Iceberg orders.', 'Đặt is_redacted=true và redacted_at; redact_order.py mặc định dry-run, hỗ trợ --apply và idempotency.'],
    audit: ['scan_pii.py kiểm tra masked view, Gold SQL, BI SQL, sanitized fixtures và log pattern có thể in raw order.']
  },
  timeline: [
    { title: 'Bước 1 — Đọc tài liệu và data contract', items: ['Đọc Proposal, ADR, architecture và data contract.', 'Xác định source of truth từng lớp, trường PII và data access boundary.'] },
    { title: 'Bước 2 — Dựng local environment', items: ['LocalStack mô phỏng S3, DynamoDB, SQS và AWS APIs cần thiết.', 'MinIO lưu object; Iceberg REST quản lý catalog; Trino cung cấp SQL engine.'], code: 'docker compose up -d\npython3 scripts/init_local_env.py\npython3 scripts/init_lakehouse_local.py' },
    { title: 'Bước 3 — Seed và chạy pipeline mẫu', items: ['Seed GHN demo events; project Bronze sang staging; refresh Silver và Gold.', 'Kiểm tra current state, event history và KPI output.'] },
    { title: 'Bước 4 — Kiểm tra BI và masking', items: ['Tạo orders_masked và chạy scripts/verify_bi_kpis.py.', 'Kiểm tra name/phone đã mask; xác nhận BI không có số điện thoại dạng thô.'] },
    { title: 'Bước 5 — Kiểm tra CDK và lifecycle', items: ['Chạy cdk synth --app "python3 cdk/app.py".', 'Xác nhận Glacier transition 30 ngày, expiration 365 ngày và KMS key rotation đã bật.'] },
    { title: 'Bước 6 — Kiểm tra redaction', items: ['Tạo DynamoDB item với PII giả lập; chạy redaction dry-run rồi --apply.', 'Xác minh DynamoDB và Iceberg đều có REDACTED; refresh Silver, bảo đảm PII không hồi sinh và lần chạy lặp trả already-redacted.'] },
    { title: 'Bước 7 — Review và bàn giao', items: ['Chạy PII scan, validate fixtures và full test suite; review shared contract giữa Processor/Iceberg.', 'Tạo PR vào develop và ghi rõ local verification cùng các bước cần xác nhận trên AWS staging.'] }
  ],
  securityDeliverables: [
    'ADR 006 và tài liệu security/compliance.',
    'BaseStack KMS/lifecycle controls và sql/05_create_masked_views.sql.',
    'docs/iam-role-matrix.md cùng quyền truy cập theo persona.',
    'scripts/redact_order.py, scripts/scan_pii.py và sql/08_add_redaction_columns.sql.',
    'Redaction fence ở Processor/Iceberg MERGE, runbook và compliance evidence.'
  ],
  limitations: [
    'cdk synth chỉ kiểm tra template, chưa thay đổi AWS account.',
    'LocalStack, MinIO và Trino không thay thế hoàn toàn AWS thật.',
    'Athena production dùng view động; local Trino fallback có thể materialize masked table nên cần rebuild sau khi source thay đổi.',
    'IAM Analyst AccessDenied và CloudWatch log audit cần được xác minh sau khi Lambda deploy lên AWS staging.',
    'Không đưa credentials hoặc PII thật vào fixture, log, Git hay website.',
    'Raw đã chuyển Glacier cần được restore trước khi replay/backfill.'
  ],
  modules: {
    headers: ['Module / domain', 'Phạm vi', 'Deliverables chính'],
    rows: [
      ['Ingestion', 'Webhook, reconciliation và event intake', 'Webhook Receiver, Reconciliation, Watchlist, SQS FIFO'],
      ['Serving', 'Xử lý trạng thái vận đơn và truy vấn vận hành', 'Transformer, DynamoDB writer, state machine, DLQ routing'],
      ['Lakehouse', 'Lưu lịch sử, current state và phân tích', 'Iceberg schema, staging, MERGE, Gold KPI, maintenance'],
      ['Security / Compliance', 'Bảo vệ dữ liệu và kiểm soát truy cập', 'KMS/lifecycle, masking, IAM matrix, redaction, PII scan'],
      ['QA / BI', 'Kiểm chứng độ tin cậy và phân phối KPI', 'Chaos suite, reconciliation checks, KPI verification, dashboard kit']
    ]
  },
  figures: [
    {
      src: './assets/images/proposal/aws-architecture.png',
      alt: 'Kiến trúc tổng thể GHN Logistics Analytics Platform trên AWS ap-southeast-1',
      caption: 'Kiến trúc tổng thể Serverless Dual-Path Data Lakehouse trên AWS (ap-southeast-1)',
      links: [{ label: 'Tải file sơ đồ draw.io (.xml)', url: 'https://nguyendinhtanloc-org.github.io/ndtloc_fcaj/files/aws-architecture.drawio.xml' }]
    }
  ],
  chapters: [
    {
      id: '5.0',
      title: 'Bắt Đầu Với Workshop: Bài Toán & Data Flow End-to-End',
      slug: '5.0-workshop-guide',
      description: 'Mục tiêu, phạm vi và cách đọc toàn bộ GHN Logistics Analytics Platform',
      sections: [
        {
          title: '1. Workshop này giải quyết bài toán gì?',
          blocks: [
            { type: 'paragraph', text: 'GHN Logistics Analytics Platform nhận dữ liệu vận đơn từ GHN, phục vụ hai nhóm nhu cầu: CSKH/Operations cần tra cứu trạng thái hiện tại của một đơn hàng; BI và quản lý cần theo dõi chất lượng giao hàng, tỷ lệ hoàn, lead time và các chỉ số theo ngày, shop hoặc tuyến. Dữ liệu có thể bị trùng, đến sai thứ tự hoặc bị mất trong quá trình truyền, đồng thời payload có thể chứa PII của người nhận.' },
            { type: 'list', items: [
              'Ingestion: GHN Webhook → API Gateway/Webhook Receiver → S3 Raw + SQS FIFO.',
              'Operational serving: Processor + two-level state machine → DynamoDB point lookup và Watchlist.',
              'Analytical serving: Bronze → Staging → Iceberg Silver → Gold KPI, masked view và QuickSight.',
              'Cross-cutting controls: KMS, IAM least privilege, lifecycle, masking, redaction, monitoring và budget guardrails.'
            ] }
          ]
        },
        {
          title: '2. Kết quả mong đợi sau Workshop',
          blocks: [
            { type: 'paragraph', text: 'Sau Workshop, người học không chỉ chạy được pipeline mà còn giải thích được vì sao từng lớp tồn tại, dữ liệu đi qua những đâu và bước nào cần kiểm chứng trước khi chuyển sang AWS staging.' },
            { type: 'list', items: [
              'Mô tả được đường đi của một webhook từ GHN đến DynamoDB và Iceberg.',
              'Phân biệt operational serving với analytical serving.',
              'Hiểu vai trò của Raw, Bronze, Silver và Gold.',
              'Giải thích MessageGroupId, state machine, terminal state và idempotency.',
              'Kiểm tra masked view, data access boundary và redaction.'
            ] }
          ]
        }
      ]
    },
    {
      id: '5.1',
      title: 'Tổng Quan Kiến Trúc & ADR 005',
      slug: '5.1-workshop-overview',
      description: 'Kiến trúc 5 module & lý do chọn Athena v3 Serverless Iceberg thay Glue PySpark',
      sections: [
        {
          title: '1. Bối Cảnh Dự Án & Luồng Dữ Liệu End-to-End',
          blocks: [
            { type: 'paragraph', text: 'GHN Logistics Analytics Platform là nền tảng dữ liệu logistics end-to-end: nhận sự kiện từ GHN, hỗ trợ tra cứu vận hành, lưu lịch sử và cung cấp KPI cho BI. Dữ liệu vận đơn có trạng thái mutable, event có thể trùng/sai thứ tự và payload chứa PII.' },
            { type: 'list', items: [
              'Ingestion: GHN Webhook → API Gateway/Receiver → S3 Raw + SQS FIFO; Reconciliation bù webhook bị mất.',
              'Operational serving: Processor + two-level state machine → DynamoDB point lookup và Watchlist.',
              'Analytical serving: Bronze → staging → Iceberg Silver history/current state → Gold KPI, masked view và QuickSight.',
              'Cross-cutting controls: KMS, IAM least privilege, lifecycle, masking, redaction, monitoring và budget guardrails.'
            ] },
            { type: 'image', src: './assets/images/proposal/aws-architecture.png', alt: 'Kiến trúc AWS — GHN Logistics Analytics Platform', caption: 'Hình 1: Kiến trúc Tổng thể Serverless Dual-Path Data Lakehouse trên AWS (ap-southeast-1)', links: [{ label: 'Tải file sơ đồ draw.io (.xml)', url: 'https://nguyendinhtanloc-org.github.io/ndtloc_fcaj/files/aws-architecture.drawio.xml' }] }
          ]
        },
        {
          title: '2. Quyết Định Kiến Trúc ADR 005: Tại Sao Chọn Athena v3 Serverless Iceberg Thay Cho Glue PySpark?',
          blocks: [
            { type: 'table', headers: ['Tiêu chí', 'AWS Glue 5.0 PySpark (Định kỳ)', 'Amazon Athena Engine v3 + Apache Iceberg (Đã chọn)'], rows: [
              ['Cơ chế tính phí', 'Tính theo DPU-giờ (tối thiểu 2 DPUs + thời gian khởi động 2–3 phút)', 'Tính theo dữ liệu quét ($5.00 / TB), kết hợp Partition Pruning'],
              ['Chi phí ước tính (30k đơn/ngày)', '$30 – $60 / tháng', '< $2.00 / tháng (tiết kiệm > 90% chi phí compute)'],
              ['Cold-start', '2 – 3 phút mỗi lần bật cụm Spark', '0 giây (Serverless SQL ngay lập tức)'],
              ['Tương thích Local Dev', 'Phải dựng cụm Spark cục bộ nặng nề', 'Dùng Trino 435 trên Docker khớp cú pháp 100% với Athena v3'],
              ['Hỗ trợ ACID & Maintenance', 'Hỗ trợ', 'Hỗ trợ đầy đủ MERGE INTO, UPDATE, OPTIMIZE BIN_PACK, VACUUM']
            ] }
          ]
        },
        {
          title: '3. Phạm Vi Triển Khai Theo Domain',
          blocks: [
            { type: 'list', items: [
              'Ingestion & Integration: Webhook Receiver, reconciliation, Watchlist, SQS FIFO và hạ tầng tích hợp.',
              'Operational Serving: Processor, DynamoDB Orders, state machine và DLQ routing.',
              'Lakehouse & Analytics: Iceberg schema, staging, MERGE, Gold KPI, Athena/Trino và maintenance.',
              'Security & Compliance: KMS/lifecycle, masking, IAM boundary, redaction và PII scan.',
              'Quality & BI: chaos tests, reconciliation validation, KPI verification và dashboard kit.'
            ] }
          ]
        }
      ]
    },
    {
      id: '5.2',
      title: 'Chuẩn Bị Môi Trường Local Docker',
      slug: '5.2-prerequisite',
      description: 'Cài đặt Python, Docker Compose (LocalStack, MinIO, Iceberg REST, Trino 435)',
      sections: [
        {
          title: '1. Yêu Cầu Công Cụ',
          blocks: [
            { type: 'paragraph', text: 'Để chạy toàn bộ pipeline Lakehouse ở máy cục bộ (không tốn phí AWS khi phát triển và kiểm thử), cần chuẩn bị:' },
            { type: 'list', items: ['Python >= 3.11', 'Docker Desktop / Docker Compose', 'AWS CLI v2 & AWS CDK CLI (dùng khi synth/deploy lên AWS)'] }
          ]
        },
        {
          title: '2. Clone Mã Nguồn & Cài Đặt Môi Trường Python',
          blocks: [{ type: 'code', text: 'git clone https://github.com/nguyendinhtanloc-Org/aws-workshop.git\ncd aws-workshop\n\npython3 -m venv venv\nsource venv/bin/activate          # Windows: .\\venv\\Scripts\\Activate.ps1\npip install -r requirements-dev.txt' }]
        },
        {
          title: '3. Khởi Động Docker Compose Harness (4 Containers)',
          blocks: [
            { type: 'paragraph', text: 'Môi trường local giả lập đầy đủ hạ tầng AWS với 4 container có healthcheck:' },
            { type: 'list', items: [
              'LocalStack (:4566): Giả lập S3 Raw, DynamoDB (orders, watchlist, state), SQS FIFO & DLQ.',
              'MinIO (:9000 / Console :9001): Lưu trữ Object Storage cho bucket warehouse (Bronze JSON, Iceberg Parquet & Metadata).',
              'Iceberg REST Catalog (:8181): Quản lý metadata catalog Apache Iceberg (tương đương AWS Glue Data Catalog).',
              'Trino 435 (:8080): Engine truy vấn SQL khớp cú pháp với Amazon Athena Engine v3.'
            ] },
            { type: 'code', text: 'cp .env.example .env\ndocker compose up -d\n\n# Khởi tạo S3, DynamoDB, SQS trên LocalStack và bucket warehouse trên MinIO\npython3 scripts/init_local_env.py\npython3 scripts/validate_local_env.py' }
          ]
        }
      ]
    },
    {
      id: '5.2b',
      title: 'Ingestion: Webhook, SQS FIFO & Reconciliation',
      slug: '5.2b-ingestion',
      description: 'Kiểm tra đường đi của event từ GHN callback đến S3 Raw và SQS FIFO',
      sections: [
        {
          title: '1. Webhook-first và Webhook Receiver',
          blocks: [
            { type: 'paragraph', text: 'Webhook-first giúp hệ thống phản ứng gần thời gian thực mà không phải poll liên tục toàn bộ đơn đang mở. Webhook Receiver xác thực callback, normalize payload, lưu bản gốc vào S3 Raw và đẩy event đã chuẩn hóa vào SQS FIFO. Receiver không tính KPI và không quyết định current state cuối cùng.' },
            { type: 'list', items: ['Xác thực HMAC hoặc shared token.', 'Chuẩn hóa callback về internal data contract.', 'Ghi payload vào S3 Raw trước khi đẩy queue.', 'Dùng MessageGroupId = order_code.', 'Không log nguyên payload chứa PII.'] }
          ]
        },
        {
          title: '2. Chạy webhook mẫu',
          blocks: [
            { type: 'code', text: 'python3 scripts/smoke_local_pipeline.py --status delivered --minio' },
            { type: 'paragraph', text: 'Sau khi chạy, kiểm tra message xuất hiện trong SQS FIFO, object Raw được ghi và Processor có thể đọc event. Với event trùng, kết quả mong đợi là không tạo thêm order state hoặc event row ngoài ý muốn.' }
          ]
        },
        {
          title: '3. Reconciliation và Watchlist',
          blocks: [
            { type: 'paragraph', text: 'Reconciliation đọc các order đang mở từ Watchlist, lấy snapshot mới từ GHN, tính business hash và chỉ gửi event nếu dữ liệu có thay đổi. Fencing lease ngăn hai process cùng xử lý một order; order terminal được loại khỏi các lần đối soát sau.' }
          ]
        }
      ]
    },
    {
      id: '5.3',
      title: 'Khởi Tạo Lakehouse & Bảng Apache Iceberg (DDL)',
      slug: '5.3-iceberg-ddl',
      description: 'Tạo schema bronze_staging, ghn_analytics và các bảng Iceberg phân vùng',
      sections: [
        {
          title: '1. Kiến Trúc Bảng Theo Mô Hình Medallion',
          blocks: [
            { type: 'paragraph', text: 'Hệ thống Lakehouse sử dụng 2 schema chính (bronze_staging và ghn_analytics) với phân vùng theo ngày (days(created_date)) và bucketing (bucket(order_code, 16)) nhằm tối ưu Partition Pruning cho Athena v3 / Trino:' },
            { type: 'table', headers: ['Schema & Bảng', 'Tầng', 'Mục đích & Chiến lược phân vùng'], rows: [
              ['bronze_staging.ghn_events', 'Bronze Metadata', 'Lưu metadata bất biến của mọi sự kiện nhận được cùng cột cuối raw_uri trỏ tới JSON gốc'],
              ['bronze_staging.normalized_orders', 'Bronze Staging', 'Dữ liệu phẳng đã ép kiểu chuẩn (timestamp, date, decimal), bổ sung delivery_attempt, phase_rank, lead_time_hours'],
              ['bronze_staging.quarantine_records', 'Quarantine', 'Cách ly mọi bản ghi lỗi kiểu dữ liệu hoặc vi phạm luật chất lượng kèm failed_rules và raw_uri'],
              ['ghn_analytics.order_events', 'Silver (Log)', 'Nhật ký chuyển trạng thái append-only, duy nhất theo (order_code, status, updated_at, created_date)'],
              ['ghn_analytics.orders', 'Silver (Current)', 'Đúng 1 dòng trạng thái hiện hành chuẩn nhất cho mỗi (order_code, created_date)'],
              ['ghn_analytics.delivery_kpis', 'Gold (KPI)', 'Tổng hợp KPI theo ngày (total_orders, delivered_orders, returned_orders, avg_lead_time_hours, total_cod_amount), 0 cột PII'],
              ['ghn_analytics.dim_shops / dim_provinces / dim_services', 'Star Schema', 'Các bảng chiều (Dimensions) đồng bộ idempotent qua scripts/sync_dimensions.py']
            ] }
          ]
        },
        {
          title: '2. Khởi Tạo Tự Động Qua Script init_lakehouse_local.py',
          blocks: [
            { type: 'paragraph', text: 'Chạy script khởi tạo bảng Iceberg trên Trino local (đọc từ sql/06_create_local_lakehouse.sql và tự động ALTER TABLE nâng cấp schema an toàn khi có cột mới):' },
            { type: 'code', text: 'python3 scripts/init_lakehouse_local.py\npython3 scripts/sync_dimensions.py --target local' },
            { type: 'paragraph', text: 'Kết quả kỳ vọng:' },
            { type: 'code', text: '[PASS] Local Iceberg schemas and tables initialized\n  bronze_staging.ghn_events\n  bronze_staging.normalized_orders\n  bronze_staging.quarantine_records\n  ghn_analytics.delivery_kpis\n  ghn_analytics.order_events\n  ghn_analytics.orders' }
          ]
        }
      ]
    },
    {
      id: '5.4',
      title: 'Luồng Bronze & Bronze Staging Projection',
      slug: '5.4-bronze-staging',
      description: 'Lưu JSON bất biến, cách ly dữ liệu lỗi và chiếu dữ liệu sang Staging',
      sections: [
        {
          title: '1. Tách Biệt Bronze Bất Biến Và Bronze Staging Có Thể Dựng Lại',
          blocks: [
            { type: 'paragraph', text: 'Một nguyên tắc quan trọng trong thiết kế Lakehouse của dự án là không bao giờ đánh mất dữ liệu gốc:' },
            { type: 'list', items: [
              'src/lambda/processor/bronze.py lưu nguyên bản JSON sự kiện vào s3://warehouse/bronze_staging/raw/<event_date>_<ingest_time>_<event_id>.json và ghi 1 dòng metadata vào iceberg.bronze_staging.ghn_events (chứa raw_sha256 và raw_uri).',
              'Trường raw_uri được giữ xuyên suốt từ Bronze → Staging → Silver (order_events, orders) để truy vết nguồn gốc (Data Lineage) bất cứ lúc nào.'
            ] }
          ]
        },
        {
          title: '2. Nạp Dữ Liệu Mẫu & Chiếu Sang Bronze Staging',
          blocks: [
            { type: 'subheading', text: 'Bước 1: Bắn sự kiện Webhook mẫu vào đường ống Local' },
            { type: 'code', text: 'python3 scripts/smoke_local_pipeline.py --status delivered --minio' },
            { type: 'paragraph', text: 'Script này giả lập 1 webhook GHN, đẩy vào SQS FIFO LocalStack, chạy Lambda Processor ghi đồng thời sang DynamoDB và MinIO Bronze, sau đó bắn lặp lại bản tin trùng để kiểm chứng idempotency (duplicate = 1).' },
            { type: 'subheading', text: 'Bước 2: Chạy project_bronze_to_staging.py' },
            { type: 'code', text: 'python3 scripts/project_bronze_to_staging.py --date $(date -u +%F)' },
            { type: 'paragraph', text: 'Bên dưới script thực hiện 4 việc:' },
            { type: 'list', ordered: true, items: [
              'Đọc danh sách sự kiện mới từ iceberg.bronze_staging.ghn_events và tải JSON tương ứng theo raw_uri trên MinIO/S3.',
              'Kiểm tra chất lượng dữ liệu (dùng thư viện src/glue/lib/quality.py); nếu bản ghi vi phạm schema hoặc sai giá trị, cách ly ngay vào iceberg.bronze_staging.quarantine_records mà không làm sập cả batch.',
              'Tái sử dụng đúng hàm _compute_delivery_attempt() và bảng PHASE_RANK của transformer.py để tính delivery_attempt, phase_rank, lead_time_hours và ép kiểu tiền tệ sang Decimal.',
              'Chạy lệnh MERGE INTO iceberg.bronze_staging.normalized_orders ON t.event_id = s.event_id đảm bảo chạy lại nhiều lần vẫn idempotent.'
            ] }
          ]
        }
      ]
    },
    {
      id: '5.5',
      title: 'Tầng Silver & Two-Level State Machine',
      slug: '5.5-silver-merge',
      description: 'Xử lý order_events bất biến và orders chống clock-skew / stale out-of-order',
      sections: [
        {
          title: '1. Bốn Bài Toán Kỹ Thuật Đã Giải Quyết Ở Tầng Silver',
          blocks: [
            { type: 'list', ordered: true, items: [
              'Bảo vệ trạng thái kết thúc & vòng lặp giao lại: Chỉ 7 nhóm trạng thái (delivered, returned, cancel/cancelled, exception, lost, damage, scrap) có is_terminal = true. Trạng thái delivery_fail không phải terminal, nhờ đó lần giao lại (delivery_attempt = 2) vẫn ghi đè hợp lệ lên lần giao lỗi (delivery_attempt = 1).',
              'Pre-deduplication chống clock-skew bằng Window Function ROW_NUMBER():'
            ] },
            { type: 'code', text: 'ROW_NUMBER() OVER (\n    PARTITION BY order_code, created_date\n    ORDER BY\n        is_terminal DESC,\n        CASE WHEN is_terminal THEN ingest_time END ASC NULLS LAST,\n        delivery_attempt DESC,\n        phase_rank DESC,\n        updated_at DESC\n) AS rn' },
            { type: 'list', ordered: true, start: 3, items: [
              'Chống lỗi cardinality của Iceberg MERGE ngoài cửa sổ 5 phút SQS FIFO: Ở bảng silver.order_events (sql/02_merge_order_events.sql), câu lệnh gom nhóm theo đúng khóa nghiệp vụ GROUP BY order_code, status, updated_at, created_date (chọn min(event_id)), đảm bảo 1 dòng đích chỉ khớp tối đa 1 dòng nguồn.',
              'Giữ nguyên dữ liệu enrichment bằng COALESCE & Bảo vệ bản ghi REDACTED: Khi webhook cập nhật trạng thái bị thiếu weight hoặc cod_amount, COALESCE(source.weight, target.weight) giữ nguyên giá trị đã biết; đồng thời điều kiện COALESCE(target.is_redacted, false) = false bảo vệ tuyệt đối các đơn đã thực thi quyền xóa PII.'
            ] }
          ]
        },
        {
          title: '3. Operational Serving: Từ Processor Đến DynamoDB',
          blocks: [
            { type: 'paragraph', text: 'Trước khi dữ liệu đi vào Iceberg, Processor tạo ra current state phục vụ tra cứu nhanh trong DynamoDB. DynamoDB và Iceberg có mục đích khác nhau: DynamoDB phục vụ point lookup, còn Iceberg phục vụ lịch sử, batch query, KPI và BI.' },
            { type: 'list', items: ['pk = ORDER#<order_code>; sk = <created_date>.', 'Conditional write chống duplicate và stale update.', 'Terminal state không bị event cũ ghi đè.', 'Record malformed hoặc write failure được đưa vào DLQ.', 'DynamoDB không phải nơi thay thế cho Gold analytics.'] }
          ]
        },
        {
          title: '2. Trích Đoạn SQL MERGE INTO Chuẩn (sql/03_merge_orders.sql)',
          blocks: [{ type: 'code', text: 'MERGE INTO iceberg.ghn_analytics.orders AS target\nUSING (\n    SELECT ...\n    FROM (\n        SELECT enriched.*,\n            ROW_NUMBER() OVER (\n                PARTITION BY order_code, created_date\n                ORDER BY\n                    is_terminal DESC,\n                    CASE WHEN is_terminal THEN ingest_time END ASC NULLS LAST,\n                    delivery_attempt DESC,\n                    phase_rank DESC,\n                    updated_at DESC\n            ) AS rn\n        FROM (...) enriched\n    )\n    WHERE rn = 1\n) AS source\nON target.created_date = source.created_date\n   AND target.order_code = source.order_code\nWHEN MATCHED AND (\n    COALESCE(target.is_redacted, false) = false AND target.is_terminal = false AND (\n        source.is_terminal = true OR\n        source.delivery_attempt > target.delivery_attempt OR\n        (source.delivery_attempt = target.delivery_attempt AND (\n            source.phase_rank > target.phase_rank OR\n            (source.phase_rank = target.phase_rank AND source.updated_at > target.updated_at)\n        ))\n    )\n) THEN\n    UPDATE SET\n        status = source.status,\n        is_terminal = source.is_terminal,\n        delivery_attempt = source.delivery_attempt,\n        phase_rank = source.phase_rank,\n        weight = COALESCE(source.weight, target.weight),\n        cod_amount = COALESCE(source.cod_amount, target.cod_amount),\n        ingested_at = current_timestamp\nWHEN NOT MATCHED THEN\n    INSERT (...);' }]
        }
      ]
    },
    {
      id: '5.6',
      title: 'Tầng Gold KPIs & Bảo Trì',
      slug: '5.6-gold-maintenance',
      description: 'Tổng hợp KPIs và bảo trì bảng Iceberg bằng OPTIMIZE / VACUUM',
      sections: [
        {
          title: '1. Tổng Hợp Tầng Gold (0 Cột PII)',
          blocks: [
            { type: 'paragraph', text: 'Từ tầng Silver đã chuẩn hóa, pipeline chạy lệnh MERGE INTO nguyên tử (sql/07_refresh_gold_kpis.sql, sql/09_refresh_shop_daily_kpis.sql, sql/10_refresh_route_kpis.sql) để tổng hợp 3 bảng Gold phục vụ BI:' },
            { type: 'list', items: [
              'ghn_analytics.delivery_kpis: Tổng đơn, số đơn giao thành công, hoàn hàng, giao thất bại, FADR (First-Attempt Delivery Rate), Return Rate, Avg Lead Time (hours), tổng COD và cước phí theo ngày.',
              'ghn_analytics.shop_daily_kpis: Bảng xếp hạng hiệu suất theo từng Shop (Shop Leaderboard).',
              'ghn_analytics.route_kpis: Ma trận hiệu suất và tỷ lệ SLA theo tuyến tỉnh/thành (Route Heatmap).'
            ] },
            { type: 'subheading', text: 'Chạy pipeline Silver + Gold ở Local' },
            { type: 'code', text: 'python3 scripts/run_lakehouse_local.py --date $(date -u +%F) --gold' }
          ]
        },
        {
          title: '2. Bảo Trì Iceberg Hàng Ngày (sql/04_maintenance.sql)',
          blocks: [
            { type: 'paragraph', text: 'Do các đợt MERGE hằng giờ tạo ra nhiều file Parquet nhỏ (small files problem) và tích lũy snapshot metadata, bảng Iceberg cần được nén và dọn dẹp định kỳ vào 02:00 AM ICT (tách hoàn toàn khỏi khung giờ MERGE để tránh xung đột commit Iceberg OCC):' },
            { type: 'code', text: `-- 1. Dọn rolling buffer của Staging (> 7 ngày) và Quarantine (> 30 ngày)
DELETE FROM bronze_staging.normalized_orders
WHERE ingest_time < current_timestamp - INTERVAL '7' DAY;

DELETE FROM bronze_staging.quarantine_records
WHERE ingest_time < current_timestamp - INTERVAL '30' DAY;

-- 2. Gộp file Parquet nhỏ (Bin-pack Compaction)
OPTIMIZE ghn_analytics.orders REWRITE DATA USING BIN_PACK;
OPTIMIZE ghn_analytics.order_events REWRITE DATA USING BIN_PACK;
OPTIMIZE ghn_analytics.delivery_kpis REWRITE DATA USING BIN_PACK;

-- 3. Xóa các snapshot lịch sử quá hạn (> 7 ngày)
VACUUM ghn_analytics.orders;
VACUUM ghn_analytics.order_events;
VACUUM ghn_analytics.delivery_kpis;` },
            { type: 'paragraph', text: 'Chạy tương đương trên Trino local:' },
            { type: 'code', text: 'python3 scripts/run_lakehouse_local.py --maintain --retention 7d' }
          ]
        }
      ]
    },
    {
      id: '5.7',
      title: 'Masking View & QuickSight BI',
      slug: '5.7-masking-bi',
      description: 'Che mờ PII theo Luật 91/2025 và hiển thị bộ 7 KPI trên QuickSight',
      sections: [
        {
          title: '1. Che Mờ Dữ Liệu Cá Nhân (PII Masking View)',
          blocks: [
            { type: 'paragraph', text: 'Để tuân thủ Luật Bảo vệ Dữ liệu Cá nhân 91/2025/QH15 (Module 04 phối hợp cùng tầng Lakehouse của Module 03), nhóm Analyst / BI không được phép truy vấn trực tiếp bảng gốc ghn_analytics.orders mà chỉ truy vấn qua:' },
            { type: 'list', items: [
              'Các bảng Gold (0 cột PII): delivery_kpis, shop_daily_kpis, route_kpis.',
              'View che mờ ghn_analytics.orders_masked (sql/05_create_masked_views.sql): to_phone → 090*****89; to_name → N***; giữ nguyên chuỗi REDACTED đối với các đơn đã thực thi quyền được xóa (scripts/redact_order.py --apply).'
            ] }
          ]
        },
        {
          title: '2. Bộ 7 KPI Phân Tích Trên Amazon QuickSight (quicksight/kpi_queries.sql)',
          blocks: [
            { type: 'paragraph', text: 'Kết nối Amazon Athena v3 Workgroup (ghn-analytics) tới Amazon QuickSight để hiển thị 7 nhóm KPI chính:' },
            { type: 'list', ordered: true, items: [
              'First-Attempt Delivery Rate (FADR %)',
              'Return Rate (%) theo cohort 7–10 ngày',
              'On-Time Delivery Rate (OTDR / SLA %)',
              'Pick-to-Delivery Lead Time (giờ)',
              'Shop Leaderboard (hiệu suất giao hàng theo từng Shop)',
              'Route Heatmap (tỷ lệ giao thành công và cước phí theo tuyến tỉnh)',
              'Tổng doanh thu cước phí & COD theo ngày'
            ] },
            { type: 'subheading', text: 'Kiểm chứng tự động 7 KPI & Quét 0 rò rỉ PII' },
            { type: 'code', text: 'python3 scripts/verify_bi_kpis.py\npython3 scripts/scan_pii.py' }
          ]
        }
      ]
    },
    {
      id: '5.7b',
      title: 'Security & Governance: KMS, IAM, Redaction và PII Audit',
      slug: '5.7b-security-governance',
      description: 'Bảo vệ dữ liệu và kiểm soát quyền truy cập xuyên suốt pipeline',
      sections: [
        {
          title: '1. Encryption và S3 Lifecycle',
          blocks: [
            { type: 'paragraph', text: 'S3 Raw và S3 Curated sử dụng các Customer Managed KMS Keys riêng theo domain dữ liệu, bật automatic rotation, Block Public Access, SSL enforcement và versioning.' },
            { type: 'list', items: ['Raw: S3 Standard trong 30 ngày đầu.', 'Sau 30 ngày: chuyển sang Glacier.', 'Sau 365 ngày: expire theo lifecycle rule.', 'Object Glacier phải được restore trước khi replay hoặc backfill.', 'DynamoDB/SQS dùng AWS-managed KMS encryption theo scope đã chốt.'] },
            { type: 'code', text: 'cdk synth --app "python3 cdk/app.py"' }
          ]
        },
        {
          title: '2. IAM Role Matrix và Least Privilege',
          blocks: [
            { type: 'table', headers: ['Persona', 'Được phép', 'Không được phép'], rows: [
              ['BI Analyst', 'orders_masked, delivery_kpis', 'orders gốc, Raw, Bronze, DynamoDB PII'],
              ['CSKH/Operations', 'Point lookup order theo nghiệp vụ', 'Scan tùy ý toàn bộ Raw/Silver'],
              ['Processor', 'Đọc event, ghi DynamoDB/Bronze, gửi DLQ', 'Quản trị toàn bộ account'],
              ['Reconciler', 'Watchlist, recon state, Raw, SQS', 'Quyền BI không cần thiết'],
              ['Security/Compliance', 'Audit và redaction theo approval', 'Dùng quyền audit cho hoạt động thường ngày']
            ] },
            { type: 'paragraph', text: 'IAM Role Matrix là access contract. Negative test Analyst query bảng orders gốc cần được xác minh trên AWS staging sau khi role và policy thật được triển khai.' }
          ]
        },
        {
          title: '3. Right-to-be-Forgotten và Redaction',
          blocks: [
            { type: 'paragraph', text: 'Khi yêu cầu xóa PII hợp lệ được phê duyệt, hệ thống không xóa toàn bộ order record. Các trường PII được thay bằng REDACTED để vẫn giữ số liệu nghiệp vụ, lịch sử và khả năng audit.' },
            { type: 'code', text: 'python3 scripts/redact_order.py <ORDER_CODE> --created-date YYYY-MM-DD\npython3 scripts/redact_order.py <ORDER_CODE> --created-date YYYY-MM-DD --apply' },
            { type: 'list', items: ['Mặc định là dry-run.', '--apply mới thay đổi DynamoDB và Iceberg.', 'Đặt is_redacted=true và redacted_at.', 'Chạy lặp lại phải báo already-redacted.', 'Processor và Iceberg MERGE không được khôi phục PII sau đó.'] }
          ]
        },
        {
          title: '4. PII Scan và Log Hygiene',
          blocks: [
            { type: 'paragraph', text: 'PII scan kiểm tra masked view, Gold SQL, BI SQL, sanitized fixtures và log pattern của Lambda.' },
            { type: 'code', text: 'python3 scripts/scan_pii.py\npython3 scripts/validate_contract_fixtures.py' },
            { type: 'paragraph', text: 'Log nên ghi order_code, status, source, error reason và timestamp; không ghi nguyên order payload chứa to_name, to_phone hoặc to_address.' }
          ]
        }
      ]
    },
    {
      id: '5.8',
      title: 'Hạ Tầng AWS CDK & Step Functions',
      slug: '5.8-aws-cdk',
      description: 'Triển khai AnalyticsStack: Glue Catalog, Athena v3 Workgroup & 2 State Machines',
      sections: [
        {
          title: 'Trạng Thái Hiện Tại',
          blocks: [{ type: 'paragraph', text: 'Phân biệt trạng thái kiểm chứng theo từng môi trường: kiểm tra source và template bằng test/cdk synth là local verification; chỉ ghi nhận AWS Staging đã deploy khi có trạng thái stack hoặc evidence tương ứng. cdk synth không tạo hay thay đổi tài nguyên AWS.' }]
        },
        {
          title: '1. Cấu Trúc cdk/stacks/analytics_stack.py',
          blocks: [
            { type: 'paragraph', text: 'AnalyticsStack khai báo tự động toàn bộ hạ tầng Lakehouse trên AWS:' },
            { type: 'list', ordered: true, items: [
              'AWS Glue Data Catalog: Khai báo 2 database ghn_analytics (Silver/Gold Iceberg) và bronze_staging.',
              `Amazon Athena Engine v3 Workgroup (ghn-analytics): Bật enforce_work_group_configuration = True và publish_cloud_watch_metrics_enabled = True. Giới hạn cứng chi phí quét bytes_scanned_cutoff_per_query = 10 GB chống query lỗi quét toàn bộ dữ liệu. Tự động chuyển đổi câu lệnh SQL từ cú pháp Trino local sang Athena v3 và tiêm cửa sổ Partition Pruning created_date >= current_date - INTERVAL '14' DAY qua hàm _load_athena_sql().`,
              'Hai AWS Step Functions State Machines tách biệt khung giờ: LakehouseCurationStateMachine chạy mỗi giờ (EventBridge phút :15), điều phối tuần tự BronzeProjector Lambda → MERGE order_events → MERGE orders → Refresh Gold KPIs. LakehouseMaintenanceStateMachine chạy hằng ngày lúc 02:00 AM ICT (19:00 UTC), thực thi DELETE buffer cũ → OPTIMIZE BIN_PACK → VACUUM.'
            ] }
          ]
        },
        {
          title: '2. Lệnh Đóng Gói, Kiểm Chứng & Triển Khai AWS CDK',
          blocks: [{ type: 'code', text: '# Kiểm tra biến môi trường và đóng gói Lambda\npython3 scripts/validate_env.py\npython3 scripts/build_lambdas.py\n\n# Tổng hợp CloudFormation templates từ Python CDK\ncdk synth --app "python cdk/app.py" --quiet\n\n# Chạy unit test kiểm chứng cấu hình AnalyticsStack (Workgroup, Step Functions, EventBridge)\npytest tests/test_analytics_stack.py -v\n\n# Triển khai toàn bộ stack lên AWS (khi deploy chính thức)\ncdk deploy --all --app "python cdk/app.py"' }]
        },
        {
          title: '3. Minh Chứng Triển Khai Trên AWS Management Console',
          blocks: [
            { type: 'paragraph', text: 'Dưới đây là các ảnh chụp thực tế tài nguyên đã triển khai thành công trên AWS Region ap-southeast-1:' },
            { type: 'image', src: `${workshopImages}aws-console-cloudformation.png`, alt: 'AWS CloudFormation 5 Stacks', caption: 'AWS CloudFormation (5 CDK Stacks CREATE_COMPLETE / UPDATE_COMPLETE)' },
            { type: 'image', src: `${workshopImages}aws-console-stepfunctions-list.png`, alt: 'Danh sách AWS Step Functions State Machines', caption: 'AWS Step Functions LakehouseCurationStateMachine & LakehouseMaintenanceStateMachine' },
            { type: 'image', src: `${workshopImages}aws-console-stepfunctions.png`, alt: 'AWS Step Functions Curation Execution Succeeded', caption: 'AWS Step Functions Curation Execution Succeeded' },
            { type: 'image', src: `${workshopImages}aws-console-athena-iceberg.png`, alt: 'Amazon Athena v3 Query Result', caption: 'Amazon Athena v3 & Apache Iceberg orders_masked — chỉ quét 2.12 KB trên 3.901 đơn, đa shop, delivery_attempt 1 & 2, che mờ PII K*** / 098*****55' }
          ]
        }
      ]
    },
    {
      id: '5.8b',
      title: 'Troubleshooting & Reflection',
      slug: '5.8b-troubleshooting',
      description: 'Các lỗi thực tế, cách xử lý và bài học rút ra khi chạy Workshop',
      sections: [
        {
          title: '1. Các lỗi thường gặp khi chuẩn bị môi trường',
          blocks: [
            { type: 'table', headers: ['Hiện tượng', 'Nguyên nhân', 'Cách xử lý'], rows: [
              ['python: command not found', 'macOS chỉ có python3', 'Dùng python3 hoặc tạo virtual environment'],
              ['externally-managed-environment', 'PEP 668 chặn pip system-wide', 'Dùng virtual environment, không dùng pip global'],
              ['cdk: command not found', 'Chưa cài AWS CDK CLI', 'Cài AWS CDK CLI bằng npm'],
              ['No module named aws_cdk', 'Chưa cài CDK Python library', 'Cài cdk/requirements.txt trong venv'],
              ['Docker service không healthy', 'Docker chưa chạy hoặc port bị chiếm', 'Kiểm tra docker compose ps và logs']
            ] }
          ]
        },
        {
          title: '2. Các lỗi liên quan đến data và masking',
          blocks: [
            { type: 'table', headers: ['Hiện tượng', 'Nguyên nhân', 'Cách xử lý'], rows: [
              ['orders_masked hiện PII cũ', 'Trino fallback dùng table snapshot', 'Chạy lại scripts/verify_bi_kpis.py'],
              ['PII quay lại sau MERGE', 'Write path chưa kiểm tra is_redacted', 'Kiểm tra schema, MERGE và local runner'],
              ['Redaction chạy lại vẫn update', 'Script chưa kiểm tra trạng thái', 'Kết quả đúng phải là already-redacted'],
              ['Athena AccessDenied', 'Role thiếu quyền hoặc đọc protected table', 'Đối chiếu IAM Role Matrix']
            ] }
          ]
        },
        {
          title: '3. Reflection sau Workshop',
          blocks: [
            { type: 'paragraph', text: 'Điểm khó nhất của project không nằm ở việc gọi từng AWS service riêng lẻ, mà ở việc giữ cho các lớp cùng tuân theo một data contract. Một thay đổi ở Processor có thể ảnh hưởng DynamoDB, Bronze và Iceberg; một thay đổi schema có thể ảnh hưởng MERGE, BI và migration.' },
            { type: 'list', items: ['IaC giúp infrastructure có thể review và tái lập.', 'Local harness giúp phát hiện lỗi trước khi dùng AWS credit.', 'Idempotency cần có từ SQS đến Iceberg.', 'Masking không thay thế IAM.', 'Redaction cần được bảo vệ ở mọi write path.', 'Local verification không được trình bày thành production evidence.'] }
          ]
        },
        {
          title: '4. Đóng góp cá nhân — Member 4',
          blocks: [
            { type: 'paragraph', text: 'Member 4 tập trung vào Data Governance và Security/Compliance: đối chiếu ADR 006 với code, kiểm tra KMS và S3 Lifecycle, xây dựng IAM Role Matrix, kiểm tra masked view, thiết kế redaction cho DynamoDB/Iceberg, thêm is_redacted fence, viết PII scan và kiểm tra log không in nguyên order payload. Các thay đổi liên quan Processor/Iceberg là shared contract và cần owner module review.' },
            { type: 'list', items: ['Ghi lại kết quả cdk synth và Raw lifecycle template từ lần kiểm tra hiện tại.', 'Ghi lại kết quả Masked BI verification, redaction/idempotency trên local và PII scan từ output thực tế.', 'IAM negative test và CloudWatch audit cần xác minh trên AWS staging nếu chưa có evidence tương ứng.'] }
          ]
        }
      ]
    },
    {
      id: '5.9',
      title: 'Kiểm Thử Tự Động & Chaos Testing',
      slug: '5.9-testing',
      description: 'Chạy 69 Unit Tests, validate_lakehouse.py, verify_webhook_replay.py & 6 Chaos Tests',
      sections: [
        {
          title: '1. Kiểm Thử Unit Tests & Lint (Không Cần Mạng / Docker)',
          blocks: [
            { type: 'code', text: 'ruff check src cdk tests scripts\npytest -m "not integration and not e2e"\npython3 run_tests.py' },
            { type: 'paragraph', text: 'Ghi nhận kết quả và số lượng test trực tiếp từ output của lần chạy hiện tại; không dùng số liệu cũ làm bằng chứng. Bộ kiểm thử bao phủ chuẩn hóa trạng thái, delivery_attempt, terminal state, stale/out-of-order event, clock skew, retry, Bronze → Staging và CDK template assertions.' }
          ]
        },
        {
          title: '2. Kiểm Thử Lakehouse & Bộ 6 Kịch Bản Chaos Test (TC-01 → TC-06)',
          blocks: [
            { type: 'paragraph', text: 'Chạy trên môi trường Docker Harness (Trino 435 + MinIO + Iceberg REST + LocalStack):' },
            { type: 'code', text: '# Kiểm thử riêng module Lakehouse & CDK AnalyticsStack\npytest tests/test_lakehouse_projection.py tests/test_analytics_stack.py -v\n\n# Nạp bộ dữ liệu mẫu đa trạng thái & kiểm chứng toàn vẹn Staging -> Silver -> Gold\npython3 scripts/demo_lakehouse_dataset.py --date 2026-11-30 --count 12\npython3 scripts/validate_lakehouse.py --order-code <MA_DON> --date 2026-11-30\n\n# Chạy toàn bộ 6 kịch bản Chaos Test & Đối soát MD5 xuyên suốt 3 lớp\npython3 scripts/run_chaos_suite.py\npython3 scripts/reconcile_pipeline.py' },
            { type: 'table', headers: ['Mã', 'Kịch bản Chaos Test', 'Kết quả kỳ vọng'], rows: [
              ['TC-01', 'Webhook FIFO sequencing', '3 event liên tiếp của cùng 1 đơn xử lý đúng thứ tự tuyệt đối'],
              ['TC-02', 'Vòng lặp giao lại lần 2', 'delivering(1) → delivery_fail(1) → delivering(2) → delivered → bảng orders lưu delivered (attempt 2)'],
              ['TC-03', 'Chống out-of-order stale', 'delivered lúc 11:00 rồi delivering(1) lúc 11:05 → delivered bất biến'],
              ['TC-04', 'Idempotent event log', 'Chạy lại cùng batch → số dòng order_events không tăng'],
              ['TC-05', 'Bung mảng log lịch sử', 'Payload có 5 bước trong log → bung đủ 5 dòng vào order_events'],
              ['TC-06', 'Athena/Trino SQL parity & Compaction', 'MERGE INTO và OPTIMIZE chạy thành công 100% cú pháp trên Trino']
            ] }
          ]
        },
        {
          title: '3. Video Demo Thực Tế & Minh Chứng Giám Sát Trên AWS',
          blocks: [
            { type: 'paragraph', text: 'Dưới đây là video quay thực tế toàn bộ pipeline trên AWS kèm ảnh chụp trực tiếp từ môi trường ap-southeast-1:' },
            { type: 'link', label: 'Xem Video Demo Pipeline trên AWS (Google Drive)', url: 'https://drive.google.com/file/d/1dhVB-bGcnkiNKpHfWtj2x_kJcyd5wAnU/view?usp=sharing' },
            { type: 'image', src: `${workshopImages}aws-console-dynamodb.png`, alt: 'Amazon DynamoDB Orders Table', caption: 'Tầng Phục Vụ Thực Thời (DynamoDB Orders <15ms — pk=ORDER#LYPB9X khớp 100% với bảng Athena Silver)' },
            { type: 'image', src: `${workshopImages}aws-console-ingestion.png`, alt: 'Amazon SQS FIFO & DLQ', caption: 'Hàng Đợi Đệm & Cách Ly Lỗi (Amazon SQS FIFO & DLQ — 0 tin nhắn lỗi trong DLQ)' },
            { type: 'image', src: `${workshopImages}aws-console-cloudwatch-alarms.png`, alt: 'Amazon CloudWatch Alarms & SNS', caption: 'Giám Sát & Cảnh Báo (12/12 CloudWatch Alarms OK + Dashboard GHN-Pipeline-Ops)' },
            { type: 'image', src: `${workshopImages}aws-console-cloudwatch-dashboard.png`, alt: 'Amazon CloudWatch Dashboard GHN-Pipeline-Ops', caption: 'CloudWatch Dashboard: 6.68K webhook invocations, 6.66K processor runs, 0 errors' },
            { type: 'image', src: `${workshopImages}aws-console-quicksight.png`, alt: 'Amazon QuickSight KPI Dashboard', caption: 'Trực Quan Hóa BI: 3.901 đơn, FADR 62.94%, Tỷ lệ hoàn 12.98%, Lead Time 28.37h, SLA 75.52%, 0 PII' }
          ]
        }
      ]
    },
    {
      id: '5.10',
      title: 'Ước Tính Chi Phí',
      slug: '5.10-cost',
      description: 'Bảng chi phí chi tiết từng dịch vụ & tối ưu chi phí Lakehouse dưới $2/tháng',
      sections: [
        {
          title: '1. Bảng Chi Phí Dự Kiến Hàng Tháng (Tải 30.000 Đơn/Ngày)',
          blocks: [{ type: 'table', headers: ['Dịch vụ AWS', 'Quy cách & Tải dự kiến', 'Chi phí / tháng (USD)'], rows: [
            ['API Gateway + Lambda', 'Webhook Receiver (~100k req/tháng) + Processor + Reconciler', '~$1.20'],
            ['SQS FIFO + DLQ', 'Hàng đợi đảm bảo thứ tự theo order_code', '~$0.40'],
            ['Amazon S3', '10 GB Raw (chuyển Glacier sau 30 ngày) + 20 GB Silver/Gold Iceberg', '~$1.20'],
            ['Amazon DynamoDB', 'On-demand (~1 triệu write + 2 triệu read/tháng)', '~$2.50'],
            ['Amazon Athena v3 Serverless (Lakehouse)', 'MERGE INTO 24 lần/ngày (~50 MB scan/lần) + truy vấn BI', '~$1.50'],
            ['Amazon QuickSight', '1 Author + Reader sessions', '~$29.00'],
            ['KMS, CloudWatch, Secrets Manager', 'Key rotation, log retention 14 ngày, AWS Budgets alert', '~$4.50'],
            ['Tổng cộng', 'Toàn bộ nền tảng End-to-End có Dashboard BI', '~$40.30 / tháng']
          ] }]
        },
        {
          title: '2. Năm Kỹ Thuật Tối Ưu Chi Phí Đã Áp Dụng',
          blocks: [{ type: 'list', ordered: true, items: [
            'Athena v3 Serverless thay Glue PySpark (ADR 005): Giảm chi phí compute tầng Lakehouse từ $30–$60/tháng xuống ~$1.50/tháng (tiết kiệm > 90%).',
            'Rolling Partition Pruning (14 ngày) & Workgroup Cutoff (10 GB): Đảm bảo mỗi lần MERGE INTO chỉ quét dữ liệu trong cửa sổ 14 ngày (~50 MB) và chặn truy vấn quét nhầm toàn bộ bảng.',
            'Không dùng NAT Gateway hay Firehose: Thiết kế Serverless hoàn toàn, triển khai không tốn phí cố định theo giờ của NAT Gateway (~$32/tháng).',
            'S3 Lifecycle Policy: Chuyển S3 Raw sang Glacier sau 30 ngày và tự động xóa sau 365 ngày; cắt buffer bronze_staging sau 7 ngày.',
            'AWS Budgets Alert ở ngưỡng 80%: Bảo vệ hoàn toàn hạn mức $200 credit cho 3 tháng thực tập.'
          ] }]
        },
        {
          title: '3. Minh Chứng Chi Phí Thực Tế Trên AWS Staging & AWS Credits',
          blocks: [
            { type: 'paragraph', text: 'Trong suốt quá trình triển khai, kiểm thử và demo trên AWS Staging (6.68K webhook invocations, 3.901 đơn hàng của 8 shop, Athena v3 Iceberg và QuickSight — dự toán chuẩn tải production 30.000 đơn/ngày khoảng ~$40.30/tháng theo AWS Pricing Calculator cho Region ap-southeast-1), toàn bộ hệ thống chạy gọn trong gói $200.00 AWS Credits:' },
            { type: 'list', items: ['Tổng hạn mức Credit: $200.00', 'Chi phí ước tính thực tế toàn đợt triển khai & Demo: $1.24 (còn lại $198.76)', 'Tổng tiền thực trả trên Cost Explorer (19 dịch vụ AWS): $0.00'] },
            { type: 'link', label: 'AWS Pricing Calculator', url: 'https://calculator.aws/' },
            { type: 'image', src: `${workshopImages}aws-console-cleanup-credits.jpg`, alt: 'AWS Credits Summary', caption: 'AWS Credits Summary ($1.24 ước tính / còn $198.76) — chỉ tiêu tốn $1.24 ước tính trên tổng $200.00 credit khả dụng.' },
            { type: 'image', src: `${workshopImages}aws-console-cleanup-billing.png`, alt: 'AWS Cost Explorer', caption: 'AWS Cost Explorer (2026-12-01 – 2026-12-18) xác nhận chi phí thực trả $0.00 trên 19 dịch vụ.' }
          ]
        }
      ]
    },
    {
      id: '5.11',
      title: 'Dọn Dẹp Tài Nguyên',
      slug: '5.11-cleanup',
      description: 'Tắt môi trường Docker local và thu hồi tài nguyên AWS CDK',
      sections: [
        {
          title: 'Hướng Dẫn Dọn Dẹp Tài Nguyên (Clean-up)',
          blocks: [
            { type: 'paragraph', text: 'Sau khi hoàn thành kiểm thử hoặc kết thúc phiên demo, thực hiện đầy đủ các bước dưới đây để thu hồi triệt để toàn bộ tài nguyên trên AWS và Local Docker, tránh phát sinh chi phí ngoài ý muốn.' },
            { type: 'note', text: 'Lưu ý quan trọng: Các tài nguyên lưu trữ dữ liệu cốt lõi trong CDK (S3 Buckets, DynamoDB Tables, KMS CMKs, SQS DLQs và Secrets Manager) được cấu hình RemovalPolicy.RETAIN để bảo vệ dữ liệu production. Do đó, chạy cdk destroy --all chỉ xóa phần tính toán — bắt buộc thực hiện thêm Bước 2 để dọn sạch các tài nguyên giữ lại.' }
          ]
        },
        {
          title: 'Phần A — Dọn Dẹp Tài Nguyên Trên AWS',
          blocks: [
            { type: 'subheading', text: 'Bước 1: Hủy Toàn Bộ 5 AWS CDK Stacks' },
            { type: 'code', text: 'export AWS_DEFAULT_REGION="ap-southeast-1"\nexport PROJECT="ghn-analytics"\nexport ENV_NAME="dev"\n\ncd cdk\ncdk destroy --all --force -c alert_email="<your-email>"\ncd ..\n\n# Nếu dùng PowerShell trên Windows, thay cdk bằng cdk.cmd' },
            { type: 'image', src: `${workshopImages}aws-console-cleanup-cfn.png`, alt: 'AWS CloudFormation 5 Stacks Đã Xóa', caption: 'Xác nhận toàn bộ 5 CDK stacks (base, ingestion, processing, analytics, monitoring) đã được dọn sạch tại ap-southeast-1.' },
            { type: 'subheading', text: 'Bước 2: Xóa Các Tài Nguyên Có RemovalPolicy.RETAIN' },
            { type: 'subheading', text: '2.1. Làm rỗng và xóa S3 Buckets (raw, curated, athena-results)' },
            { type: 'code', text: `aws s3 ls | grep "\${PROJECT}-\${ENV_NAME}"

# Với mỗi bucket trả về:
aws s3 rm s3://<BUCKET_NAME> --recursive

# Nếu bucket có bật Versioning, xóa sạch Object Versions và Delete Markers:
aws s3api delete-objects \\
  --bucket <BUCKET_NAME> \\
  --delete "$(aws s3api list-object-versions --bucket <BUCKET_NAME> \\
  --query '{Objects: Versions[].{Key:Key,VersionId:VersionId}}' --output json)" 2>/dev/null || true

aws s3api delete-objects \\
  --bucket <BUCKET_NAME> \\
  --delete "$(aws s3api list-object-versions --bucket <BUCKET_NAME> \\
  --query '{Objects: DeleteMarkers[].{Key:Key,VersionId:VersionId}}' --output json)" 2>/dev/null || true

aws s3 rb s3://<BUCKET_NAME> --force` },
            { type: 'subheading', text: '2.2. Xóa các bảng DynamoDB (orders, watchlist, recon-state)' },
            { type: 'code', text: `aws dynamodb list-tables --query "TableNames[?contains(@, '\${PROJECT}-\${ENV_NAME}')]" --output text
aws dynamodb delete-table --table-name <TABLE_NAME>` },
            { type: 'subheading', text: '2.3. Xóa các SQS Dead-Letter Queues (ingest-dlq, webhook-dlq, processing-dlq)' },
            { type: 'code', text: `aws sqs list-queues --queue-name-prefix "\${PROJECT}-\${ENV_NAME}" --output text
aws sqs delete-queue --queue-url <QUEUE_URL>` },
            { type: 'subheading', text: '2.4. Xóa Secrets trong AWS Secrets Manager ($0.40/secret/tháng)' },
            { type: 'code', text: `aws secretsmanager list-secrets \\
  --query "SecretList[?contains(Name, '\${PROJECT}-\${ENV_NAME}')].Name" --output text
aws secretsmanager delete-secret --secret-id <SECRET_NAME> --force-delete-without-recovery` },
            { type: 'subheading', text: '2.5. Lên lịch xóa khóa AWS KMS CMK ($1.00/key/tháng)' },
            { type: 'code', text: `aws kms list-aliases --query "Aliases[?contains(AliasName, '\${PROJECT}')].[AliasName,TargetKeyId]" --output table
aws kms schedule-key-deletion --key-id <KEY_ID> --pending-window-in-days 7` },
            { type: 'subheading', text: '2.6. Xóa AWS Glue Database & CloudWatch Log Groups' },
            { type: 'code', text: `aws glue delete-database --name ghn_analytics 2>/dev/null || true

for lg in $(aws logs describe-log-groups \\
  --log-group-name-prefix "/aws/lambda/\${PROJECT}-\${ENV_NAME}" \\
  --query "logGroups[].logGroupName" --output text); do
  aws logs delete-log-group --log-group-name "$lg"
done` },
            { type: 'subheading', text: 'Bước 3: Hủy Amazon QuickSight (Nếu Đã Kích Hoạt Cho Demo)' },
            { type: 'list', ordered: true, items: [
              'Amazon QuickSight (~$24/Author/tháng) không nằm trong CDK stack.',
              'Mở Amazon QuickSight Console → biểu tượng tài khoản góc trên bên phải → Manage QuickSight.',
              'Vào Account settings → Manage → tắt Account termination protection và chọn Delete account (hoặc hủy gói Author).'
            ] },
            { type: 'subheading', text: 'Bước 4: Kiểm Tra Lại Trên AWS Billing & Cost Explorer' },
            { type: 'paragraph', text: 'Sau 24 giờ, mở AWS Billing & Cost Management → Cost Explorer để xác nhận không còn chi phí phát sinh.' },
            { type: 'image', src: `${workshopImages}aws-console-cleanup-billing.png`, alt: 'AWS Cost Explorer Sau Khi Dọn Dẹp', caption: 'AWS Cost Explorer xác nhận chi phí thực trả $0.00 trên toàn bộ 19 dịch vụ sau khi dọn dẹp.' },
            { type: 'image', src: `${workshopImages}aws-console-cleanup-credits.jpg`, alt: 'AWS Credits Summary sau khi dọn dẹp', caption: 'AWS Credits Console xác nhận tổng chi phí ước tính toàn đợt triển khai chỉ hết $1.24 trên hạn mức $200.00 credit (còn $198.76, thực trả $0.00).' }
          ]
        },
        {
          title: 'Phần B — Dọn Dẹp Môi Trường Local Docker',
          blocks: [{ type: 'code', text: '# Dừng và xóa toàn bộ 4 container (LocalStack, MinIO, Iceberg REST, Trino) kèm volume dữ liệu tạm\ndocker compose down -v\n\n# Xóa thư mục build tạm và cache kiểm thử\nrm -rf build/ cdk.out/ cdk/cdk.out/ .pytest_cache/ coverage.xml' }]
        }
      ]
    }
  ]
};
