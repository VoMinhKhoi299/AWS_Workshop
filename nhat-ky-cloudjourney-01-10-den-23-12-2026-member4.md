# Nhật ký học tập AWS CloudJourney

## Phạm vi và cách sử dụng

- **Thời gian:** 01/10–23/12/2026 (giả định năm 2026; nếu dùng năm khác, giữ nguyên thứ tự Ngày 1–55 và dịch ngày tương ứng).
- **Tần suất:** 5 ngày/tuần; cuối tuần nghỉ, bù lab hoặc đọc lại ghi chú.
- **Định hướng:** AWS cơ bản, Backend Cloud, Solutions Architect và Data Engineer.
- **Nguồn chính:** [The First Cloud Journey](https://cloudjourney.awsfcaj.com/).
- Mỗi ngày gồm **Kiến thức**, **Thực hành** và **Rút ra**. Bài lab dài được chia để có thời gian triển khai, kiểm thử và cleanup.

> Sau mỗi lab phải thực hiện Cleanup/Resource Cleanup. Đặc biệt kiểm tra EC2, NAT Gateway, RDS, Load Balancer, Elastic IP, CloudWatch Logs, Glue, QuickSight và EKS. Không lưu Access Key/Secret Access Key trong file nhật ký hoặc Git.

---

# Tuần 1 — Account, chi phí, IAM và CLI

## Ngày 1 — AWS Account, root user và Console

**Lab:** [Create AWS Account](https://000001.awsfcaj.com/)

**Kiến thức**

- Phân biệt AWS account, root user, IAM user và AWS Management Console.
- Region, Free Tier/credit, giới hạn tài nguyên và trách nhiệm của chủ tài khoản.
- MFA/passkey cho root user và các thao tác chỉ root user mới thực hiện được.

**Thực hành**

- Tạo hoặc kiểm tra AWS account theo lab; bật MFA/passkey cho root user.
- Chọn Region học tập, làm quen Console, Billing và Resource Explorer.
- Ghi lại Region, ngày bắt đầu và dịch vụ dự kiến dùng; không ghi thông tin bí mật.

**Rút ra**

- Root user chỉ dùng cho quản trị tài khoản; công việc hằng ngày nên dùng IAM identity.
- Bảo mật account và kiểm soát chi phí phải làm trước khi triển khai workload.

## Ngày 2 — AWS Budgets và kiểm soát chi phí

**Lab:** [Cost Management with AWS Budgets](https://000007.awsfcaj.com/)

**Kiến thức**

- Cost Budget, Usage Budget, Reserved Instance Budget và Savings Plans Budget.
- Cảnh báo theo chi phí thực tế hoặc dự báo; quy trình đặt mục tiêu, theo dõi và điều chỉnh.

**Thực hành**

- Tạo cost budget theo ngân sách học tập cá nhân.
- Cấu hình cảnh báo email khoảng 80% và 100%; tạo usage budget cho EC2 hoặc dịch vụ sẽ học.
- Kiểm tra thông báo và ghi lại cách xóa budget/test resource.

**Rút ra**

- Budgets chủ yếu cảnh báo, không tự động chặn mọi chi phí.
- Cost management là một yêu cầu thiết kế, không phải bước làm sau cùng.

## Ngày 3 — IAM Users, Groups và Policies

**Lab:** [Access Management with AWS IAM](https://000002.awsfcaj.com/)

**Kiến thức**

- Authentication khác Authorization.
- IAM Users, Groups, Roles và Policies dạng JSON: `Effect`, `Action`, `Resource`, `Condition`.
- Nguyên tắc đặc quyền tối thiểu (least privilege).

**Thực hành**

- Tạo IAM Group theo vai trò học tập; tạo IAM User và đưa vào Group.
- Gán policy giới hạn, thử thao tác được phép và bị từ chối.
- Xóa user/policy test hoặc ghi rõ lý do giữ lại.

**Rút ra**

- Group quản lý quyền tập trung tốt hơn gán policy thủ công cho từng user.
- Policy “chạy được” chưa chắc “an toàn”; phải kiểm tra cả Action và Resource.

## Ngày 4 — IAM Roles và Switch Role

**Lab:** [IAM Roles and Switch Roles](https://000002.awsfcaj.com/3-aws-role/)

**Kiến thức**

- User permissions khác Role permissions.
- Trust policy quyết định ai được assume role; permission policy quyết định role được làm gì.
- Temporary credentials an toàn hơn access key tĩnh trong nhiều trường hợp.

**Thực hành**

- Tạo IAM Role với trust relationship phù hợp và permission policy tối thiểu.
- Thực hiện Switch Role từ user được cho phép.
- Kiểm tra quyền trước/sau khi assume role rồi cleanup.

**Rút ra**

- Role là cơ chế nền tảng để EC2, Lambda và dịch vụ AWS gọi dịch vụ khác.
- Khi thiết kế kiến trúc nên ưu tiên Role và temporary credentials.

## Ngày 5 — AWS CLI, profiles và credentials

**Lab:** [Getting Started with AWS CLI](https://000011.awsfcaj.com/)

**Kiến thức**

- AWS CLI gọi trực tiếp AWS API; phù hợp với automation và thao tác lặp lại.
- `aws configure`: Access Key ID, Secret Access Key, Region và output format.
- Named profiles, `--profile`, `AWS_PROFILE`, file `config` và `credentials`.

**Thực hành**

- Cài AWS CLI hoặc dùng AWS CloudShell.
- Cấu hình profile và chạy `aws sts get-caller-identity`.
- Thử lệnh đọc S3/IAM/EC2 bằng `--profile`; không commit credentials.

**Rút ra**

- Console dễ quan sát; CLI dễ lặp lại và tự động hóa.
- Profile giúp tránh chạy nhầm account hoặc Region.

---

# Tuần 2 — VPC, EC2, IAM Role và S3

## Ngày 6 — VPC và network segmentation

**Lab:** [Amazon VPC and AWS Site-to-Site VPN Workshop](https://000003.awsfcaj.com/)

**Kiến thức**

- VPC, Region, AZ, CIDR, public/private subnet và route table.
- Internet Gateway, NAT Gateway, Security Group và Network ACL.
- Security Group stateful; NACL stateless; network segmentation phục vụ bảo mật.

**Thực hành**

- Đọc architecture diagram và vẽ đường đi của request.
- Xác định subnet public/private, route table và firewall rule.
- Lập bảng CIDR/AZ trước khi triển khai; ghi chú thành phần có thể phát sinh chi phí.

**Rút ra**

- VPC không phải mạng phẳng; subnet và route quyết định khả năng truy cập và cô lập.
- Nên thiết kế network flow trước khi tạo workload.

## Ngày 7 — Triển khai VPC và Site-to-Site VPN

**Lab:** [Amazon VPC and AWS Site-to-Site VPN Workshop](https://000003.awsfcaj.com/)

**Kiến thức**

- Tạo VPC, subnet, route, firewall và kết nối hybrid.
- Site-to-Site VPN mã hóa traffic giữa on-premises và AWS.
- Multi-AZ, VPC Flow Logs và Session Manager trong triển khai production-ready.

**Thực hành**

- Triển khai VPC theo lab hoặc template.
- Tạo subnet, route table, Internet/NAT Gateway và Security Group.
- Đọc cấu hình Customer Gateway, Virtual Private Gateway/Transit Gateway và tunnel.
- Kiểm tra route/connectivity rồi xóa VPN/NAT nếu chỉ học thử.

**Rút ra**

- Hybrid connectivity cần đúng IP, route, firewall và encryption cùng lúc.
- Multi-AZ tăng HA nhưng phải cân đối chi phí.

## Ngày 8 — EC2 và ứng dụng mẫu

**Lab:** [Introduction to Amazon EC2](https://000004.awsfcaj.com/)

**Kiến thức**

- Instance, AMI, instance type, EBS, key pair và Security Group.
- Vòng đời pending/running/stopped/terminated.
- Triển khai AWS User Management trên Amazon Linux hoặc Windows Server.

**Thực hành**

- Khởi tạo EC2 trong subnet phù hợp; kết nối Linux/Windows theo lab.
- Cài và chạy ứng dụng CRUD AWS User Management.
- Kiểm tra cổng truy cập và terminate/stop instance sau lab.

**Rút ra**

- EC2 cho quyền kiểm soát cao nhưng phải tự lo OS, patching, scaling và bảo mật.
- Chỉ mở đúng cổng cần thiết; tránh SSH/RDP từ `0.0.0.0/0` trong môi trường thật.

## Ngày 9 — IAM Role cho EC2 và Session Manager

**Lab:** [IAM Roles for EC2](https://000048.awsfcaj.com/) và [Session Manager](https://000058.awsfcaj.com/)

**Kiến thức**

- Instance profile là cơ chế gắn IAM Role vào EC2.
- Ứng dụng dùng Role để gọi S3/DynamoDB thay vì lưu access key trên máy.
- Session Manager truy cập EC2 mà không cần mở SSH/RDP inbound.

**Thực hành**

- Tạo Role với quyền tối thiểu và gắn vào EC2.
- Kiểm tra quyền gọi một AWS service từ instance.
- Kết nối bằng Session Manager; xem session log/command history.
- Thu hồi quyền hoặc xóa instance test.

**Rút ra**

- Instance Role và Session Manager giảm secrets và bề mặt tấn công.
- Quản trị máy chủ không nhất thiết phụ thuộc vào public IP.

## Ngày 10 — Amazon S3 và static website

**Lab:** [Start With Amazon S3](https://000057.awsfcaj.com/)

**Kiến thức**

- S3 bucket, object, key, metadata và storage class.
- Use case: website, backup, ứng dụng và data lake.
- Bucket policy, Block Public Access, ACL, versioning và encryption.
- S3 static hosting là bài học nền tảng; website thực tế nên cân nhắc Amplify/CloudFront và HTTPS.

**Thực hành**

- Tạo bucket duy nhất trong Region học; upload HTML/CSS/JS.
- Cấu hình static website theo lab, kiểm tra policy và quyền truy cập.
- Bật encryption/versioning nếu phù hợp rồi xóa bucket/object.

**Rút ra**

- S3 tách storage khỏi compute và là nền tảng của Data Lake.
- Public access phải là quyết định có chủ đích, không phải cách sửa lỗi nhanh.

---

# Tuần 3 — RDS, DynamoDB, Auto Scaling và CloudWatch

## Ngày 11 — Amazon RDS

**Lab:** [Get Started with Amazon RDS](https://000005.awsfcaj.com/)

**Kiến thức**

- RDS là managed relational database cho dữ liệu có schema và OLTP.
- Aurora, MySQL, MariaDB, Oracle, SQL Server, PostgreSQL; DB subnet group, endpoint, port.
- Automated backup, snapshot, Multi-AZ, read replica, encryption và SSL/TLS.

**Thực hành**

- Tạo subnet group và RDS instance theo lab.
- Chọn engine, storage và backup phù hợp; kết nối từ client/EC2 đến endpoint.
- Kiểm tra snapshot/backup rồi xóa instance test.

**Rút ra**

- Managed service giảm vận hành nhưng không loại bỏ trách nhiệm chọn cấu hình và bảo mật.
- Database nên ở private subnet; chỉ application tier được phép kết nối DB port.

## Ngày 12 — DynamoDB và NoSQL modeling

**Lab:** [DynamoDB Essentials](https://000060.awsfcaj.com/) và [DynamoDB Immersion Day](https://000039.awsfcaj.com/)

**Kiến thức**

- DynamoDB là key-value/document database với độ trễ đơn mili-giây.
- Partition key, sort key, item, attribute và index.
- Tư duy access pattern khác với relational schema.

**Thực hành**

- Tạo table, chọn key và nhập item mẫu.
- Thực hiện PutItem, GetItem, Query và Scan bằng Console/CLI.
- Thiết kế dữ liệu cho book/user/order; kiểm tra capacity mode, TTL/index nếu lab có.
- Xóa table sau khi hoàn tất.

**Rút ra**

- DynamoDB yêu cầu thiết kế access pattern trước khi tạo table.
- Query theo key hiệu quả hơn Scan toàn bảng.

## Ngày 13 — Auto Scaling và Load Balancer

**Lab:** [EC2 Auto Scaling Group](https://000006.awsfcaj.com/)

**Kiến thức**

- Launch Template, AMI, Target Group, ALB và Auto Scaling Group.
- Minimum, desired, maximum capacity, health check và scaling policy.

**Thực hành**

- Dùng ứng dụng EC2 ngày 8 làm nguồn.
- Tạo Launch Template, Target Group và ALB; tạo ASG trên nhiều AZ.
- Kiểm tra target health, thay đổi desired capacity hoặc tạo tải thử.
- Cleanup ALB/ASG/EC2.

**Rút ra**

- ASG thay thế instance lỗi và scale theo tải dựa trên template chuẩn.
- Stateless workload phù hợp hơn với mô hình ASG.

## Ngày 14 — CloudWatch metrics, logs và alarms

**Lab:** [Amazon CloudWatch Workshop](https://000008.awsfcaj.com/)

**Kiến thức**

- Metrics, Logs, Logs Insights, alarms, dashboard và metric filters.
- CloudWatch Agent thu thập metrics/logs chi tiết từ EC2.
- SNS gửi thông báo khi alarm chuyển trạng thái.

**Thực hành**

- Cài CloudWatch Agent; đọc metrics, log group và log stream.
- Dùng Logs Insights để query log.
- Tạo metric filter cho error, alarm và SNS notification.

**Rút ra**

- Monitoring phải trả lời hệ thống có khỏe không, lỗi gì và ai cần được báo.
- Log có giá trị khi có retention, query, filter và alarm.

## Ngày 15 — Dashboard và tổng kết nền tảng

**Lab:** [CloudWatch Workshop](https://000008.awsfcaj.com/) và [Highly Available Web Application](https://000101.awsfcaj.com/)

**Kiến thức**

- Dashboard nên gắn với KPI và câu hỏi vận hành.
- Availability, scalability, durability và performance là các khái niệm khác nhau.
- EC2, ALB, ASG, RDS/S3 và CloudWatch phối hợp thành web architecture.

**Thực hành**

- Tạo dashboard CPU, request count, latency, error rate và target health.
- Tạo tải/lỗi có kiểm soát để quan sát metric và alarm.
- Vẽ kiến trúc web HA, kiểm kê và cleanup tài nguyên còn tồn tại.

**Rút ra**

- Kiến trúc tốt phải có request flow, data flow, observability và recovery plan.
- Đây là mốc kiểm tra AWS Foundation trước khi đi sâu Backend/Solutions Architect.

---

# Tuần 4 — Solutions Architect: DNS, CDN, network và DR

## Ngày 16 — Route 53 và DNS hybrid

**Lab:** [Hybrid DNS Management with Route 53](https://000010.awsfcaj.com/)

**Kiến thức**

- DNS, hosted zone, record, resolver và TTL.
- Public/private hosted zone và hybrid DNS giữa local/on-premises với VPC.
- Health check và DNS-based failover.

**Thực hành**

- Tạo record theo lab và kiểm tra phân giải.
- Đọc sơ đồ private DNS/hybrid DNS; kiểm tra route và endpoint liên quan.
- Xóa hosted zone/record thử nghiệm.

**Rút ra**

- DNS là một thành phần kiến trúc giúp tách ứng dụng khỏi địa chỉ IP.
- Record, TTL và health check ảnh hưởng trực tiếp đến failover.

## Ngày 17 — CloudFront và edge delivery

**Lab:** [CloudFront](https://000094.awsfcaj.com/) và [CloudFront + Lambda@Edge](https://000130.awsfcaj.com/)

**Kiến thức**

- Distribution, origin, behavior, cache policy và viewer protocol policy.
- CDN giảm latency; HTTPS, invalidation và origin protection.
- Lambda@Edge cho logic tại edge nhưng có giới hạn triển khai.

**Thực hành**

- Tạo distribution trỏ tới S3/origin.
- Cấu hình HTTP-to-HTTPS, cache behavior và invalidation.
- Đọc/thực hành Lambda@Edge nếu account đáp ứng điều kiện; cleanup distribution.

**Rút ra**

- Cache policy sai có thể trả dữ liệu cũ hoặc lộ dữ liệu.
- CloudFront vừa là performance layer vừa có thể hỗ trợ bảo mật.

## Ngày 18 — VPC Peering

**Lab:** [VPC Peering](https://000019.awsfcaj.com/)

**Kiến thức**

- Peering kết nối hai VPC qua private IP; CIDR không được overlap.
- Route table phải cập nhật ở cả hai phía.
- Security Group, NACL và cross-peer DNS vẫn quyết định traffic.

**Thực hành**

- Tạo/dùng hai VPC theo lab.
- Cập nhật NACL, tạo và accept peering connection.
- Thêm route hai phía, bật cross-peer DNS khi cần và kiểm tra connectivity.
- Xóa peering sau khi test.

**Rút ra**

- Tạo peering chưa đủ; route và firewall mới quyết định traffic.
- CIDR planning từ đầu giúp tránh tái cấu trúc network.

## Ngày 19 — Transit Gateway

**Lab:** [AWS Transit Gateway](https://000020.awsfcaj.com/)

**Kiến thức**

- Transit Gateway, attachment, route table, association và propagation.
- So sánh full mesh Peering với hub-and-spoke Transit Gateway.
- Centralized network control và route segmentation.

**Thực hành**

- Dựng topology theo infrastructure setup của lab.
- Tạo attachments và route giữa các VPC.
- Phân tích đường đi packet, route propagation; cleanup sau lab.

**Rút ra**

- Chọn network service dựa trên số lượng VPC, tính mở rộng, governance và chi phí.
- Centralization chỉ hiệu quả khi route ownership rõ ràng.

## Ngày 20 — Backup, restore và DR

**Lab:** [AWS Backup](https://000013.awsfcaj.com/) và [Elastic Disaster Recovery](https://000100.awsfcaj.com/)

**Kiến thức**

- Backup plan, rule, retention, recovery point và restore test.
- AWS Backup bảo vệ EBS, RDS, DynamoDB và EFS tập trung.
- Backup/restore khác continuous disaster recovery; RPO/RTO và SNS notification.

**Thực hành**

- Tạo Backup Plan, gán resource bằng tag/assignment.
- Tạo backup, kiểm tra recovery point và restore tài nguyên test.
- Đọc quy trình Elastic Disaster Recovery; lập RPO/RTO cho web app.
- Cleanup.

**Rút ra**

- Backup chỉ có ý nghĩa nếu restore được và được kiểm thử.
- DR bắt đầu từ yêu cầu RPO/RTO, không bắt đầu từ tên dịch vụ.

---

# Tuần 5 — Vận hành, IaC và bảo mật

## Ngày 21 — Tags, Resource Groups và governance

**Lab:** [Tags and Resource Groups](https://000027.awsfcaj.com/)

**Kiến thức**

- Tag cho owner, environment, application, cost center và data classification.
- Resource Groups, cost allocation và automation theo tag.

**Thực hành**

- Gắn bộ tag chuẩn cho tài nguyên đang sử dụng.
- Tạo Resource Group cho môi trường học tập/application.
- Tìm tài nguyên thiếu tag và áp dụng quy ước tag cho các lab sau.

**Rút ra**

- Tagging là nền tảng cho cost tracking, automation và incident response.
- Workload khó vận hành nếu không có owner và environment rõ ràng.

## Ngày 22 — Systems Manager: Run Command, patching và inventory

**Lab:** [AWS Systems Manager](https://000031.awsfcaj.com/)

**Kiến thức**

- Managed node, Run Command, Patch Manager, Inventory và Resource Groups.
- Systems Manager tập trung hóa operational data và thao tác trên nhiều server.
- SSM Agent, IAM instance profile và network connectivity.

**Thực hành**

- Đăng ký EC2 làm managed node.
- Dùng Run Command chạy lệnh trên một/nhiều máy.
- Xem inventory và patch compliance; ghi lại output/lỗi rồi cleanup.

**Rút ra**

- Quản trị tập trung giảm thao tác thủ công và tăng auditability.
- Automation đáng tin cậy cần scope tài nguyên, permission và logging rõ ràng.

## Ngày 23 — Session Manager

**Lab:** [Systems Manager Session Manager](https://000058.awsfcaj.com/)

**Kiến thức**

- Shell session qua Systems Manager thay cho public SSH/RDP.
- Session logs, audit trail và port forwarding.
- Private subnet có thể cần VPC endpoints/network path tới SSM services.

**Thực hành**

- Kết nối EC2 bằng Session Manager.
- Thực hiện lệnh kiểm tra OS/application và thử port forwarding nếu phù hợp.
- Xem session log; đảm bảo Security Group không mở cổng quản trị rộng.

**Rút ra**

- Security tốt thường là giảm bề mặt truy cập, không chỉ thêm firewall rule.
- Session Manager cho phép truy cập private instance mà vẫn audit được.

## Ngày 24 — Infrastructure as Code với CloudFormation

**Lab:** [AWS CloudFormation](https://000037.awsfcaj.com/)

**Kiến thức**

- Template, Resources, Parameters, Outputs, intrinsic functions và stack lifecycle.
- Drift, update, rollback và dependency.
- CloudShell là browser-based shell có AWS CLI và thừa hưởng IAM permissions hiện tại.

**Thực hành**

- Dùng CloudShell chuẩn bị template YAML đơn giản.
- Tạo stack gồm S3 bucket hoặc network resource; dùng Parameters/Outputs.
- Update stack, quan sát change set/rollback và xóa stack.

**Rút ra**

- IaC làm infrastructure có thể review, lặp lại và phục hồi.
- Tạo tài nguyên bằng code không có nghĩa là miễn phí; vẫn phải cleanup.

## Ngày 25 — KMS, S3 security và WAF

**Lab:** [KMS](https://000033.awsfcaj.com/), [S3 Security Best Practices](https://000069.awsfcaj.com/) và [AWS WAF](https://000026.awsfcaj.com/)

**Kiến thức**

- KMS key, key policy, encryption at rest và CloudTrail.
- S3 Block Public Access, bucket policy và resource policy.
- WAF web ACL/rule để bảo vệ application/API.

**Thực hành**

- Tạo KMS key hoặc dùng key theo lab; cấu hình S3 encryption.
- Kiểm tra ai được dùng key và ai được đọc object.
- Tạo WAF Web ACL với rule thử nghiệm, xem metric/log rồi cleanup.

**Rút ra**

- Bảo mật dữ liệu cần bảo vệ lúc lưu trữ, truyền và truy cập.
- KMS policy, IAM policy và resource policy phối hợp với nhau.

---

# Tuần 6 — Backend Cloud: Lambda, API Gateway, DynamoDB và Cognito

## Ngày 26 — AWS Lambda và serverless fundamentals

**Lab:** [Serverless Automation with AWS Lambda](https://000022.awsfcaj.com/)

**Kiến thức**

- Function, handler, runtime, event, execution role và timeout.
- Serverless chạy code theo sự kiện mà không quản lý server trực tiếp.
- Lambda tự động start/stop EC2 để tối ưu chi phí; cần chú ý cold start, idempotency và logs.

**Thực hành**

- Tạo Lambda function theo lab.
- Cấu hình execution role quyền tối thiểu để thao tác EC2.
- Test start/stop hoặc automation; xem CloudWatch Logs rồi cleanup.

**Rút ra**

- Lambda phù hợp cho automation, event processing và API backend không liên tục.
- Retry/idempotency và permission quan trọng không kém code.

## Ngày 27 — Lambda tương tác với S3 và DynamoDB

**Lab:** [Lambda + S3 + DynamoDB](https://000078.awsfcaj.com/)

**Kiến thức**

- Kiến trúc serverless gồm Lambda, S3, DynamoDB và API Gateway.
- S3 event trigger; Lambda đọc/ghi DynamoDB qua AWS SDK.
- Execution role, event payload, error handling và timeout.

**Thực hành**

- Tạo Lambda được kích hoạt bởi S3 event.
- Đọc object từ S3, ghi/truy vấn DynamoDB và xử lý event mẫu.
- Kiểm thử CRUD hoặc luồng tương ứng; xem log và cleanup bucket/table/function.

**Rút ra**

- Serverless giảm quản lý hạ tầng nhưng tăng yêu cầu về event contract và observability.
- S3 phù hợp object; DynamoDB phù hợp metadata/transactional records.

## Ngày 28 — API Gateway và frontend gọi API

**Lab:** [Frontend to API Gateway](https://000079.awsfcaj.com/)

**Kiến thức**

- Resource, method, integration, deployment stage và endpoint.
- Frontend → API Gateway → Lambda → DynamoDB.
- CORS, HTTP method, status code và API contract.

**Thực hành**

- Tạo API Gateway tích hợp Lambda.
- Test API bằng Postman; chạy frontend React được lab cung cấp.
- Kiểm tra CORS, response error và cleanup API/function/table.

**Rút ra**

- Frontend không nên chứa credentials hoặc truy cập trực tiếp database.
- API contract phải rõ input, output, error và authentication.

## Ngày 29 — Cognito authentication/authorization

**Lab:** [Authentication with Amazon Cognito](https://000081.awsfcaj.com/)

**Kiến thức**

- User Pool là user directory; Identity Pool cấp AWS credentials cho tài nguyên.
- User pool tokens, identity credentials và authentication flow.
- Authentication người dùng khác authorization đến API/resource.

**Thực hành**

- Tạo User Pool, sign-up, verify email, sign-in và reset password.
- Tích hợp token vào frontend/API hoặc authorizer theo bài.
- Kiểm tra truy cập được phép/bị từ chối rồi cleanup user pool nếu không giữ.

**Rút ra**

- Đăng nhập thành công không đồng nghĩa user được phép làm mọi thao tác.
- Token, role/group và API authorizer phải khớp vai trò người dùng.

## Ngày 30 — AWS SAM và serverless IaC

**Lab:** [Deploying applications with SAM](https://000080.awsfcaj.com/)

**Kiến thức**

- SAM shorthand syntax cho functions, APIs, databases và event source.
- SAM transform thành CloudFormation.
- Preparation, frontend deployment, Lambda, API Gateway, Postman test và cleanup.

**Thực hành**

- Cài/kiểm tra SAM CLI hoặc dùng môi trường lab.
- Viết template YAML cho Lambda/API/DynamoDB và deploy.
- Test API bằng Postman và frontend; đọc CloudFormation stack rồi cleanup.

**Rút ra**

- SAM là cầu nối giữa backend development và IaC.
- Template cần quản lý parameters, secrets, logs và rollback.

---

# Tuần 7 — Backend Cloud nâng cao: messaging, workflow, monitoring và CI/CD

## Ngày 31 — SQS, SNS và xử lý bất đồng bộ

**Lab:** [Processing orders with SQS and SNS](https://000083.awsfcaj.com/)

**Kiến thức**

- SQS queue, producer, consumer, visibility timeout và xử lý bất đồng bộ.
- SNS topic, publish/subscribe và decoupling.
- Luồng order: API → queue → SNS notification → admin → DynamoDB.

**Thực hành**

- Tạo SQS queue và SNS topic.
- Tạo API/Lambda đưa order vào queue và publish thông báo.
- Test GET/POST/DELETE theo lab; kiểm tra message tồn đọng/lỗi rồi cleanup.

**Rút ra**

- Queue hấp thụ traffic spike và tách producer/consumer.
- Hệ thống async cần retry, duplicate handling, visibility timeout và DLQ.

## Ngày 32 — Workflow orchestration với Step Functions

**Lab:** [Getting Started with AWS Step Functions](https://000047.awsfcaj.com/)

**Kiến thức**

- State machine, state, transition, input/output và execution.
- Retry, Catch, timeout và xử lý lỗi trong workflow.
- Orchestration khác choreography trong event-driven architecture.

**Thực hành**

- Tạo state machine và kết nối các Lambda/task.
- Chạy execution với input hợp lệ và input gây lỗi.
- Quan sát execution history, thử Retry/Catch và cleanup.

**Rút ra**

- Workflow rõ ràng giúp dễ quan sát, retry và thay đổi từng bước.
- Không nên dùng Step Functions cho logic đơn giản nếu chi phí/độ phức tạp không cần thiết.

## Ngày 33 — Monitoring serverless với CloudWatch và X-Ray

**Lab:** [Monitoring Serverless Applications](https://000085.awsfcaj.com/)

**Kiến thức**

- CloudWatch metrics, logs, alarms và custom metrics cho Lambda/API.
- X-Ray trace qua API Gateway, Lambda và downstream; trace map và root cause analysis.
- CloudTrail audit API activity khác với CloudWatch/X-Ray monitoring/tracing.

**Thực hành**

- Bật monitoring cho serverless app.
- Đọc Lambda logs/metrics; tạo alarm cho error, throttling hoặc duration.
- Bật X-Ray, tạo request test và xem trace map.
- Xác định bottleneck/lỗi rồi cleanup instrumentation nếu cần.

**Rút ra**

- Serverless không có server để SSH debug; logs, metrics và traces là kênh điều tra chính.
- Dashboard phải gắn với câu hỏi vận hành và ngưỡng hành động.

## Ngày 34 — GraphQL và AWS AppSync

**Lab:** [Introduction to AWS AppSync](https://000086.awsfcaj.com/)

**Kiến thức**

- GraphQL schema, query, mutation và resolver.
- AppSync cung cấp managed GraphQL API tương tác DynamoDB.
- REST endpoint cố định khác GraphQL client chọn dữ liệu cần lấy.

**Thực hành**

- Tạo AppSync API/schema và resolver đến DynamoDB.
- Thực hiện create/read/update/delete qua GraphQL console/client.
- Kiểm tra authorization và cleanup API/table.

**Rút ra**

- GraphQL phù hợp khi client có nhu cầu dữ liệu linh hoạt.
- Schema và authorization cần chặt chẽ để tránh query quá rộng/lộ dữ liệu.

## Ngày 35 — CI/CD cho serverless

**Lab:** [Serverless CI/CD with CodePipeline](https://000084.awsfcaj.com/) và [CI/CD Pipeline](https://000017.awsfcaj.com/)

**Kiến thức**

- Source, build, deploy stage và artifact.
- CodePipeline, SAM/CloudFormation và Lambda/API.
- Rollback, approval, logs và least privilege cho pipeline role.

**Thực hành**

- Chuẩn bị source và repository theo lab.
- Tạo pipeline source/build/deploy.
- Commit thay đổi nhỏ, quan sát pipeline và kiểm tra API sau deploy.
- Kiểm tra log, thử rollback/redeploy version trước và cleanup.

**Rút ra**

- CI/CD là cơ chế kiểm soát thay đổi, không chỉ là nút Deploy tự động.
- Pipeline cũng là workload cần bảo mật và logging.

---

# Tuần 8 — Container và kiến trúc triển khai ứng dụng

## Ngày 36 — Docker: image, container và registry

**Lab:** [Deploy Application on Docker](https://000015.awsfcaj.com/)

**Kiến thức**

- Image, container, Dockerfile, port mapping và environment variable.
- Build/run/push image và vai trò của ECR.
- Image immutable; dữ liệu persistent nên nằm ở storage/database phù hợp.

**Thực hành**

- Đóng gói ứng dụng thành Docker image.
- Chạy local/EC2, push image vào ECR và chạy từ registry.
- Kết nối application đến RDS theo lab; không bake credentials vào image.
- Cleanup image/EC2/RDS test.

**Rút ra**

- Container chuẩn hóa cách đóng gói và chạy ứng dụng.
- Image nên nhỏ, reproducible và không chứa secret.

## Ngày 37 — Amazon ECS

**Lab:** [Deploy applications on ECS](https://000016.awsfcaj.com/)

**Kiến thức**

- ECS cluster, task definition, task, service và container definition.
- ECS trên EC2 khác Fargate; ALB, target group và service health.
- Desired count, health check và deployment.

**Thực hành**

- Tạo ECS cluster và task definition trỏ image ECR.
- Tạo service, networking và ALB.
- Kiểm tra task, target health, log và truy cập; scale service rồi cleanup.

**Rút ra**

- ECS tách lifecycle container khỏi host.
- Task definition là đơn vị cấu hình quan trọng để tái tạo deployment.

## Ngày 38 — ECS/Fargate và container hóa monolith

**Lab:** [Monolith to Microservices with Docker and AWS Fargate](https://000067.awsfcaj.com/)

**Kiến thức**

- Fargate chạy container không cần quản lý EC2 worker node.
- Vấn đề khi chuyển monolith: service boundary, config, storage, networking và observability.
- Task role/execution role và container networking.

**Thực hành**

- Đọc kiến trúc lab và xác định phần monolith được container hóa.
- Deploy task/service Fargate; cấu hình environment variables và IAM task role.
- Kiểm tra health/log/scaling và dọn Fargate service.

**Rút ra**

- Container hóa không tự động biến monolith thành microservices.
- Tách service theo bounded context và nhu cầu scale/deploy độc lập.

## Ngày 39 — CI/CD cho ECS

**Lab:** [CI/CD with ECS Container](https://000017.awsfcaj.com/) và [CI/CD for ECS Applications](https://000152.awsfcaj.com/)

**Kiến thức**

- Source → build image → push ECR → deploy ECS.
- Image tag, artifact, task definition revision và service deployment.
- Rolling deployment, health check và continuous monitoring.

**Thực hành**

- Cấu hình pipeline/build process cho ứng dụng container.
- Tạo thay đổi code, build image mới và cập nhật task definition.
- Theo dõi ECS deployment, target health và logs; kiểm tra pipeline failure rồi cleanup.

**Rút ra**

- CI/CD container phải quản lý code version, image version và task definition version.
- Health check là điều kiện để deployment tự động an toàn.

## Ngày 40 — EKS, Kubernetes và lựa chọn platform

**Lab:** [Getting Started with EKS](https://000126.awsfcaj.com/) và [CI/CD for EKS](https://000062.awsfcaj.com/)

**Kiến thức**

- Kubernetes cluster, control plane, node, pod, deployment và service.
- EKS managed control plane, IAM/networking và CI/CD Kubernetes.
- So sánh ECS/Fargate và EKS theo kiểm soát, phức tạp và kỹ năng vận hành.

**Thực hành**

- Đọc/thực hành Getting Started nếu account đủ quota.
- Deploy workload mẫu, expose service, quan sát pod/deployment/service/log.
- Đọc phần CI/CD EKS; nếu thiếu quota, hoàn thành bằng manifest và pipeline design.

**Rút ra**

- EKS mạnh nhưng có learning curve và chi phí vận hành cao hơn ECS.
- Chọn platform dựa trên workload và năng lực đội ngũ.

---

# Tuần 9 — Data Engineer: Data Lake, Glue và Athena

## Ngày 41 — Kiến trúc Data Lake trên S3
### Liên hệ công việc Member 4 — Data Governance

**Thực hành bổ sung**

- Phân loại dữ liệu GHN theo các lớp Raw, Bronze, Silver và Gold.
- Xác định Raw/Bronze/Silver có thể chứa PII; Gold và lớp BI phải loại bỏ hoặc che mờ PII.
- Đối chiếu retention, encryption và quyền truy cập với ADR 006 của project.

**Rút ra**

- Data Lake cần governance ngay từ lúc thiết kế prefix, schema và vòng đời dữ liệu; không chờ đến lúc làm dashboard mới xử lý PII.


**Lab:** [Data Lake on AWS](https://000035.awsfcaj.com/)

**Kiến thức**

- Data Lake lưu raw, semi-structured và processed data trên S3.
- Raw/landing, processed/curated và analytics/serving zones.
- Data Catalog, schema discovery, partitioning và data governance.

**Thực hành**

- Đọc architecture diagram của lab.
- Tạo bucket/prefix cho raw và processed data.
- Chuẩn bị sample streaming/music/device data.
- Ghi lại owner, format, partition và retention; bật encryption.

**Rút ra**

- Data Lake không chỉ là một bucket lớn; cần catalog, governance, format và lifecycle.
- Tách raw khỏi processed giúp tái xử lý và kiểm tra nguồn.

## Ngày 42 — Ingestion và Glue Data Catalog
### Liên hệ công việc Member 4 — Kiểm tra schema và lineage

**Thực hành bổ sung**

- Đối chiếu schema `orders` với data contract, đánh dấu `to_name`, `to_phone`, `to_address` là PII.
- Kiểm tra Gold KPI không chứa các cột PII.
- Ghi lại lineage từ payload GHN đến bảng Iceberg và masked view để xác định nơi cần kiểm soát truy cập.

**Rút ra**

- Catalog và data contract giúp biết trường nào nhạy cảm, nằm ở đâu và được phép xuất hiện ở lớp nào.


**Lab:** [Building a Data Lake with Your Own Data](https://000070.awsfcaj.com/) và [Data Lake on AWS](https://000035.awsfcaj.com/)

**Kiến thức**

- Data preparation, ingestion, crawler và catalog.
- Glue Data Catalog lưu metadata để Athena/Glue biết schema/location.
- Data quality: schema, null, duplicate, timestamp và naming.

**Thực hành**

- Upload sample data vào S3 raw prefix.
- Tạo Glue database/crawler; chạy crawler và kiểm tra table/schema.
- Sửa schema/partition nếu sai; ghi data lineage từ file đến table.

**Rút ra**

- Catalog biến object storage thành dữ liệu có thể khám phá và truy vấn.
- Crawler tiện lợi nhưng cần kiểm tra schema và chi phí.

## Ngày 43 — Glue ETL và data transformation
### Liên hệ công việc Member 4 — Data quality và PII boundary

**Thực hành bổ sung**

- Kiểm tra transformation không đưa PII vào bảng Gold.
- Xác định các trường PII cần giữ ở Silver để phục vụ nghiệp vụ nhưng phải được bảo vệ khi truy cập.
- Ghi nhận yêu cầu không log nguyên payload chứa tên, số điện thoại hoặc địa chỉ.

**Rút ra**

- Data quality không chỉ là kiểu dữ liệu và duplicate; còn gồm phân loại dữ liệu và kiểm soát việc PII đi qua pipeline.


**Lab:** [Building a Data Lake with Your Own Data](https://000070.awsfcaj.com/) và [Analytics on AWS](https://000072.awsfcaj.com/)

**Kiến thức**

- ETL/ELT, Glue Job, Spark, DataBrew và Glue Studio.
- Làm sạch, đổi kiểu dữ liệu, loại duplicate, chuẩn hóa field và ghi curated data.
- Batch processing và khái niệm streaming với Kinesis.

**Thực hành**

- Tạo Glue job/pipeline theo lab.
- Đọc raw, transform và ghi curated; xem log và kiểm tra output schema.
- Thử lỗi dữ liệu có kiểm soát, sửa job rồi chạy lại.

**Rút ra**

- Data pipeline cần kiểm tra chất lượng trước khi dùng cho báo cáo.
- ETL job cần logging, retry và output truy vết được.

## Ngày 44 — Athena và SQL trên S3
### Liên hệ công việc Member 4 — Athena masking

**Thực hành bổ sung**

- Kiểm tra `orders_masked` chỉ hiển thị tên/số điện thoại đã che mờ và không đưa `to_address` ra BI.
- Kiểm tra query BI dùng `orders_masked` hoặc `delivery_kpis`, không query bảng `orders` thô.
- Đối chiếu query result location và quyền đọc với IAM Role Matrix.

**Rút ra**

- Athena query được dữ liệu không có nghĩa mọi role đều được query mọi bảng; workgroup, IAM và view phải phối hợp.


**Lab:** [Data Lake on AWS](https://000035.awsfcaj.com/) và [Glue + Athena Cost Analysis](https://000040.awsfcaj.com/)

**Kiến thức**

- Athena truy vấn S3 bằng SQL không cần database server.
- Workgroup, query result location và quyền S3.
- Partition pruning, columnar format và giới hạn dữ liệu scan để tối ưu chi phí.

**Thực hành**

- Chạy SELECT, WHERE, GROUP BY và JOIN trên Glue Catalog table.
- Tạo bảng/partition, so sánh bytes scanned và lưu result vào S3.
- Phân tích query runtime/scan cost; xóa result/test resources không cần.

**Rút ra**

- Athena tính phí theo dữ liệu scan; query đúng vẫn có thể đắt nếu scan toàn dataset.
- Partition, Parquet và chỉ chọn cột cần thiết là tối ưu quan trọng.

## Ngày 45 — QuickSight dashboard
### Liên hệ công việc Member 4 — BI privacy review

**Thực hành bổ sung**

- Kiểm tra dashboard/KPI chỉ sử dụng Gold và `orders_masked`.
- Chạy privacy check để xác nhận không có số điện thoại 10 chữ số chưa che trong output BI.
- Ghi nhận giới hạn: kiểm tra local không thay thế kiểm tra quyền Analyst trên AWS thật.

**Rút ra**

- Dashboard an toàn phải được kiểm tra cả nguồn dữ liệu và output hiển thị.


**Lab:** [Getting Started with QuickSight](https://000073.awsfcaj.com/) và phần visualization của [Data Lake](https://000035.awsfcaj.com/)

**Kiến thức**

- Data source, dataset, analysis, visual và dashboard.
- Dataset chứa nguồn và data preparation; dashboard là view-only analysis đã publish.
- Filter, parameter, control, sort order và interactivity.

**Thực hành**

- Kết nối QuickSight đến Athena/S3 dataset.
- Tạo analysis, KPI visuals, filter/control và dashboard tương tác.
- Chia sẻ trong phạm vi an toàn; xóa analysis/dataset/account resource nếu không cần.

**Rút ra**

- Data pipeline tạo giá trị khi kết quả giúp người dùng nghiệp vụ hành động.
- Dashboard nên bắt đầu từ KPI/câu hỏi, không phải số lượng biểu đồ.

---

# Tuần 10 — Data platform nâng cao, cost/performance và DynamoDB design

## Ngày 46 — Hệ sinh thái AWS Analytics
### Liên hệ công việc Member 4 — Đối chiếu kiến trúc project

**Thực hành bổ sung**

- Đối chiếu luồng S3 → Iceberg/Athena → QuickSight với các lớp bảo vệ PII.
- Xác định trách nhiệm Member 4: encryption/lifecycle, masked view, IAM boundary và redaction.
- Ghi rõ phần kiểm tra nào thuộc local harness và phần nào cần AWS account.

**Rút ra**

- Data platform chỉ hoàn chỉnh khi có cả data flow, access control, retention và evidence kiểm thử.


**Lab:** [Analytics on AWS Workshop](https://000072.awsfcaj.com/)

**Kiến thức**

- Vai trò của S3, Glue, Athena, Kinesis, EMR, QuickSight, Lambda và Redshift.
- Batch, streaming, ETL, data warehouse và BI.
- Luồng ingestion → storage → transformation → analysis → visualization.

**Thực hành**

- Đọc architecture diagram; lập bảng use case, input, service, output và scale.
- Chọn luồng batch S3 → Glue → Athena → QuickSight.
- Phác thảo luồng real-time Kinesis và so sánh với batch.

**Rút ra**

- Data Engineer cần hiểu vị trí của service trong toàn data platform.
- Chọn công nghệ dựa trên latency, volume, schema, cost và năng lực vận hành.

## Ngày 47 — Glue Studio, DataBrew, EMR và Redshift
### Liên hệ công việc Member 4 — So sánh lựa chọn analytics

**Thực hành bổ sung**

- Đối chiếu trade-off chi phí và vận hành của Glue/Spark với Athena/Iceberg trong proposal.
- Kiểm tra lựa chọn analytics không làm mất các yêu cầu masking, retention và audit.
- Ghi chú rằng project hiện tại dùng Athena/Iceberg theo ADR, không tự mở rộng sang công nghệ ngoài phạm vi đã chốt.

**Rút ra**

- Chọn engine phân tích phải xét đồng thời chi phí, khả năng kiểm soát dữ liệu và yêu cầu compliance.


**Lab:** [Analytics on AWS Workshop](https://000072.awsfcaj.com/)

**Kiến thức**

- Glue Studio/interactive session, DataBrew, EMR Spark và Redshift warehouse.
- Khác biệt giữa serverless Glue/Athena và xử lý Spark/warehouse.

**Thực hành**

- Thực hành/đọc module Glue Studio và interactive session.
- Tạo transformation trực quan bằng DataBrew nếu môi trường hỗ trợ.
- So sánh Glue Job với Spark trên EMR; vẽ luồng Glue → Redshift.

**Rút ra**

- Không phải dataset nào cũng cần EMR/Redshift.
- Tách processing, storage và serving giúp thay đổi từng thành phần độc lập.

## Ngày 48 — Cost/performance với Glue và Athena
### Liên hệ công việc Member 4 — Cost và retention

**Thực hành bổ sung**

- Đối chiếu ngân sách KMS, S3 lifecycle, Athena scan và retention trong proposal.
- Kiểm tra Raw chuyển Glacier sau 30 ngày và hết hạn sau 365 ngày theo ADR 006.
- Chuẩn bị bằng chứng `cdk synth` để xác nhận lifecycle render đúng CloudFormation.

**Rút ra**

- Retention và security là một phần của cost/performance design, không phải tài liệu phụ.


**Lab:** [Cost and Performance Analysis with Glue and Athena](https://000040.awsfcaj.com/)

**Kiến thức**

- Data source, catalog, query và cách diễn giải cost/performance report.
- Bytes scanned, file format, partition và query pattern ảnh hưởng chi phí.

**Thực hành**

- Thiết lập foundation theo lab.
- Catalog dữ liệu, chạy query tổng hợp và tạo output phân tích.
- So sánh query trước/sau khi giới hạn partition/cột.
- Ghi phát hiện và đề xuất tối ưu dựa trên số đo.

**Rút ra**

- Tối ưu chi phí cần số liệu đo được, không chỉ cảm giác.
- Cách tổ chức dữ liệu thường ảnh hưởng đồng thời hiệu năng và chi phí.

## Ngày 49 — DynamoDB advanced data modeling
### Liên hệ công việc Member 4 — Bảo vệ serving data

**Thực hành bổ sung**

- Đối chiếu access pattern point-lookup của `OrdersTable` với nhu cầu CSKH.
- Xác định PII cần được bảo vệ trong DynamoDB và Analyst không được đọc trực tiếp bảng này.
- Thiết kế `is_redacted`/`redacted_at` để serving layer biết record đã được xử lý quyền xóa.

**Rút ra**

- Data model và access pattern ảnh hưởng trực tiếp đến cách thực hiện redaction và least privilege.


**Lab:** [DynamoDB Immersion Day](https://000039.awsfcaj.com/)

**Kiến thức**

- Single-table design, access pattern, composite key, GSI/LSI.
- Query/Scan, hot partition, capacity và item size.
- DynamoDB Streams, event-driven architecture và global serverless application ở track nâng cao.

**Thực hành**

- Chọn use case bookstore/order hoặc user management.
- Liệt kê access patterns trước khi thiết kế table.
- Đề xuất partition key, sort key và index; kiểm tra bằng dữ liệu mẫu.
- Giải một design challenge và giải thích trade-off.

**Rút ra**

- DynamoDB design bắt đầu từ câu hỏi ứng dụng cần trả lời, không từ schema SQL.
- Phải dự đoán phân bố key và traffic để tránh hot partition.

## Ngày 50 — Hoàn thiện pipeline dữ liệu và cleanup
### Liên hệ công việc Member 4 — Kiểm tra pipeline và cleanup

**Thực hành bổ sung**

- Chạy lại pipeline local từ dữ liệu mẫu đến Silver/Gold và kiểm tra output masking.
- Kiểm tra không có PII thô trong BI SQL, Gold SQL, fixture hoặc log Processor.
- Ghi lại quy trình cleanup Docker/LocalStack/MinIO sau khi hoàn thành kiểm thử.

**Rút ra**

- Cleanup và kiểm tra lineage là một phần của vận hành data platform, không chỉ là việc sau lab.


**Lab:** [Data Lake with Your Data](https://000070.awsfcaj.com/) và [QuickSight](https://000073.awsfcaj.com/)

**Kiến thức**

- Data preparation → S3 → Glue catalog/ETL → Athena → QuickSight.
- Data quality, lineage, query cost, dashboard usability và lifecycle.

**Thực hành**

- Chạy lại pipeline từ input đến dashboard.
- Kiểm tra schema, số bản ghi, null/duplicate, KPI, thời gian chạy và bytes scanned.
- Cleanup theo lab và xuất bản sơ đồ pipeline/ghi chú kỹ thuật.

**Rút ra**

- Pipeline hoàn chỉnh phải có input, transform, query, visualization và kiểm chứng.
- Đây là mốc đánh giá năng lực Data Engineer cơ bản.

---

# Tuần 11 — Capstone tích hợp bốn định hướng

## Ngày 51 — Thiết kế capstone và tài liệu kiến trúc
### Liên hệ công việc Member 4 — Thiết kế security trong capstone

**Thực hành bổ sung**

- Bổ sung threat assumptions cho PII: ai được xem Raw, Silver, masked view và Gold.
- Ghi quyết định KMS CMK cho S3, AWS-managed KMS cho DynamoDB/SQS theo scope đã duyệt.
- Đưa retention, masking, redaction và IAM Role Matrix vào README/architecture evidence.

**Rút ra**

- Security cần xuất hiện trong architecture document cùng lúc với user flow và data flow.


**Labs tham chiếu:** [Highly Available Web Application](https://000101.awsfcaj.com/), [Serverless Bookstore](https://000078.awsfcaj.com/) và [Data Lake](https://000035.awsfcaj.com/)

**Kiến thức**

- Chuyển yêu cầu thành kiến trúc gồm frontend, API, compute, database, data lake và analytics.
- Well-Architected trade-offs: security, reliability, performance, cost và operations.
- Ranh giới giữa transactional backend và analytical data platform.

**Thực hành**

- Chọn capstone: bookstore/order management có dashboard doanh thu.
- Vẽ kiến trúc gồm S3/CloudFront, API Gateway, Lambda, Cognito, DynamoDB, SQS/SNS, S3 Data Lake, Glue, Athena và QuickSight.
- Viết README gồm mục tiêu, user flow, data flow, threat assumptions, cost guardrails và tag convention.

**Rút ra**

- Kiến trúc tốt phải giải thích được vì sao chọn dịch vụ và trade-off.
- Backend giao dịch và data analytics tách luồng nhưng liên kết qua event/data pipeline.

## Ngày 52 — Backend serverless có authentication
### Liên hệ công việc Member 4 — Authorization và data access

**Thực hành bổ sung**

- Phân biệt authentication của người dùng với authorization đến DynamoDB/S3/Athena.
- Xác định CSKH và BI có data access khác nhau; không để frontend tự quyết định quyền.
- Rà soát log/error response để không trả về PII hoặc nguyên payload.

**Rút ra**

- Có token đăng nhập chưa có nghĩa là được đọc mọi dữ liệu; quyền phải được kiểm tra ở resource layer.


**Labs tham chiếu:** [Lambda + S3 + DynamoDB](https://000078.awsfcaj.com/), [API Gateway](https://000079.awsfcaj.com/) và [Cognito](https://000081.awsfcaj.com/)

**Kiến thức**

- Cognito sign-in → token → API authorizer → Lambda → DynamoDB/S3.
- API resource/access pattern, execution role, validation và error response.

**Thực hành**

- Tạo backend CRUD tối thiểu cho entity capstone.
- Tích hợp Cognito và bảo vệ API.
- Kết nối Lambda với DynamoDB/S3; test happy path và unauthorized path.
- Ghi log và chuẩn bị cleanup script/checklist.

**Rút ra**

- Authentication, authorization và data access là ba lớp cần kiểm tra riêng.
- API chỉ expose nghiệp vụ cần thiết; frontend không quyết định quyền bằng logic giao diện.

## Ngày 53 — Asynchronous processing và data pipeline
### Liên hệ công việc Member 4 — Bảo vệ event/data pipeline

**Thực hành bổ sung**

- Kiểm tra Raw được ghi trước khi đẩy event để giữ khả năng replay có kiểm soát.
- Đối chiếu DLQ, replay và log với yêu cầu không làm mất hoặc làm lộ PII.
- Kiểm tra event mới không khôi phục PII sau khi record đã `REDACTED`.

**Rút ra**

- Retry/replay cần đi cùng idempotency và privacy fence; nếu không, lỗi pipeline có thể làm PII quay lại.


**Labs tham chiếu:** [SQS/SNS](https://000083.awsfcaj.com/), [Data Lake with Your Data](https://000070.awsfcaj.com/) và [CloudWatch/X-Ray](https://000085.awsfcaj.com/)

**Kiến thức**

- Order/event vào SQS để xử lý bất đồng bộ, SNS để thông báo.
- Dữ liệu giao dịch đưa vào S3 raw zone; Glue curated; Athena query.
- Monitoring API, queue, Lambda, pipeline và query.

**Thực hành**

- Thêm queue vào một luồng nghiệp vụ không cần phản hồi đồng bộ.
- Tạo publisher/consumer hoặc Lambda xử lý message.
- Xuất dữ liệu mẫu vào S3, catalog Glue và query Athena.
- Bật CloudWatch/X-Ray; kiểm tra duplicate/error và cleanup dữ liệu thử.

**Rút ra**

- Event-driven architecture giảm coupling và xử lý tải không đều.
- Data pipeline nên được thiết kế sớm nhưng không làm chậm transaction path.

## Ngày 54 — Security, observability, IaC và cost review
### Liên hệ công việc Member 4 — Hoàn thiện controls

**Thực hành bổ sung**

- Cập nhật `BaseStack` với KMS CMK, S3 Block Public Access, SSL bắt buộc, versioning và lifecycle.
- Viết IAM Role Matrix cho BI, CSKH, Lambda, Athena và Admin.
- Tạo `scripts/scan_pii.py`, `scripts/redact_order.py` và migration redaction.
- Rà log Processor và bỏ việc ghi nguyên order payload.

**Rút ra**

- IaC, IAM, logs, cost và data retention phải được review cùng nhau trước khi deploy.


**Labs tham chiếu:** [CloudFormation](https://000037.awsfcaj.com/), [KMS](https://000033.awsfcaj.com/), [WAF](https://000026.awsfcaj.com/), [AWS Backup](https://000013.awsfcaj.com/) và [Budgets](https://000007.awsfcaj.com/)

**Kiến thức**

- IaC bằng CloudFormation/SAM; least privilege cho Cognito/API/Lambda/DynamoDB/S3/Glue.
- Encryption, WAF, backup/restore, logs/alarms và cost controls.

**Thực hành**

- Chuyển phần chính capstone sang template IaC hoặc viết template backend.
- Kiểm tra S3 Block Public Access, KMS, IAM policy và WAF rule.
- Tạo dashboard/alarm cho error rate, latency, Lambda duration và queue depth.
- Thử backup/restore, kiểm tra tag/budget và xóa tài nguyên tạm.

**Rút ra**

- Production readiness là tổng hợp của bảo mật, quan sát, phục hồi, tự động hóa và chi phí.
- IaC/checklist chứng minh hệ thống có thể tái triển khai chứ không chỉ chạy một lần trên Console.

## Ngày 55 — Demo, đánh giá và báo cáo cuối kỳ
### Liên hệ công việc Member 4 — Demo và evidence

**Thực hành bổ sung**

- Chạy `cdk synth`, BI verification, PII scan, fixture validation và redaction trên LocalStack/Trino.
- Xác nhận DynamoDB và Iceberg cùng chuyển PII thành `REDACTED`.
- Kiểm tra chạy redaction lần hai cho kết quả `already-redacted`; full test đạt 92/92.
- Ghi rõ trong báo cáo phần đã kiểm thử local và phần còn cần kiểm tra trên AWS account thật.

**Rút ra**

- Demo compliance cần có output, test result và giới hạn môi trường; không chỉ có sơ đồ kiến trúc.


**Labs tham chiếu:** [FCJ Workforce Program](https://cloudjourney.awsfcaj.com/8-fcjworkforce/), [Highly Available Web Application](https://000101.awsfcaj.com/), [Serverless Bookstore](https://000078.awsfcaj.com/) và [Data Lake](https://000035.awsfcaj.com/)

**Kiến thức**

- Case study gồm vấn đề, kiến trúc, demo, quyết định, metric, hạn chế và bài học.
- Liên hệ project với serverless, database, CI/CD, security, monitoring, cost và analytics.
- Phân biệt phần đã triển khai với phần mới dừng ở thiết kế/đọc lab.

**Thực hành**

- Demo đăng nhập, gọi API, tạo dữ liệu, xử lý event và xem dashboard.
- Trình bày architecture/data-flow diagram, IAM/security model và backup plan.
- Ghi metrics: latency, error rate, số bản ghi, query scan/cost và pipeline runtime.
- Viết báo cáo, đính link lab/screenshots/logs cần thiết và cleanup toàn bộ tài nguyên không dùng.

**Rút ra**

- Hoàn thành lộ trình không chỉ là xong số lượng lab; cần giải thích và bảo vệ quyết định kỹ thuật.
- Portfolio tốt nên thể hiện hệ thống secure, observable, repeatable, scalable và cost-aware.

---

# Tuần 12 — Hoàn thiện capstone, review và bàn giao

## Ngày 56 — Rà soát branch và Pull Request

**Labs tham chiếu:** [CI/CD Pipeline](https://000017.awsfcaj.com/), [CloudFormation](https://000037.awsfcaj.com/)

**Kiến thức**

- Branch, commit, Pull Request, review và rollback trong quy trình CI/CD.
- CloudFormation/CDK template là nguồn mô tả để review thay đổi hạ tầng.

**Thực hành**

- Kiểm tra branch Member 4 được tạo từ `origin/develop` mới nhất.
- Đọc diff và phân loại file riêng của Security với các shared contract của Processor/Iceberg.
- Chuẩn bị PR vào `develop`, không merge trực tiếp.

**Rút ra**

- PR là bước kiểm soát thay đổi; thay đổi cross-module cần đúng reviewer.

## Ngày 57 — Kiểm thử tích hợp và bằng chứng

**Labs tham chiếu:** [Data Lake on AWS](https://000035.awsfcaj.com/), [CloudWatch Workshop](https://000008.awsfcaj.com/)

**Kiến thức**

- Verification evidence, log, metrics và kết quả query trong quy trình bàn giao.
- Phân biệt kiểm thử local với kiểm thử trên AWS thật.

**Thực hành**

- Lưu kết quả CDK synth và lifecycle template.
- Lưu output masking, redaction, PII scan và full test suite.
- Ghi rõ IAM `AccessDenied` và CloudWatch audit trên AWS thật chưa được thực hiện nếu chưa deploy.

**Rút ra**

- Báo cáo phải trung thực về môi trường kiểm thử và giới hạn của local emulator.

## Ngày 58 — Security review và rollback

**Labs tham chiếu:** [KMS](https://000033.awsfcaj.com/), [CloudFormation](https://000037.awsfcaj.com/), [AWS Budgets](https://000007.awsfcaj.com/)

**Kiến thức**

- KMS key policy, CloudFormation update/rollback và cost guardrail.
- Migration schema khác với rollback code; không xóa metadata compliance tùy tiện.

**Thực hành**

- Rà soát Raw lifecycle, KMS scope, IAM matrix, redaction schema và log hygiene.
- Xác nhận rollback không khôi phục PII đã được `REDACTED`.
- Kiểm tra PR description theo template What/Why/How/Impact/Verification/Rollback.

**Rút ra**

- Rollback ứng dụng không được làm mất trạng thái bảo vệ dữ liệu.

## Ngày 59 — Bàn giao data lineage và vận hành

**Labs tham chiếu:** [Data Lake on AWS](https://000035.awsfcaj.com/), [CloudWatch Workshop](https://000008.awsfcaj.com/)

**Kiến thức**

- Lineage, retention, logs, alarms và runbook trong vận hành data platform.
- Cách xác định bước nào cần restore/replay và bước nào cần phê duyệt compliance.

**Thực hành**

- Bàn giao IAM Role Matrix, ADR 006, runbook, migration và script kiểm thử.
- Ghi quy trình redaction dry-run/`--apply`, kiểm tra idempotency và kiểm tra masked output.
- Dừng Docker sau kiểm thử bằng `docker compose down`; chỉ dùng `down -v` khi chấp nhận xóa dữ liệu volume local.

**Rút ra**

- Bàn giao tốt phải bao gồm quyền, dữ liệu, vận hành, cleanup và bằng chứng.

## Ngày 60 — Tổng kết capstone và phần Member 4

**Labs tham chiếu:** [FCJ Workforce Program](https://cloudjourney.awsfcaj.com/8-fcjworkforce/), [Highly Available Web Application](https://000101.awsfcaj.com/), [Data Lake](https://000035.awsfcaj.com/)

**Kiến thức**

- Đánh giá project theo security, reliability, performance, cost và operations.
- Cách trình bày phần đã triển khai, phần đã kiểm thử và phần còn chờ staging AWS.

**Thực hành**

- Trình bày deliverables Member 4: KMS/S3 Lifecycle, masking, IAM Role Matrix, redaction, PII scan và log hygiene.
- Báo cáo kết quả: CDK synth pass, BI/privacy pass, redaction DynamoDB/Iceberg pass, 92/92 tests pass.
- Nêu rõ phần chưa xác minh trên AWS thật: IAM negative test, CloudWatch audit và production deployment.

**Rút ra**

- Member 4 biến yêu cầu “đúng người xem đúng mức, dữ liệu an toàn và có thể audit” thành code, policy contract, test và tài liệu bàn giao.


---

# Checklist đánh giá cuối lộ trình

## AWS cơ bản

- [ ] Account, root user, MFA và AWS Budgets.
- [ ] IAM user/group/role, policy JSON và least privilege.
- [ ] AWS CLI, profiles và CloudShell.
- [ ] VPC, subnet, route table, SG, NACL, Internet/NAT Gateway.
- [ ] EC2, S3, RDS, DynamoDB, Auto Scaling và CloudWatch.

## Backend Cloud

- [ ] Lambda xử lý event.
- [ ] API Gateway, Lambda, DynamoDB và S3.
- [ ] Cognito bảo vệ API.
- [ ] SQS/SNS xử lý bất đồng bộ.
- [ ] SAM/CloudFormation triển khai.
- [ ] CloudWatch/X-Ray monitoring.

## Solutions Architect

- [ ] Web application HA trên nhiều AZ.
- [ ] Route 53, CloudFront, VPC Peering và Transit Gateway.
- [ ] Backup/restore, RPO/RTO.
- [ ] KMS, WAF, IAM conditions và Session Manager.
- [ ] Đánh đổi ECS/Fargate với EKS.
- [ ] Phân tích security, reliability, performance và cost.

## Data Engineer

- [ ] S3 Data Lake với raw/curated data.
- [ ] Glue Catalog/crawler và ETL.
- [ ] Athena trên S3.
- [ ] Partition, format và bytes scanned.
- [ ] QuickSight dataset/analysis/dashboard.
- [ ] DynamoDB theo access pattern.

---

# Các link CloudJourney chính

- [Trang chính](https://cloudjourney.awsfcaj.com/)
- [Explore AWS Services](https://cloudjourney.awsfcaj.com/1-explore/)
- [Migrate to AWS](https://cloudjourney.awsfcaj.com/2-migrate/)
- [Optimizing the System](https://cloudjourney.awsfcaj.com/3-optimize/)
- [Modernize the Application](https://cloudjourney.awsfcaj.com/4-modernize/)
- [Container Services](https://cloudjourney.awsfcaj.com/5-container/)
- [Data & Analytics](https://cloudjourney.awsfcaj.com/6-dataandanalytic/)
- [AI/ML Services](https://cloudjourney.awsfcaj.com/7-aimlservice/)
- [FCJ Workforce Program](https://cloudjourney.awsfcaj.com/8-fcjworkforce/)

> AWS AI/ML/SageMaker không thành một tuần riêng vì trọng tâm yêu cầu là AWS cơ bản, Backend Cloud, Solutions Architect và Data Engineer. Có thể học tiếp sau Ngày 55 khi Data Foundation đã vững.
