export const proposal = {
  title: 'GHN Logistics Analytics Platform',
  vietnameseTitle: 'Nền Tảng Dữ Liệu Logistics Cho GHN',
  sourceUrl: 'https://nguyendinhtanloc-org.github.io/ndtloc_fcaj/2-proposal/',
  teamMember: {
    name: 'Võ Minh Khôi',
    role: 'Member 4: Security & Compliance'
  },
  proposedBy: {
    name: 'Nguyễn Đình Tấn Lộc',
    role: 'Data Engineering – Member 3: Data Lakehouse & Athena Iceberg Engineer'
  },
  metadata: [
    { label: 'Vai trò hệ thống', value: 'Nền tảng dữ liệu phía doanh nghiệp / đối tác tích hợp (Merchant Data Platform), kết nối dịch vụ vận chuyển Giao Hàng Nhanh (GHN)' },
    { label: 'Mã nguồn dự án', value: 'GitHub Repository: GHN Logistics Analytics Platform', url: 'https://github.com/nguyendinhtanloc-Org/aws-workshop/' },
    { label: 'Trạng thái', value: 'Kiến trúc đã chốt, hoàn thiện kiểm thử Local Docker (Trino + MinIO + Iceberg REST + LocalStack) & đang triển khai AWS CDK lên môi trường AWS Staging' }
  ],
  summary: {
    description: 'Hệ thống thu thập, xử lý thời gian thực và phân tích dữ liệu vận đơn Giao Hàng Nhanh (GHN) trên AWS bằng hai đường dữ liệu tách biệt:',
    headers: ['Tiêu chí', 'Đường phục vụ vận hành (Serving)', 'Đường phục vụ phân tích (Analytics Lakehouse)'],
    rows: [
      ['Nguồn chính', 'Webhook (GHN đẩy sang)', 'Webhook + đối soát bù giờ hằng ngày (03:00)'],
      ['Lưu trữ phục vụ', 'Amazon DynamoDB (tra cứu 1 đơn)', 'Apache Iceberg trên S3 (Bronze → Staging → Silver → Gold)'],
      ['Engine xử lý', 'AWS Lambda', 'Amazon Athena Engine v3 Serverless (MERGE INTO)'],
      ['Độ tươi dữ liệu', '< 5 giây', '<= 60 phút'],
      ['Người dùng', 'CSKH, Vận hành', 'BI / Phân tích (Amazon QuickSight)']
    ],
    decisions: [
      'Webhook-first, polling chỉ để đối soát: Polling toàn bộ 60.000–90.000 đơn mở mỗi 5 phút sẽ tạo 17–26 triệu API call/ngày (~200–300 call/giây) và chắc chắn bị GHN rate-limit (429). Do đó, hệ thống nhận Webhook làm luồng chính, còn Polling chỉ chạy 1 lần/ngày lúc 03:00 để bù các webhook bị rớt.',
      'Apache Iceberg + Athena v3 Serverless thay vì AWS Glue PySpark (ADR 005): Đơn hàng đổi trạng thái 5–7 lần trong vòng đời nên cần upsert theo dòng. Athena v3 MERGE INTO serverless giải quyết trọn vẹn với chi phí dưới $2/tháng, thay vì bật cụm Glue Spark hằng giờ ($30–$60/tháng).',
      'Không ghi đè trạng thái đã kết thúc (Two-Level State Machine): Đơn đã delivered (hoặc thuộc 7 nhóm terminal states) không bao giờ bị một event cũ đến muộn ghi đè, đồng thời vẫn cho phép vòng lặp giao lại hợp lệ (delivery_attempt = 2).'
    ],
    cost: 'Chi phí ước tính toàn hệ thống: ~$40/tháng, nằm gọn trong hạn mức credit $200 cho 3 tháng.'
  },
  context: {
    description: 'Ba đặc điểm của dữ liệu vận đơn GHN quyết định toàn bộ kiến trúc:',
    points: [
      'Quy mô: ~30.000 đơn/ngày, 60.000–90.000 đơn đang mở tại mọi thời điểm.',
      'Biến động trạng thái (Mutable): Mỗi đơn chuyển qua 5–7 trạng thái (ready_to_pick → picking → storing → delivering → delivered), không phải dữ liệu append-only thuần.',
      'API không hỗ trợ list-orders: Phải biết order_code mới gọi được chi tiết đơn, nên danh sách đơn đang mở (Watchlist) phải được quản lý như một state của pipeline trên DynamoDB.'
    ]
  },
  goals: [
    'Thu thập 100% sự kiện trạng thái của mỗi đơn hàng, kể cả khi webhook bị rớt mạng.',
    'Tra cứu trạng thái 1 đơn hàng trên DynamoDB trong < 15 ms.',
    'Cập nhật báo cáo KPI vận hành (FADR, Return Rate, OTDR, Lead Time) trong <= 60 phút.',
    'Tuân thủ Luật Bảo vệ Dữ liệu Cá nhân 91/2025/QH15: tầng BI không nhìn thấy PII thô (sử dụng View che mờ orders_masked và quy trình REDACTED).'
  ],
  outOfScope: [
    'Không quản lý danh mục sản phẩm, tồn kho, đối soát tiền mặt.',
    'Không thay thế hệ thống OMS nội bộ của doanh nghiệp.'
  ],
  architecture: {
    headers: ['Tầng', 'Lưu trữ', 'Vai trò nguồn sự thật', 'Thời gian lưu giữ'],
    rows: [
      ['Raw', 'S3 raw/', 'Sao lưu nguyên bản mọi payload Webhook/API', '30 ngày Standard → Glacier, hết hạn 365 ngày'],
      ['Bronze & Staging', 'S3 bronze_staging/ (JSON + Iceberg)', 'Dữ liệu đầu vào chuẩn hóa & bảng cách ly lỗi quarantine_records', 'Rolling buffer 7–30 ngày'],
      ['Silver', 'Iceberg ghn_analytics.orders & order_events', 'Trạng thái hiện hành + nhật ký chuyển trạng thái bất biến', 'Không giới hạn'],
      ['Gold', 'Iceberg ghn_analytics.delivery_kpis, shop_daily_kpis, route_kpis', 'KPI vận hành tổng hợp (0 cột PII)', 'Không giới hạn'],
      ['Serving', 'DynamoDB (orders, watchlist, state)', 'Tra cứu điểm 1 đơn (< 15 ms) & khóa phân tán', 'Không giới hạn'],
      ['Lỗi (DLQ)', 'SQS DLQ', 'Lưu mọi bản ghi malformed để replay qua replay_dlq.py', '14 ngày']
    ]
  },
  figures: [
    {
      src: './assets/images/proposal/aws-architecture.png',
      alt: 'Sơ đồ kiến trúc tổng thể GHN Logistics Analytics Platform trên AWS ap-southeast-1',
      caption: 'Hình 1: Kiến trúc Tổng thể Serverless Dual-Path — GHN Logistics Analytics Platform trên AWS (ap-southeast-1)',
      downloadUrl: 'https://nguyendinhtanloc-org.github.io/ndtloc_fcaj/files/aws-architecture.drawio.xml',
      downloadLabel: 'Tải file sơ đồ draw.io (.xml)'
    },
    {
      src: './assets/images/proposal/ghn-lakehouse-medallion.svg',
      alt: 'Kiến trúc chi tiết Module 03 – Apache Iceberg Medallion Lakehouse',
      caption: 'Hình 2: Kiến trúc Chi tiết Module 03 – Medallion Data Lakehouse trên Apache Iceberg (Member 3 phụ trách)'
    }
  ],
  stateMachine: {
    precedence: 'is_terminal DESC > delivery_attempt DESC > phase_rank DESC > updated_at DESC',
    points: [
      'Trạng thái kết thúc là bất biến: 7 trạng thái terminal (delivered, returned, cancelled, lost, damage, scrap, exception) không bị ghi đè bởi sự kiện cũ đến muộn.',
      'Đếm số lượt giao (delivery_attempt): Tính từ mảng log lịch sử (1 + số lần delivery_fail trước đó). Nhờ delivery_fail không phải terminal state, lần giao lại (attempt = 2) ghi đè hợp lệ lên lần giao lỗi (attempt = 1).',
      'Bảo trì Lakehouse tách khung giờ (chống lỗi Iceberg OCC): Step Functions chạy MERGE mỗi giờ, còn OPTIMIZE REWRITE DATA USING BIN_PACK và VACUUM chạy tách biệt lúc 02:00 AM ICT hàng ngày.'
    ]
  },
  security: [
    'Mã hóa at-rest: S3 Raw/Curated dùng AWS KMS CMK (có key rotation); DynamoDB và SQS dùng AWS-managed KMS.',
    'Masking ở tầng BI: View ghn_analytics.orders_masked che mờ to_phone (090*****89) và to_name (N***).',
    'Right to be Forgotten: Script scripts/redact_order.py cập nhật PII sang REDACTED đồng bộ trên cả DynamoDB và Iceberg silver.orders.'
  ],
  tests: [
    '69/69 Unit Tests pass 100% không cần mạng (python3 run_tests.py).',
    '6 kịch bản Chaos Tests (TC-01 → TC-06) chạy trên Docker Harness (Trino 435 + MinIO + Iceberg REST + LocalStack) kiểm chứng FIFO sequencing, giao lại lần 2, chống out-of-order stale, idempotent event log, bung mảng log và Athena/Trino SQL parity.'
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
  references: [
    { label: 'GitHub Repository: GHN Logistics Analytics Platform', url: 'https://github.com/nguyendinhtanloc-Org/aws-workshop/' },
    { label: 'Apache Iceberg Documentation', url: 'https://iceberg.apache.org/docs/latest/' },
    { label: 'Amazon Athena Iceberg Tables Guide', url: 'https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg.html' },
    { label: 'AWS CDK Python Reference', url: 'https://docs.aws.amazon.com/cdk/api/v2/python/' }
  ]
};
