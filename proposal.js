export const proposal = {
  title: 'GHN Logistics Analytics Platform',
  vietnameseTitle: 'Nền Tảng Dữ Liệu Logistics Cho GHN',
  sourceUrl: 'https://nguyendinhtanloc-org.github.io/ndtloc_fcaj/2-proposal/',
  metadata: [
    { label: 'Phạm vi', value: 'Nền tảng dữ liệu logistics end-to-end, tích hợp Giao Hàng Nhanh (GHN)' },
    { label: 'Kiến trúc', value: 'Webhook-first, event-driven, dual-path serving và analytical lakehouse' },
    { label: 'Mã nguồn dự án', value: 'GitHub Repository: GHN Logistics Analytics Platform', url: 'https://github.com/nguyendinhtanloc-Org/aws-workshop/' }
  ],
  summary: {
    description: 'GHN Logistics Analytics Platform thu thập dữ liệu vận đơn, xử lý gần thời gian thực, lưu lịch sử thay đổi trạng thái và cung cấp dữ liệu cho báo cáo vận hành. Cùng một nguồn dữ liệu hỗ trợ hai nhóm người dùng: bộ phận CSKH/vận hành tra cứu trạng thái hiện tại và nhóm BI/quản lý theo dõi chất lượng giao hàng, tỷ lệ hoàn, thời gian giao cùng hiệu quả theo khu vực.',
    headers: ['Tiêu chí', 'Đường phục vụ vận hành (Serving)', 'Đường phục vụ phân tích (Analytics Lakehouse)'],
    rows: [
      ['Nhu cầu', 'Tra cứu nhanh trạng thái hiện tại của một đơn', 'Theo dõi KPI như FADR, Return Rate, Lead Time, COD và Shipping Fee'],
      ['Luồng dữ liệu', 'Webhook → SQS FIFO → Lambda → DynamoDB', 'S3 / Iceberg → Athena → QuickSight'],
      ['Độ tin cậy', 'Conditional write, state machine và DLQ', 'Raw backup, reconciliation, lịch sử Iceberg và replay']
    ],
    decisions: [
      'Webhook-first thay cho polling liên tục: GHN chủ động gửi callback khi đơn được tạo hoặc đổi trạng thái; reconciliation chạy định kỳ chỉ để bù webhook bị mất hoặc gián đoạn kết nối.',
      'Apache Iceberg + Athena v3 Serverless thay vì AWS Glue PySpark (ADR 005): Đơn hàng đổi trạng thái 5–7 lần trong vòng đời nên cần upsert theo dòng. Athena v3 MERGE INTO serverless giải quyết trọn vẹn với chi phí dưới $2/tháng, thay vì bật cụm Glue Spark hằng giờ ($30–$60/tháng).',
      'Tách hai đường phục vụ: DynamoDB tối ưu point lookup cho vận hành, trong khi S3/Iceberg/Athena lưu lịch sử và tổng hợp dữ liệu cho BI.',
      'Bảo vệ dữ liệu xuyên suốt: Raw backup, least privilege, masked view, Gold không PII và redaction fence phối hợp để đáp ứng yêu cầu audit và privacy.'
    ],
    cost: 'Chi phí ước tính toàn hệ thống: khoảng ~$40/tháng.'
  },
  context: {
    description: 'Các đặc điểm vận hành và dữ liệu logistics quyết định thiết kế tổng thể của platform:',
    points: [
      'GHN không cung cấp luồng list orders phù hợp cho polling liên tục. Watchlist trong DynamoDB quản lý các đơn còn mở và loại chúng khỏi đối soát sau terminal state.',
      'Event có thể trùng hoặc đến sai thứ tự. State machine hai cấp áp dụng is_terminal > delivery_attempt > phase_rank > updated_at, bảo vệ terminal state nhưng vẫn cho phép một lần giao lại hợp lệ.',
      'Đẩy event thẳng vào queue mà chưa lưu payload gốc làm giảm khả năng phục hồi. Webhook Receiver ghi S3 Raw trước khi event đi tiếp để hỗ trợ audit, replay và backfill.',
      'Payload chứa tên, số điện thoại và địa chỉ người nhận. Dữ liệu gốc cần được bảo vệ; BI chỉ dùng masked view và Gold KPI không chứa PII.',
      'Raw cần retention phù hợp: Standard 30 ngày → Glacier → hết hạn sau 365 ngày. Phải restore object trước khi replay/backfill dữ liệu đã chuyển Glacier.'
    ]
  },
  goals: [
    'Thu thập 100% sự kiện trạng thái của mỗi đơn hàng, kể cả khi webhook bị rớt mạng.',
    'Tra cứu trạng thái 1 đơn hàng trên DynamoDB trong < 15 ms.',
    'Cập nhật báo cáo KPI vận hành (FADR, Return Rate, OTDR, Lead Time) trong <= 60 phút.',
    'Tuân thủ Luật Bảo vệ Dữ liệu Cá nhân 91/2025/QH15: tầng BI không nhìn thấy PII thô (sử dụng View che mờ orders_masked và quy trình REDACTED).'
  ],
  inScope: [
    'GHN Webhook Receiver, API Gateway, Daily Reconciliation Lambda, SQS FIFO, DLQ và replay.',
    'Processor Lambda, state machine, DynamoDB Orders/Watchlist/Reconciliation State.',
    'S3 Raw/Bronze, Iceberg Silver/Gold, Athena v3, Trino local và Step Functions.',
    'QuickSight data source, KPI queries, KMS, S3 lifecycle, IAM boundary, masking, redaction, monitoring, alarms, budget guardrail và runbook.'
  ],
  outOfScope: [
    'Quản lý sản phẩm, tồn kho hoặc OMS.',
    'Thanh toán và đối soát tài chính đầy đủ.',
    'Quản lý hệ thống nội bộ của GHN hoặc cam kết SLA chính thức với bên thứ ba.',
    'Production deployment khi chưa có tài khoản, phê duyệt và quy trình vận hành phù hợp.'
  ],
  architecture: {
    headers: ['Tầng', 'Lưu trữ', 'Vai trò nguồn sự thật', 'Thời gian lưu giữ'],
    rows: [
      ['Raw', 'S3 raw/', 'Sao lưu nguyên bản mọi payload Webhook/API', '30 ngày Standard → Glacier, hết hạn 365 ngày'],
      ['Bronze', 'S3 / Iceberg', 'Event metadata, raw URI và dữ liệu staging; chỉ pipeline truy cập', 'Không dùng trực tiếp cho BI'],
      ['Silver order_events', 'Iceberg', 'Lịch sử chuyển trạng thái append-only', 'Nguồn lịch sử và KPI'],
      ['Silver orders', 'Iceberg', 'Trạng thái hiện hành của mỗi đơn', 'Dữ liệu chi tiết; BI qua view'],
      ['Gold', 'Iceberg delivery_kpis', 'KPI tổng hợp theo ngày/tuyến, không có PII', 'Phù hợp cho BI'],
      ['Serving', 'DynamoDB (orders, watchlist, state)', 'Tra cứu điểm 1 đơn (< 15 ms) & khóa phân tán', 'Không giới hạn'],
      ['Lỗi (DLQ)', 'SQS DLQ', 'Record lỗi chờ kiểm tra và replay', '14 ngày']
    ]
  },
  figures: [
    {
      src: './assets/images/proposal/aws-architecture.png',
      alt: 'Sơ đồ kiến trúc tổng thể GHN Logistics Analytics Platform trên AWS ap-southeast-1',
      caption: 'Hình 1: Kiến trúc Tổng thể Serverless Dual-Path — GHN Logistics Analytics Platform trên AWS (ap-southeast-1)',
      downloadUrl: 'https://nguyendinhtanloc-org.github.io/ndtloc_fcaj/files/aws-architecture.drawio.xml',
      downloadLabel: 'Tải file sơ đồ draw.io (.xml)'
    }
  ],
  components: [
    { title: 'API Gateway và Webhook Receiver', details: ['Xác thực callback bằng HMAC hoặc shared token; parse, normalize và enrich dữ liệu khi cần.', 'Ghi payload gốc vào S3 Raw, đăng ký order vào Watchlist phù hợp và đẩy normalized event vào SQS FIFO.', 'Receiver không tính KPI hoặc cập nhật trực tiếp Silver/Gold.'] },
    { title: 'SQS FIFO và Reconciliation', details: ['MessageGroupId dùng order_code để tuần tự hóa event theo từng đơn mà vẫn xử lý song song các đơn khác.', 'Reconciler đọc order chưa terminal từ Watchlist, lấy snapshot mới theo lịch và dùng fencing lease để tránh xử lý trùng.', 'business_hash giúp bỏ qua payload không thay đổi; reconciliation bù webhook bị mất.'] },
    { title: 'Processor và DynamoDB', details: ['Processor validate payload, chuẩn hóa status/timestamp, tính delivery_attempt/phase_rank, áp dụng state machine và ghi DynamoDB.', 'DynamoDB hỗ trợ point lookup theo pk = ORDER#<order_code>, sk = <created_date>; Watchlist và reconciliation state có access pattern riêng.', 'Record lỗi được đưa vào DLQ; Bronze metadata giữ raw URI và hash để truy vết.'] },
    { title: 'Lakehouse, Athena và QuickSight', details: ['Luồng dữ liệu: Bronze events → bronze_staging.normalized_orders → MERGE order_events + MERGE orders → Gold delivery_kpis.', 'Athena v3 chạy trên AWS; Trino là local harness để kiểm tra SQL và Iceberg trước khi deploy.', 'QuickSight đọc delivery_kpis và orders_masked; không truy cập trực tiếp orders, Raw hoặc Bronze.'] }
  ],
  costs: {
    headers: ['Dịch vụ AWS', 'Quy cách & tải dự kiến', 'Chi phí / tháng (USD)'],
    rows: [
      ['API Gateway + Lambda', 'Webhook Receiver (~100k req/tháng) + Processor + Reconciler', '~$1.20'],
      ['SQS FIFO + DLQ', 'Hàng đợi đảm bảo thứ tự theo order_code', '~$0.40'],
      ['Amazon S3', '10 GB Raw (Glacier) + 20 GB Silver/Gold Iceberg', '~$1.20'],
      ['Amazon DynamoDB', 'On-demand (~1M writes + 2M reads/tháng)', '~$2.50'],
      ['Amazon Athena v3 Serverless', 'MERGE INTO 24 lần/ngày (~50 MB scan/lần) + truy vấn BI', '~$1.50'],
      ['Amazon QuickSight', '1 Author + Reader sessions', '~$29.00'],
      ['KMS, CloudWatch, Secrets Manager', 'Key rotation, log retention 14 ngày, budget alerts', '~$4.50'],
      ['Tổng cộng', 'Toàn bộ nền tảng End-to-End', '~$40.30 / tháng']
    ]
  },
  costPrinciples: [
    'Không triển khai NAT Gateway nếu workload không cần private egress.',
    'Dùng Parquet, partition pruning và giới hạn bytes scanned.',
    'Chuyển Raw sang Glacier sau 30 ngày; dùng DynamoDB On-demand cho tải biến động.',
    'Bật budget alert và review CDK diff trước khi deploy.'
  ],
  timeline: {
    headers: ['Giai đoạn', 'Nội dung', 'Kết quả'],
    rows: [
      ['Tuần 1', 'Local harness, Docker, LocalStack, MinIO, Trino', 'Môi trường phát triển local'],
      ['Tuần 2', 'Webhook Receiver, SQS FIFO, Processor và state machine', 'Fast path hoạt động'],
      ['Tuần 3', 'Bronze/Silver/Gold và Iceberg MERGE', 'Analytical lakehouse'],
      ['Tuần 4', 'Athena, Step Functions, maintenance và BI', 'Orchestration và dashboard path'],
      ['Tuần 5', 'Chaos test, reconciliation test, security review', 'Evidence và báo cáo nghiệm thu']
    ]
  },
  teamDomains: [
    ['Ingestion & Integration', 'Webhook, reconciliation, local harness và tích hợp hạ tầng.'],
    ['Operational Serving', 'Processor, DynamoDB, state machine và DLQ routing.'],
    ['Lakehouse & Analytics', 'Iceberg, Athena SQL, Gold KPI, orchestration và BI data path.'],
    ['Security & Compliance', 'KMS, lifecycle, IAM boundary, masking, redaction và compliance evidence.'],
    ['Quality & BI', 'Chaos testing, reconciliation validation, KPI verification và dashboard kit.']
  ],
  milestones: [
    'Chốt data contract và state machine.',
    'Dựng local environment và kết nối webhook → SQS FIFO → Processor.',
    'Tạo Bronze staging/Iceberg tables, sau đó chạy Silver/Gold curation.',
    'Tạo masked view và BI queries; bổ sung KMS, lifecycle, IAM và redaction controls.',
    'Chạy local integration/chaos tests, review PR và chuẩn bị staging AWS.'
  ],
  risks: {
    headers: ['Rủi ro', 'Tác động', 'Giảm thiểu'],
    rows: [
      ['Webhook bị mất', 'Thiếu event', 'Raw backup, reconciliation, Watchlist và replay.'],
      ['Event sai thứ tự', 'Sai current state', 'FIFO, state machine và terminal immunity.'],
      ['GHN thêm status mới', 'Không map được status', 'Gán unknown_state, monitor và không làm sập pipeline.'],
      ['PII lộ cho BI hoặc hồi sinh sau redaction', 'Vi phạm privacy / yêu cầu xóa', 'Masked view, Gold không PII, IAM boundary, PII scan và is_redacted fence.'],
      ['Athena scan lớn hoặc cần đọc Raw trên Glacier', 'Chi phí tăng hoặc replay chậm', 'Partition pruning, bytes-scanned cutoff và restore object theo runbook.'],
      ['Iceberg commit xung đột', 'Curation lỗi', 'Tách lịch MERGE và maintenance bằng Step Functions.'],
      ['Thay đổi cross-module gây regression hoặc docs lệch code', 'Ảnh hưởng module/triển khai', 'PR review, contract test, full suite, ADR, synth và đồng bộ runbook.']
    ]
  },
  references: [
    { label: 'GitHub Repository: GHN Logistics Analytics Platform', url: 'https://github.com/nguyendinhtanloc-Org/aws-workshop/' },
    { label: 'Apache Iceberg Documentation', url: 'https://iceberg.apache.org/docs/latest/' },
    { label: 'Amazon Athena Iceberg Tables Guide', url: 'https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg.html' },
    { label: 'AWS CDK Python Reference', url: 'https://docs.aws.amazon.com/cdk/api/v2/python/' }
  ]
};
