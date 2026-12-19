# Workshop — GHN Logistics Analytics Platform

## Cách sử dụng nội dung Workshop

Workshop này hướng dẫn người học đi qua toàn bộ project GHN Lakehouse theo đúng dòng chảy của dữ liệu: từ lúc GHN gửi webhook, hệ thống tiếp nhận và lưu dữ liệu, xử lý trạng thái đơn hàng, đưa dữ liệu vào Lakehouse, tạo KPI và cung cấp dữ liệu cho BI.

Khác với Proposal, phần Workshop tập trung vào **cách hệ thống được xây dựng**, vì sao từng thành phần tồn tại, các contract giữa các module và cách kiểm tra kết quả trong môi trường local.

Workshop không chỉ hướng dẫn “chạy lệnh nào”, mà còn giải thích các quyết định phía sau:

- Vì sao dùng webhook-first thay vì polling liên tục.
- Vì sao phải có S3 Raw trước khi đưa event vào queue.
- Vì sao DynamoDB và Iceberg cùng tồn tại.
- Vì sao cần state machine và idempotency.
- Vì sao BI không đọc trực tiếp bảng `orders`.
- Vì sao redaction phải được bảo vệ ở cả DynamoDB, Processor và Iceberg MERGE.

---

# Cây menu đề xuất cho trang Workshop

```text
Workshop — GHN Lakehouse
├── 1. Bắt đầu với Workshop
│   ├── Mục tiêu Workshop
│   ├── Kiến trúc cần nắm trước khi thực hành
│   └── Cấu trúc repository
├── 2. Bài toán nghiệp vụ và data contract
│   ├── Vòng đời của một đơn hàng
│   ├── Các loại dữ liệu trong payload GHN
│   └── Phân loại PII và dữ liệu không nhạy cảm
├── 3. Ingestion Layer
│   ├── Webhook-first
│   ├── Webhook Receiver
│   ├── S3 Raw
│   ├── SQS FIFO
│   └── Reconciliation
├── 4. Fast-Path Operational Serving
│   ├── Processor Lambda
│   ├── State Machine hai cấp
│   ├── DynamoDB Orders
│   └── DLQ và replay
├── 5. Analytical Lakehouse
│   ├── Bronze
│   ├── Bronze Staging
│   ├── Silver order_events
│   ├── Silver orders
│   ├── Gold delivery_kpis
│   └── Athena/Trino MERGE
├── 6. BI và Masking
│   ├── orders_masked
│   ├── QuickSight data boundary
│   └── KPI data flow
├── 7. Security, Privacy và Governance
│   ├── KMS và encryption
│   ├── S3 Lifecycle
│   ├── IAM Role Matrix
│   ├── Right-to-be-Forgotten
│   ├── PII scan và log hygiene
│   └── Compliance evidence
├── 8. Orchestration và vận hành
│   ├── Step Functions
│   ├── EventBridge schedules
│   ├── CloudWatch/SNS
│   └── Runbook và recovery
├── 9. Kế hoạch triển khai Workshop
│   ├── Giai đoạn 1: hiểu kiến trúc
│   ├── Giai đoạn 2: dựng local environment
│   ├── Giai đoạn 3: chạy pipeline
│   ├── Giai đoạn 4: kiểm soát dữ liệu
│   └── Giai đoạn 5: review và bàn giao
└── 10. Giới hạn và bước tiếp theo
```

> Ba mục Testing, Cost Estimation và Cleanup tài nguyên được giữ thành các mục chung riêng của website, không lặp lại trong tài liệu này.

---

# 1. Bắt đầu với Workshop

## 1.1. Bài toán và mục tiêu Workshop

GHN Logistics Analytics Platform thu thập dữ liệu vận đơn từ GHN để phục vụ hai nhóm nhu cầu: CSKH/Operations cần tra cứu trạng thái hiện tại của một đơn hàng; BI và quản lý cần theo dõi chất lượng giao hàng, tỷ lệ hoàn và lead time theo thời gian, tuyến và shop. Một đơn có thể đổi trạng thái nhiều lần; event có thể trùng, đến sai thứ tự hoặc bị mất; payload cũng có thể chứa PII của người nhận.

Vì vậy, project kết hợp ingestion đáng tin cậy, xử lý event bất đồng bộ, chống duplicate và stale event, tra cứu vận hành nhanh, lưu lịch sử/current state trong Lakehouse, tổng hợp KPI cho BI, bảo vệ PII và kiểm soát chi phí/lifecycle. Các module Lambda, SQL và CDK liên kết thành một pipeline thống nhất:

```mermaid
flowchart TD
  GHN["GHN gửi event"] --> Receiver["Webhook Receiver tiếp nhận"]
  Receiver --> Raw["S3 Raw lưu payload gốc"]
  Raw --> SQS["SQS FIFO giữ event theo thứ tự"]
  SQS --> Processor["Processor chuẩn hóa và ghi DynamoDB"]
  Processor --> Bronze["Bronze lưu dữ liệu phục vụ lakehouse"]
  Bronze --> Silver["Iceberg Silver lưu event history và current state"]
  Silver --> Gold["Gold tổng hợp KPI"]
  Gold --> BI["Gold KPI / Masked View"]
  BI --> QuickSight["QuickSight"]
```

### Kết quả mong đợi sau Workshop

Người học không chỉ chạy được pipeline mà còn giải thích được vì sao từng lớp tồn tại, dữ liệu đi qua đâu và cần kiểm chứng những gì trước khi chuyển từ local harness sang AWS staging. Cụ thể, người học có thể:

- Mô tả đường đi của webhook từ GHN đến DynamoDB và Iceberg.
- Phân biệt operational serving với analytical serving; giải thích vai trò của Raw, Bronze, Silver và Gold.
- Giải thích `MessageGroupId = order_code`, state machine, delivery attempt và terminal state.
- Kiểm tra masked view và data access boundary.
- Chạy pipeline local trước khi chuẩn bị AWS staging.

Workshop cũng giúp người học phân biệt ba loại hoạt động thường bị trộn lẫn:

- **Xây dựng:** viết Lambda, SQL, CDK và scripts.
- **Kiểm chứng:** chạy local pipeline, query dữ liệu và kiểm tra invariant.
- **Triển khai:** dùng CDK deploy lên AWS staging hoặc production sau khi được phê duyệt.

`cdk synth` chỉ thuộc bước kiểm chứng template. Nó chưa tạo hoặc thay đổi resource trên AWS.

## 1.2. Kiến trúc cần nắm trước khi thực hành

Project có hai đường dữ liệu chính.

### Đường vận hành

Đường vận hành ưu tiên độ trễ thấp:

```mermaid
flowchart LR
  Webhook["Webhook"] --> SQS["SQS FIFO"] --> Processor["Processor Lambda"] --> DynamoDB["DynamoDB"]
```

Đường này trả lời các câu hỏi như:

- Đơn hàng `ORDER-001` đang ở trạng thái nào?
- Đơn đã giao bao nhiêu lần?
- Đơn đã terminal hay chưa?
- CSKH có thể tra cứu trạng thái hiện tại không?

### Đường phân tích

Đường phân tích ưu tiên lịch sử, khả năng truy vấn và tổng hợp:

```mermaid
flowchart LR
  Raw["Raw/Bronze"] --> Staging["Bronze Staging"] --> Silver["Iceberg Silver"] --> Gold["Gold"] --> BI["BI"]
```

Đường này trả lời các câu hỏi như:

- First-Attempt Delivery Rate là bao nhiêu?
- Tỷ lệ hoàn theo ngày hoặc tuyến là bao nhiêu?
- Lead time trung bình của các đơn đã giao là bao nhiêu?
- COD và shipping fee phân bổ theo tỉnh như thế nào?

Hai đường dùng chung nguồn event nhưng có mục tiêu khác nhau. DynamoDB không thay thế Iceberg; Iceberg cũng không thay thế DynamoDB.

## 1.3. Cấu trúc repository

Một số thư mục quan trọng:

| Thư mục | Vai trò |
|---|---|
| `cdk/` | AWS infrastructure được viết bằng Python CDK |
| `src/lambda/ingestor/` | Webhook, GHN client, normalization, reconciliation |
| `src/lambda/processor/` | Transform, DynamoDB writer và Bronze writer |
| `sql/` | DDL, MERGE, maintenance, masked view và Gold KPI |
| `scripts/` | Local harness, seed data, replay, validation và operational tools |
| `tests/` | Integration, E2E, chaos và infrastructure tests |
| `docs/` | Proposal, ADR, architecture, runbook và module walkthrough |
| `quicksight/` | KPI query và BI-related assets |

Các phần security của Member 4 được đánh dấu trong Workshop để dễ nhận diện, nhưng chúng luôn gắn với các module khác vì security phải được thực thi xuyên suốt data flow.

---

# 2. Bài toán nghiệp vụ và Data Contract

## 2.1. Vòng đời của một đơn hàng

Một đơn hàng GHN không phải là một bản ghi tĩnh. Trong quá trình giao, trạng thái của đơn có thể thay đổi nhiều lần:

```mermaid
flowchart TD
  Ready["ready_to_pick"] --> Picking["picking"]
  Picking --> Picked["picked"]
  Picked --> Transit["storing / sorting / transporting"]
  Transit --> Delivering["delivering"]
  Delivering --> Delivered["delivered"]
  Delivering --> Failed["delivery_fail → giao lại"]
```

Một đơn có thể đi qua nhiều attempt giao. Vì vậy, hệ thống cần lưu cả:

- Trạng thái hiện tại.
- Số lần giao.
- Giai đoạn trong attempt hiện tại.
- Mốc thời gian cập nhật.
- Lịch sử event trước đó.

Các terminal state như `delivered`, `returned`, `cancelled`, `lost`, `damage` hoặc `scrap` phải được bảo vệ khỏi những event cũ đến muộn.

## 2.2. Các nguồn dữ liệu GHN

Project xử lý hai dạng payload chính:

### Order Detail

Order Detail là snapshot đầy đủ của đơn hàng. Payload này thường có:

- `order_code`
- `status`
- `created_date`
- `updated_date`
- `weight`
- `shipping_fee`
- `cod_amount`
- thông tin người nhận
- mảng `log` lịch sử trạng thái

### Webhook Callback

Webhook Callback là event được GHN gửi khi có thay đổi. Callback có thể sử dụng PascalCase và không phải lúc nào cũng chứa đầy đủ trường của Order Detail.

Webhook Handler phải normalize callback về một internal contract thống nhất trước khi đưa vào SQS và Bronze.

## 2.3. Phân loại dữ liệu

Các trường cần phân biệt trong contract:

### PII

- `to_name`
- `to_phone`
- `to_address`

### Dữ liệu vận hành

- `order_code`
- `status`
- `delivery_attempt`
- `phase_rank`
- `created_at`
- `updated_at`
- `delivered_at`

### Dữ liệu tài chính/nghiệp vụ

- `weight`
- `shipping_fee`
- `cod_amount`
- `lead_time_hours`
- `to_province_id`
- `to_district_id`

PII có thể tồn tại ở Raw, Bronze, Silver và DynamoDB vì pipeline cần xử lý dữ liệu đầy đủ. Tuy nhiên, không phải lớp nào cũng được phép đưa dữ liệu đó ra cho người dùng cuối. Gold và masked BI surface phải loại bỏ hoặc che PII.

---

# 3. Ingestion Layer

## 3.1. Vì sao dùng Webhook-first

Polling liên tục danh sách đơn mở có ba vấn đề:

- Số lượng API request tăng rất lớn.
- Dễ bị giới hạn rate limit từ GHN.
- Hệ thống phải duy trì nhiều lần gọi không cần thiết cho những đơn không thay đổi.

Webhook-first chuyển phần lớn trách nhiệm phát hiện thay đổi cho GHN. Khi có event, hệ thống phản ứng ngay thay vì phải liên tục hỏi lại.

Polling không bị loại bỏ hoàn toàn. Reconciliation vẫn được dùng như một lớp an toàn để tìm những event đã bị mất.

## 3.2. Webhook Receiver

Webhook Receiver là cổng vào đầu tiên của hệ thống. Nó không nên làm quá nhiều việc trong một request vì mục tiêu của receiver là nhận event nhanh và bền vững.

Các bước chính:

1. Nhận HTTP callback từ API Gateway.
2. Xác thực HMAC hoặc shared token.
3. Parse JSON và kiểm tra payload cơ bản.
4. Normalize field name và timestamp.
5. Ghi payload vào S3 Raw.
6. Đăng ký order vào Watchlist nếu cần.
7. Đẩy message vào SQS FIFO.
8. Trả response cho GHN.

Receiver không tính KPI, không quyết định current state cuối cùng và không trực tiếp ghi Silver/Gold.

## 3.3. S3 Raw

S3 Raw là nơi lưu bản gốc của payload trước khi qua những bước transform phức tạp hơn. Khi Bronze, Processor hoặc Athena có lỗi, team vẫn có thể quay lại Raw để điều tra hoặc replay.

Các nguyên tắc của Raw:

- Không ghi dữ liệu giả làm dữ liệu production.
- Không cho public access.
- Bắt buộc SSL.
- Mã hóa bằng KMS Customer Managed Key.
- Bật versioning.
- Áp dụng lifecycle rõ ràng.

Lifecycle hiện tại:

```text
Ngày 0–30: S3 Standard
Sau ngày 30: Glacier
Sau 365 ngày: expire
```

Raw object đã chuyển Glacier cần được restore trước khi đọc lại. Đây là điểm phải ghi rõ trong runbook để người vận hành không tưởng rằng dữ liệu Glacier có thể đọc ngay như S3 Standard.

## 3.4. SQS FIFO

SQS FIFO làm ba việc:

- Tách receiver khỏi processor.
- Hấp thụ traffic burst.
- Giữ thứ tự event trong cùng một `order_code`.

Message group được đặt theo order code:

```text
MessageGroupId = order_code
```

Những event của `ORDER-001` phải đi theo thứ tự trong group của nó, trong khi event của `ORDER-002` có thể được xử lý độc lập.

FIFO cũng hỗ trợ deduplication trong một cửa sổ thời gian. Tuy nhiên, deduplication của queue không thay thế idempotency ở Processor và Iceberg vì event có thể quay lại sau thời gian dedup hoặc qua replay.

## 3.5. Reconciliation

Reconciliation Lambda chạy theo lịch và đọc các order chưa terminal từ Watchlist. Với mỗi order, nó:

1. Acquire fencing lease.
2. Gọi GHN Order Detail.
3. Normalize response.
4. Tính `business_hash`.
5. So sánh với trạng thái serving.
6. Nếu có thay đổi, ghi Raw và đẩy event vào SQS.
7. Cập nhật hash và trạng thái lease.
8. Đánh dấu Watchlist terminal khi đủ điều kiện.

Fencing lease tránh hai process cùng xử lý một order. `business_hash` giúp short-circuit khi payload mới không khác payload đã xử lý.

Có thể chạy một event mẫu qua local harness:

```bash
python3 scripts/smoke_local_pipeline.py --status delivered --minio
```

Sau khi chạy, kiểm tra event trong SQS FIFO, object Raw và kết quả Processor. Nếu gửi lại cùng event, xác nhận hệ thống xử lý idempotent thay vì tạo thêm state hoặc event row ngoài ý muốn. Đây là kiểm tra local, không phải bằng chứng AWS staging.

---

# 4. Fast-Path Operational Serving

## 4.1. Processor Lambda

Processor là nơi biến normalized event thành item có thể ghi vào DynamoDB và metadata có thể lưu vào Bronze.

Các bước của Processor:

1. Nhận SQS event hoặc S3 notification.
2. Đọc order payload.
3. Validate required fields.
4. Normalize status.
5. Parse timestamp.
6. Convert numeric values sang kiểu phù hợp với DynamoDB.
7. Tính `delivery_attempt` và `phase_rank`.
8. Ghi DynamoDB bằng conditional write.
9. Ghi Bronze nếu cần.
10. Chuyển record lỗi vào DLQ.

Processor không tính Gold KPI. Nó chỉ chuẩn bị dữ liệu đúng và an toàn cho các lớp tiếp theo.

## 4.2. State Machine hai cấp

State machine bảo vệ current state bằng bốn tiêu chí:

```text
is_terminal > delivery_attempt > phase_rank > updated_at
```

### `is_terminal`

Nếu order đã terminal, event cũ không được làm nó quay về trạng thái đang giao.

### `delivery_attempt`

Attempt mới có thể ghi đè attempt cũ hợp lệ. Ví dụ, `delivering` ở attempt 2 có thể thay thế `delivery_fail` ở attempt 1.

### `phase_rank`

Trong cùng một attempt, phase sau có ưu tiên cao hơn phase trước. Điều này giúp chống clock skew.

### `updated_at`

Timestamp chỉ là tie-breaker cuối khi terminal state, delivery attempt và phase rank không phân biệt được event. Thứ tự này tránh để clock skew hoặc event đến muộn làm lùi current state.

## 4.3. DynamoDB Orders

DynamoDB phục vụ point lookup:

```text
pk = ORDER#<order_code>
sk = <created_date>
```

Item có thể chứa:

- current status;
- terminal flag;
- delivery attempt;
- phase rank;
- created/updated timestamps;
- financial fields;
- recipient fields cần cho serving và redaction;
- redaction metadata.

DynamoDB không phải analytical warehouse. Các truy vấn theo ngày, theo tỉnh hoặc tổng hợp lịch sử nên đi qua Iceberg/Athena.

## 4.4. DLQ và replay

DLQ giữ những record không thể xử lý bình thường, ví dụ:

- JSON malformed.
- Thiếu required field.
- Lỗi ghi downstream.
- Lỗi tạm thời cần retry/replay.

Trước khi replay, người vận hành phải dùng dry-run để xem record và xác định nguyên nhân. Không xóa DLQ thủ công khi chưa biết vì sao record thất bại.

Khi record có PII, log chỉ nên ghi metadata an toàn như order code, reason và timestamp; không log nguyên payload.

---

# 5. Analytical Lakehouse

## 5.1. Bronze

Bronze là lớp lưu dấu event bất biến và liên kết đến Raw. Bronze không phải lớp mà BI đọc trực tiếp.

Bronze metadata thường gồm:

- event ID;
- order code;
- status;
- event type;
- source;
- event time;
- ingest time;
- raw URI;
- raw SHA-256.

`raw_uri` giúp truy ngược từ event về payload gốc. `raw_sha256` giúp kiểm tra payload có bị thay đổi không.

## 5.2. Bronze Staging

Bronze staging là lớp trung gian để làm phẳng dữ liệu và chuẩn hóa input cho Silver MERGE.

Các trường được chuẩn hóa gồm:

- status;
- created/updated timestamp;
- delivery attempt;
- phase rank;
- weight;
- shipping fee;
- COD;
- lead time;
- recipient data;
- source và ingest metadata.

Bronze staging giúp SQL MERGE không phải đọc trực tiếp cấu trúc JSON phức tạp của Raw.

## 5.3. Silver `order_events`

`order_events` là bảng append-only. Mỗi event hợp lệ được lưu một lần dựa trên event identity.

Bảng này phục vụ:

- xem lịch sử thay đổi trạng thái;
- tính lead time;
- phân tích cohort;
- kiểm tra event có bị thiếu hay duplicate không;
- hỗ trợ điều tra khi current state không đúng.

Bảng event không dùng để đại diện cho current state duy nhất của order. Current state nằm ở bảng `orders`.

## 5.4. Silver `orders`

`orders` là current-state snapshot, mỗi order có một bản ghi đại diện cho trạng thái được ưu tiên cao nhất.

MERGE vào bảng này phải:

- deduplicate source batch;
- áp dụng state ordering;
- không ghi đè terminal state bằng event cũ;
- giữ những field cũ nếu source không có giá trị mới;
- giữ `REDACTED` nếu order đã được redaction.

### Redaction fence

Nếu `is_redacted=true`, các field PII không được lấy lại từ source event mới:

```mermaid
flowchart TD
  Redacted["target.is_redacted = true"] --> Name["Giữ target.to_name"]
  Redacted --> Phone["Giữ target.to_phone"]
  Redacted --> Address["Giữ target.to_address"]
```

Đây là điểm nối giữa phần privacy và Lakehouse MERGE. Nếu chỉ update dữ liệu một lần mà không có fence, PII có thể hồi sinh sau reconciliation hoặc webhook tiếp theo. DynamoDB phục vụ point lookup; Iceberg lưu lịch sử và analytical current state — không dùng DynamoDB thay cho analytical warehouse.

Lineage cần giữ liên kết để có thể điều tra ngược: `raw_uri` trỏ đến payload gốc, `raw_sha256` hỗ trợ kiểm tra integrity, còn metadata được mang từ Bronze qua Staging và các bảng Silver theo data contract. Khi có vấn đề ở Silver, lineage hỗ trợ truy về Bronze/Raw để audit, replay hoặc debugging.

## 5.5. Gold `delivery_kpis`

Gold là lớp dành cho KPI tổng hợp. Một số KPI chính:

- Total Orders.
- Delivered Orders.
- First-Attempt Delivery Rate.
- First-Attempt Completed.
- Return Rate.
- Mature Cohort Orders.
- Average Lead Time.
- Total COD.
- Total Shipping Fee.

Gold không cần tên, số điện thoại hoặc địa chỉ người nhận. Vì vậy, Gold là data surface phù hợp cho nhiều dashboard BI.

## 5.6. Athena và Trino

Athena v3 là engine dự kiến dùng trên AWS. Trino là engine local để kiểm tra SQL trước khi deploy.

Điểm cần lưu ý:

- SQL local có thể dùng catalog prefix khác Athena.
- Trino local có thể không hỗ trợ tạo view giống Athena.
- Local harness có thể materialize `orders_masked` thành table snapshot.
- Production Athena cần dùng view động để đọc dữ liệu mới nhất.

Khi local dùng fallback table cho masked view, phải rebuild table sau khi source `orders` thay đổi, đặc biệt sau redaction.

---

# 6. BI và Masking

## 6.1. `orders_masked`

`orders_masked` là data surface dành cho BI và analyst. View chỉ expose các field cần thiết cho phân tích, đồng thời xử lý PII:

```text
to_name  = Nguyễn Văn A  → N***
to_phone = 0901234567    → 090*****67
to_address               → không xuất hiện
```

Nếu giá trị đã là `REDACTED`, view không được mask thêm:

```text
REDACTED → REDACTED
```

Điều này giúp output phản ánh đúng rằng PII đã được xử lý theo quy trình redaction.

## 6.2. QuickSight data boundary

QuickSight không nên kết nối trực tiếp vào bảng Silver có PII. Data source nên là:

- `delivery_kpis` cho KPI tổng hợp;
- `orders_masked` cho order-level detail đã che mờ.

Các query BI cần được kiểm tra để bảo đảm không tham chiếu:

```text
orders.to_name
orders.to_phone
orders.to_address
```

hoặc bảng `orders` gốc khi không có lý do nghiệp vụ được phê duyệt.

## 6.3. KPI data flow

```mermaid
flowchart TD
  Silver["Silver orders"] --> KPI["delivery_kpis → KPI dashboard"]
  Silver --> Masked["orders_masked → masked detail analysis"]
```

Dashboard phải được kiểm tra cả logic KPI và privacy. Một KPI tính đúng nhưng lấy dữ liệu từ bảng sai vẫn là một kết quả không đạt yêu cầu.

---

# 7. Security, Privacy và Governance

## 7.1. KMS và encryption

S3 Raw và S3 Curated sử dụng Customer Managed KMS Keys riêng theo domain. Các key bật automatic rotation.

CDK là nơi khai báo:

- key description;
- rotation;
- removal policy;
- bucket encryption key;
- bucket access control.

DynamoDB và SQS hiện dùng AWS-managed KMS encryption theo scope 2B. Đây vẫn là encryption at rest, nhưng không có khả năng revoke riêng theo customer-managed domain key như S3.

Có thể kiểm tra cấu hình template bằng:

```bash
cdk synth --app "python3 cdk/app.py"
```

`cdk synth` không deploy và không thay đổi tài nguyên trong AWS account.

## 7.2. S3 security và lifecycle

S3 Raw/Curated có các control:

- Block Public Access.
- SSL enforcement.
- Versioning.
- KMS encryption.
- Lifecycle rule.
- Retain policy cho dữ liệu quan trọng.

Raw lifecycle:

```mermaid
flowchart TD
  Raw["raw object"] --> Standard["0–30 ngày: S3 Standard"]
  Raw --> Glacier["sau 30 ngày: Glacier"]
  Raw --> Expire["sau 365 ngày: expire"]
```

## 7.3. IAM Role Matrix

IAM Role Matrix là access contract để team triển khai least privilege; quyền thực tế phải được đối chiếu với policy đã deploy.

| Persona | Được phép | Không được phép |
|---|---|---|
| BI Analyst | `orders_masked`, `delivery_kpis` | `orders` gốc, Raw/Bronze, DynamoDB PII, secrets |
| CSKH/Operations | Point lookup order theo nghiệp vụ | Scan tùy ý toàn bộ Raw/Silver |
| Processor | Đọc event, ghi DynamoDB/Bronze, gửi DLQ | Quản trị toàn bộ account |
| Reconciler | Watchlist, reconciliation state, Raw, SQS | Quyền BI không cần thiết |
| Security/Compliance | Audit và redaction theo phê duyệt | Dùng quyền audit cho hoạt động thường ngày |

IAM `AccessDenied` cho Analyst khi truy vấn bảng gốc là negative test cần xác minh trên AWS staging sau khi role/policy thật được triển khai; không coi ma trận này tự nó là bằng chứng đã kiểm thử quyền.

## 7.4. Right-to-be-Forgotten

Project chọn redaction thay vì xóa toàn bộ order record:

```text
to_name    = REDACTED
to_phone   = REDACTED
to_address = REDACTED
is_redacted = true
redacted_at = timestamp
```

Lý do giữ order record:

- order có thể là chứng từ nghiệp vụ;
- Gold KPI vẫn cần số liệu đơn hàng;
- lịch sử trạng thái vẫn cần để audit;
- xóa toàn bộ row có thể làm sai dữ liệu đối soát.

Script `redact_order.py` có dry-run mặc định. Chỉ `--apply` mới ghi dữ liệu. Chạy lại cùng một order phải an toàn và báo `already-redacted`.

```bash
python3 scripts/redact_order.py <ORDER_CODE> --created-date YYYY-MM-DD
python3 scripts/redact_order.py <ORDER_CODE> --created-date YYYY-MM-DD --apply
```

Chỉ dùng dữ liệu PII giả lập khi thực hành; `--apply` là thao tác ghi và chỉ chạy sau khi đã review đúng order, ngày tạo và phê duyệt yêu cầu.

## 7.5. Ngăn PII hồi sinh

Redaction phải được bảo vệ ở nhiều điểm:

- Transformer đưa recipient fields và redaction metadata vào item.
- DynamoDB writer không cho event mới ghi đè item đã redacted.
- Iceberg MERGE giữ giá trị PII hiện tại nếu target đã redacted.
- Local lakehouse runner dùng cùng invariant với production SQL.

## 7.6. PII scan và log hygiene

`scan_pii.py` kiểm tra:

- masked view có tồn tại không;
- `to_address` có bị expose không;
- Gold SQL có PII không;
- BI SQL có query bảng thô không;
- fixture có phone pattern không;
- Processor/Webhook handler có log raw payload không.

Log nên ghi:

```text
order_code
status
error reason
source
timestamp
```

Log không nên ghi:

```text
to_name
to_phone
to_address
raw order payload
```

Chạy các kiểm tra local nếu scripts có trong checkout:

```bash
python3 scripts/scan_pii.py
python3 scripts/validate_contract_fixtures.py
```

Kết quả local không thay thế CloudWatch log audit trên Lambda đã deploy.

---

# 8. Orchestration và vận hành

## 8.1. Step Functions

Step Functions điều phối các bước lakehouse theo thứ tự:

```mermaid
flowchart TD
  Events["MERGE order_events"] --> Orders["MERGE orders"] --> Gold["Refresh Gold KPI"]
```

Maintenance được tách khỏi curation để hạn chế xung đột Iceberg commit:

```mermaid
flowchart TD
  Orders["OPTIMIZE orders"] --> Events["OPTIMIZE order_events"] --> Vacuum["VACUUM"]
```

## 8.2. EventBridge schedules

Các lịch chính:

- Reconciliation chạy theo lịch hằng ngày.
- Lakehouse curation chạy theo lịch định kỳ.
- Maintenance chạy trong khung giờ riêng, không chồng lên MERGE.

Lịch thực tế cần được kiểm tra lại theo timezone được cấu hình trong CDK và mô tả trong runbook.

## 8.3. CloudWatch và SNS

Monitoring cần quan sát:

- Lambda errors;
- SQS backlog;
- DLQ depth;
- API Gateway 5xx;
- queue age;
- DynamoDB write behavior;
- workflow failure.

CloudWatch Alarm gửi thông báo qua SNS khi pipeline có dấu hiệu bất thường.

## 8.4. Runbook và recovery

Runbook cần trả lời được:

- Khi nào kiểm tra webhook?
- Khi nào kiểm tra SQS backlog?
- Khi nào replay DLQ?
- Khi nào chạy backfill?
- Khi nào restore Glacier?
- Làm thế nào kiểm tra PII leak?
- Làm thế nào rollback một thay đổi CDK?

Một nguyên tắc quan trọng: không xóa DLQ hoặc dữ liệu audit thủ công trước khi xác định nguyên nhân và lưu lại bằng chứng.

## 8.5. Troubleshooting & Reflection

Các lỗi thường gặp khi chuẩn bị môi trường:

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| `python: command not found` | macOS có `python3` nhưng không có alias `python` | Dùng `python3` |
| `externally-managed-environment` | pip bị chặn khi cài package vào Python hệ thống | Tạo và kích hoạt virtual environment |
| `cdk: command not found` | Chưa cài AWS CDK CLI | Cài CLI khi cần synth/deploy |
| `No module named aws_cdk` | Chưa cài dependency CDK trong virtual environment | Cài `cdk/requirements.txt` vào đúng environment |
| Docker service không healthy | Docker chưa chạy, cấu hình sai hoặc port bị chiếm | Kiểm tra `docker compose ps` và `docker compose logs` |

Các lỗi liên quan data và masking:

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| `orders_masked` hiện PII cũ trên local | Trino fallback đang đọc table snapshot | Chạy lại `scripts/verify_bi_kpis.py` để dựng/kiểm tra lại masked surface |
| PII quay lại sau MERGE | Một write path chưa giữ `is_redacted` fence | Kiểm tra schema, MERGE và local runner |
| Redaction chạy lại vẫn update | Script hoặc write path chưa idempotent | Kiểm tra trạng thái; lần chạy lặp phải nhận diện `already-redacted` |
| Athena `AccessDenied` | Role thiếu quyền hoặc đang truy vấn protected table | Đối chiếu IAM Role Matrix; xác minh policy trên AWS staging |
| Raw Glacier không đọc được ngay | Object đã chuyển sang storage class lạnh | Restore object trước khi replay/backfill |

Điểm khó của project không nằm ở việc gọi riêng từng AWS service, mà ở việc giữ cho nhiều lớp dữ liệu tuân theo cùng một contract. Thay đổi ở Processor có thể ảnh hưởng DynamoDB, Bronze và Iceberg; thay đổi schema có thể ảnh hưởng MERGE, BI và migration.

Bài học rút ra:

- IaC giúp infrastructure có thể review và tái lập.
- Local harness giúp tìm lỗi trước khi sử dụng AWS.
- Idempotency cần được bảo đảm từ queue đến Iceberg.
- Masking không thay thế IAM.
- Redaction cần được bảo vệ ở mọi write path.
- Local verification không được trình bày thành production evidence.

### [Member 4] Data Governance & Security

Member 4 phối hợp với các owner module để đối chiếu ADR 006 với code, kiểm tra KMS và S3 Lifecycle, xây dựng IAM Role Matrix, kiểm tra masked view, và bảo vệ redaction trên DynamoDB/Iceberg. Đây là shared contract xuyên suốt pipeline, không phải quyền sở hữu toàn bộ Lakehouse, MERGE, Gold KPI hay BI. Các kết quả local cần được ghi nhận bằng output tương ứng; IAM negative test và CloudWatch audit cần xác minh trên AWS staging nếu chưa có evidence.

---

# 9. Kế hoạch triển khai Workshop

## 9.1. Giai đoạn 1 — Đọc kiến trúc và data contract

Bắt đầu bằng việc đọc:

- `README.md`;
- `docs/PROPOSAL.md`;
- `docs/architecture.md`;
- `docs/data-contracts.md`;
- `docs/runbook.md`;
- các ADR liên quan.

Mục tiêu của giai đoạn này là hiểu hệ thống trước khi chạy lệnh. Người học cần biết từng lớp có source of truth nào, dữ liệu đi đâu và thành phần nào chịu trách nhiệm cho mỗi bước.

## 9.2. Giai đoạn 2 — Dựng local environment

### Prerequisites và lưu ý an toàn

Local harness có thể chạy mà không deploy AWS thật: LocalStack mô phỏng các AWS API cần thiết, MinIO lưu object, Iceberg REST quản lý catalog và Trino thực thi SQL. Cần Python 3.11 trở lên, Docker Desktop/Compose, Git và virtual environment Python. AWS CLI và CDK CLI chỉ cần khi synth/deploy hoặc kiểm tra AWS staging.

Trên macOS, dùng `python3` nếu lệnh `python` không tồn tại. Nếu pip báo `externally-managed-environment`, cài package trong virtual environment thay vì Python hệ thống. Không commit `.env`, AWS credentials, GHN API token hoặc webhook secret. Trước khi deploy, xác nhận AWS profile và Region. `cdk synth` chỉ tạo/kiểm tra CloudFormation template, chưa thay đổi tài khoản AWS.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
pip install -r cdk/requirements.txt
```

Khởi động:

```bash
docker compose up -d
```

Sau đó kiểm tra các service:

- LocalStack;
- MinIO;
- Iceberg REST;
- Trino.

Khởi tạo resources:

```bash
python3 scripts/init_local_env.py
python3 scripts/init_lakehouse_local.py
```

## 9.3. Giai đoạn 3 — Chạy pipeline sample

Seed dữ liệu mẫu, sau đó chạy các bước:

```mermaid
flowchart TD
  Bronze["Bronze event"] --> Staging["Bronze staging"]
  Staging --> Events["Silver order_events"]
  Events --> Orders["Silver orders"]
  Orders --> Gold["Gold delivery_kpis"]
```

Ở mỗi lớp, cần kiểm tra schema, record count, status, timestamps và các field quan trọng.

## 9.4. Giai đoạn 4 — Kiểm tra ingestion và serving

Kiểm tra:

- Webhook authentication.
- Raw object có được ghi không.
- SQS có đúng `MessageGroupId` không.
- Processor có transform đúng status không.
- DynamoDB có ghi đúng key không.
- Duplicate/stale event có bị bỏ qua đúng không.
- DLQ có nhận record lỗi không.

## 9.5. Giai đoạn 5 — Kiểm tra lakehouse và BI

Kiểm tra:

- Bronze metadata có raw URI và hash không.
- Silver `order_events` có append-only và idempotent không.
- Silver `orders` có current state đúng không.
- Gold KPI có đúng metric không.
- BI query có dùng Gold/masked view không.

## 9.6. Giai đoạn 6 — Kiểm tra security và privacy

Các bước chính:

1. Chạy `cdk synth`.
2. Kiểm tra KMS key rotation trong template.
3. Kiểm tra Raw lifecycle 30 ngày → Glacier → 365 ngày.
4. Chạy masking verification.
5. Chạy PII scan.
6. Tạo một item DynamoDB có PII giả lập.
7. Chạy redaction dry-run.
8. Chạy redaction `--apply`.
9. Query DynamoDB và Iceberg.
10. Refresh Silver.
11. Xác nhận PII không hồi sinh.
12. Chạy redaction lần hai để kiểm tra idempotency.

## 9.7. Giai đoạn 7 — Review và bàn giao

Trước khi mở PR:

- Kiểm tra branch và baseline.
- Đọc diff so với `develop`.
- Chạy full test suite.
- Ghi rõ file nào là shared contract.
- Phân biệt local verification và AWS verification.
- Chuẩn bị rollback notes.

Owner tương ứng cần review các thay đổi Processor/DynamoDB, schema/Iceberg MERGE và shared data contract; Tech Lead review kiến trúc, infrastructure và phạm vi PR. Không suy diễn ownership chỉ từ nội dung Workshop.

---

# 10. Giới hạn và bước tiếp theo

- `cdk synth` chỉ render và kiểm tra CloudFormation; chưa deploy AWS.
- LocalStack, MinIO và Trino không thay thế hoàn toàn AWS thật.
- AWS staging vẫn cần kiểm tra IAM `AccessDenied` cho Analyst.
- CloudWatch log audit cần chạy sau khi Lambda deploy.
- Cần kiểm tra lifecycle thực tế trên S3 Console hoặc AWS CLI sau deploy.
- Athena production dùng view động; local fallback có thể là table snapshot.
- Raw object đã chuyển Glacier cần restore trước khi replay.
- Không đưa credential hoặc PII thật vào fixture, log, Git hay website.

> Các phần Testing, Cost Estimation và Cleanup tài nguyên được giữ ở phần chung của Workshop và không lặp lại trong tài liệu này.
