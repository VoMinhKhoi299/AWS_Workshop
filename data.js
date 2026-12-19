export const worklog = {
  "meta": {
    "title": "AWS CloudJourney WorkLog",
    "period": "01/10–23/12/2026",
    "periodNote": "giả định năm 2026; giữ nguyên thứ tự Ngày 1–60 nếu đổi năm",
    "source": {
      "title": "The First Cloud Journey",
      "url": "https://cloudjourney.awsfcaj.com/"
    },
    "intro": "Một cuốn sổ kỹ thuật số ghi lại hành trình học AWS và phần triển khai Security & Data Governance của Member 4. Nội dung giữ nguyên từ báo cáo gốc; mọi ngày mặc định ở trạng thái Planned, không suy diễn tiến độ.",
    "note": "Sau mỗi lab cần cleanup tài nguyên; không lưu credentials trong nhật ký hoặc Git."
  },
  "tracks": [
    {
      "name": "AWS Foundation",
      "range": "Days 1–15",
      "summary": "Account, networking, compute, storage, databases and observability."
    },
    {
      "name": "Solutions Architect",
      "range": "Days 16–25",
      "summary": "DNS, edge delivery, hybrid connectivity, resilience, operations and security."
    },
    {
      "name": "Backend Cloud",
      "range": "Days 26–40",
      "summary": "Serverless APIs, messaging, workflows, CI/CD and container platforms."
    },
    {
      "name": "Data Engineer",
      "range": "Days 41–50",
      "summary": "Data lakes, catalogues, ETL, query optimisation and BI."
    },
    {
      "name": "Capstone",
      "range": "Days 51–55",
      "summary": "Integrated architecture, backend, event processing, security and final evidence."
    },
    {
      "name": "Member 4 — Security & Data Governance",
      "range": "Days 56–60",
      "summary": "Review, testing, privacy controls, data lineage and handover evidence."
    }
  ],
  "weeks": [
    {
      "id": 1,
      "title": "Account, chi phí, IAM và CLI",
      "description": "AWS Account, root user và Console through AWS CLI, profiles và credentials",
      "days": [
        1,
        2,
        3,
        4,
        5
      ],
      "services": [],
      "track": "AWS Foundation"
    },
    {
      "id": 2,
      "title": "VPC, EC2, IAM Role và S3",
      "description": "VPC và network segmentation through Amazon S3 và static website",
      "days": [
        6,
        7,
        8,
        9,
        10
      ],
      "services": [],
      "track": "AWS Foundation"
    },
    {
      "id": 3,
      "title": "RDS, DynamoDB, Auto Scaling và CloudWatch",
      "description": "Amazon RDS through Dashboard và tổng kết nền tảng",
      "days": [
        11,
        12,
        13,
        14,
        15
      ],
      "services": [],
      "track": "AWS Foundation"
    },
    {
      "id": 4,
      "title": "Solutions Architect: DNS, CDN, network và DR",
      "description": "Route 53 và DNS hybrid through Backup, restore và DR",
      "days": [
        16,
        17,
        18,
        19,
        20
      ],
      "services": [],
      "track": "Solutions Architect"
    },
    {
      "id": 5,
      "title": "Vận hành, IaC và bảo mật",
      "description": "Tags, Resource Groups và governance through KMS, S3 security và WAF",
      "days": [
        21,
        22,
        23,
        24,
        25
      ],
      "services": [],
      "track": "Solutions Architect"
    },
    {
      "id": 6,
      "title": "Backend Cloud: Lambda, API Gateway, DynamoDB và Cognito",
      "description": "AWS Lambda và serverless fundamentals through AWS SAM và serverless IaC",
      "days": [
        26,
        27,
        28,
        29,
        30
      ],
      "services": [],
      "track": "Backend Cloud"
    },
    {
      "id": 7,
      "title": "Backend Cloud nâng cao: messaging, workflow, monitoring và CI/CD",
      "description": "SQS, SNS và xử lý bất đồng bộ through CI/CD cho serverless",
      "days": [
        31,
        32,
        33,
        34,
        35
      ],
      "services": [],
      "track": "Backend Cloud"
    },
    {
      "id": 8,
      "title": "Container và kiến trúc triển khai ứng dụng",
      "description": "Docker: image, container và registry through EKS, Kubernetes và lựa chọn platform",
      "days": [
        36,
        37,
        38,
        39,
        40
      ],
      "services": [],
      "track": "Backend Cloud"
    },
    {
      "id": 9,
      "title": "Data Engineer: Data Lake, Glue và Athena",
      "description": "Kiến trúc Data Lake trên S3 through QuickSight dashboard",
      "days": [
        41,
        42,
        43,
        44,
        45
      ],
      "services": [],
      "track": "Data Engineer"
    },
    {
      "id": 10,
      "title": "Data platform nâng cao, cost/performance và DynamoDB design",
      "description": "Hệ sinh thái AWS Analytics through Hoàn thiện pipeline dữ liệu và cleanup",
      "days": [
        46,
        47,
        48,
        49,
        50
      ],
      "services": [],
      "track": "Data Engineer"
    },
    {
      "id": 11,
      "title": "Capstone tích hợp bốn định hướng",
      "description": "Thiết kế capstone và tài liệu kiến trúc through Demo, đánh giá và báo cáo cuối kỳ",
      "days": [
        51,
        52,
        53,
        54,
        55
      ],
      "services": [],
      "track": "Capstone"
    },
    {
      "id": 12,
      "title": "Hoàn thiện capstone, review và bàn giao",
      "description": "Rà soát branch và Pull Request through Tổng kết capstone và phần Member 4",
      "days": [
        56,
        57,
        58,
        59,
        60
      ],
      "services": [],
      "track": "Member 4 — Security & Data Governance"
    }
  ],
  "days": [
    {
      "id": 1,
      "week": 1,
      "title": "AWS Account, root user và Console",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "AWS Account",
        "IAM",
        "Billing"
      ],
      "labs": [
        {
          "title": "Create AWS Account",
          "url": "https://000001.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Phân biệt AWS account, root user, IAM user và AWS Management Console.",
        "Region, Free Tier/credit, giới hạn tài nguyên và trách nhiệm của chủ tài khoản.",
        "MFA/passkey cho root user và các thao tác chỉ root user mới thực hiện được."
      ],
      "practice": [
        "Tạo hoặc kiểm tra AWS account theo lab; bật MFA/passkey cho root user.",
        "Chọn Region học tập, làm quen Console, Billing và Resource Explorer.",
        "Ghi lại Region, ngày bắt đầu và dịch vụ dự kiến dùng; không ghi thông tin bí mật."
      ],
      "takeaways": [
        "Root user chỉ dùng cho quản trị tài khoản; công việc hằng ngày nên dùng IAM identity.",
        "Bảo mật account và kiểm soát chi phí phải làm trước khi triển khai workload."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 2,
      "week": 1,
      "title": "AWS Budgets và kiểm soát chi phí",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "AWS Budgets",
        "EC2"
      ],
      "labs": [
        {
          "title": "Cost Management with AWS Budgets",
          "url": "https://000007.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Cost Budget, Usage Budget, Reserved Instance Budget và Savings Plans Budget.",
        "Cảnh báo theo chi phí thực tế hoặc dự báo; quy trình đặt mục tiêu, theo dõi và điều chỉnh."
      ],
      "practice": [
        "Tạo cost budget theo ngân sách học tập cá nhân.",
        "Cấu hình cảnh báo email khoảng 80% và 100%; tạo usage budget cho EC2 hoặc dịch vụ sẽ học.",
        "Kiểm tra thông báo và ghi lại cách xóa budget/test resource."
      ],
      "takeaways": [
        "Budgets chủ yếu cảnh báo, không tự động chặn mọi chi phí.",
        "Cost management là một yêu cầu thiết kế, không phải bước làm sau cùng."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 3,
      "week": 1,
      "title": "IAM Users, Groups và Policies",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "IAM"
      ],
      "labs": [
        {
          "title": "Access Management with AWS IAM",
          "url": "https://000002.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Authentication khác Authorization.",
        "IAM Users, Groups, Roles và Policies dạng JSON: Effect, Action, Resource, Condition.",
        "Nguyên tắc đặc quyền tối thiểu (least privilege)."
      ],
      "practice": [
        "Tạo IAM Group theo vai trò học tập; tạo IAM User và đưa vào Group.",
        "Gán policy giới hạn, thử thao tác được phép và bị từ chối.",
        "Xóa user/policy test hoặc ghi rõ lý do giữ lại."
      ],
      "takeaways": [
        "Group quản lý quyền tập trung tốt hơn gán policy thủ công cho từng user.",
        "Policy “chạy được” chưa chắc “an toàn”; phải kiểm tra cả Action và Resource."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 4,
      "week": 1,
      "title": "IAM Roles và Switch Role",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "IAM",
        "EC2",
        "Lambda"
      ],
      "labs": [
        {
          "title": "IAM Roles and Switch Roles",
          "url": "https://000002.awsfcaj.com/3-aws-role/"
        }
      ],
      "knowledge": [
        "User permissions khác Role permissions.",
        "Trust policy quyết định ai được assume role; permission policy quyết định role được làm gì.",
        "Temporary credentials an toàn hơn access key tĩnh trong nhiều trường hợp."
      ],
      "practice": [
        "Tạo IAM Role với trust relationship phù hợp và permission policy tối thiểu.",
        "Thực hiện Switch Role từ user được cho phép.",
        "Kiểm tra quyền trước/sau khi assume role rồi cleanup."
      ],
      "takeaways": [
        "Role là cơ chế nền tảng để EC2, Lambda và dịch vụ AWS gọi dịch vụ khác.",
        "Khi thiết kế kiến trúc nên ưu tiên Role và temporary credentials."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 5,
      "week": 1,
      "title": "AWS CLI, profiles và credentials",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "IAM",
        "AWS CLI",
        "CloudShell",
        "EC2",
        "S3",
        "ECR"
      ],
      "labs": [
        {
          "title": "Getting Started with AWS CLI",
          "url": "https://000011.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "AWS CLI gọi trực tiếp AWS API; phù hợp với automation và thao tác lặp lại.",
        "aws configure: Access Key ID, Secret Access Key, Region và output format.",
        "Named profiles, --profile, AWS_PROFILE, file config và credentials."
      ],
      "practice": [
        "Cài AWS CLI hoặc dùng AWS CloudShell.",
        "Cấu hình profile và chạy aws sts get-caller-identity.",
        "Thử lệnh đọc S3/IAM/EC2 bằng --profile; không commit credentials."
      ],
      "takeaways": [
        "Console dễ quan sát; CLI dễ lặp lại và tự động hóa.",
        "Profile giúp tránh chạy nhầm account hoặc Region."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 6,
      "week": 2,
      "title": "VPC và network segmentation",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "VPC",
        "VPN"
      ],
      "labs": [
        {
          "title": "Amazon VPC and AWS Site-to-Site VPN Workshop",
          "url": "https://000003.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "VPC, Region, AZ, CIDR, public/private subnet và route table.",
        "Internet Gateway, NAT Gateway, Security Group và Network ACL.",
        "Security Group stateful; NACL stateless; network segmentation phục vụ bảo mật."
      ],
      "practice": [
        "Đọc architecture diagram và vẽ đường đi của request.",
        "Xác định subnet public/private, route table và firewall rule.",
        "Lập bảng CIDR/AZ trước khi triển khai; ghi chú thành phần có thể phát sinh chi phí."
      ],
      "takeaways": [
        "VPC không phải mạng phẳng; subnet và route quyết định khả năng truy cập và cô lập.",
        "Nên thiết kế network flow trước khi tạo workload."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 7,
      "week": 2,
      "title": "Triển khai VPC và Site-to-Site VPN",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "VPC",
        "VPN",
        "Transit Gateway",
        "Session Manager"
      ],
      "labs": [
        {
          "title": "Amazon VPC and AWS Site-to-Site VPN Workshop",
          "url": "https://000003.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Tạo VPC, subnet, route, firewall và kết nối hybrid.",
        "Site-to-Site VPN mã hóa traffic giữa on-premises và AWS.",
        "Multi-AZ, VPC Flow Logs và Session Manager trong triển khai production-ready."
      ],
      "practice": [
        "Triển khai VPC theo lab hoặc template.",
        "Tạo subnet, route table, Internet/NAT Gateway và Security Group.",
        "Đọc cấu hình Customer Gateway, Virtual Private Gateway/Transit Gateway và tunnel.",
        "Kiểm tra route/connectivity rồi xóa VPN/NAT nếu chỉ học thử."
      ],
      "takeaways": [
        "Hybrid connectivity cần đúng IP, route, firewall và encryption cùng lúc.",
        "Multi-AZ tăng HA nhưng phải cân đối chi phí."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 8,
      "week": 2,
      "title": "EC2 và ứng dụng mẫu",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "EC2",
        "EBS"
      ],
      "labs": [
        {
          "title": "Introduction to Amazon EC2",
          "url": "https://000004.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Instance, AMI, instance type, EBS, key pair và Security Group.",
        "Vòng đời pending/running/stopped/terminated.",
        "Triển khai AWS User Management trên Amazon Linux hoặc Windows Server."
      ],
      "practice": [
        "Khởi tạo EC2 trong subnet phù hợp; kết nối Linux/Windows theo lab.",
        "Cài và chạy ứng dụng CRUD AWS User Management.",
        "Kiểm tra cổng truy cập và terminate/stop instance sau lab."
      ],
      "takeaways": [
        "EC2 cho quyền kiểm soát cao nhưng phải tự lo OS, patching, scaling và bảo mật.",
        "Chỉ mở đúng cổng cần thiết; tránh SSH/RDP từ 0.0.0.0/0 trong môi trường thật."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 9,
      "week": 2,
      "title": "IAM Role cho EC2 và Session Manager",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "IAM",
        "EC2",
        "S3",
        "DynamoDB",
        "Session Manager",
        "ECR"
      ],
      "labs": [
        {
          "title": "IAM Roles for EC2",
          "url": "https://000048.awsfcaj.com/"
        },
        {
          "title": "Session Manager",
          "url": "https://000058.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Instance profile là cơ chế gắn IAM Role vào EC2.",
        "Ứng dụng dùng Role để gọi S3/DynamoDB thay vì lưu access key trên máy.",
        "Session Manager truy cập EC2 mà không cần mở SSH/RDP inbound."
      ],
      "practice": [
        "Tạo Role với quyền tối thiểu và gắn vào EC2.",
        "Kiểm tra quyền gọi một AWS service từ instance.",
        "Kết nối bằng Session Manager; xem session log/command history.",
        "Thu hồi quyền hoặc xóa instance test."
      ],
      "takeaways": [
        "Instance Role và Session Manager giảm secrets và bề mặt tấn công.",
        "Quản trị máy chủ không nhất thiết phụ thuộc vào public IP."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 10,
      "week": 2,
      "title": "Amazon S3 và static website",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "EBS",
        "S3",
        "CloudFront"
      ],
      "labs": [
        {
          "title": "Start With Amazon S3",
          "url": "https://000057.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "S3 bucket, object, key, metadata và storage class.",
        "Use case: website, backup, ứng dụng và data lake.",
        "Bucket policy, Block Public Access, ACL, versioning và encryption.",
        "S3 static hosting là bài học nền tảng; website thực tế nên cân nhắc Amplify/CloudFront và HTTPS."
      ],
      "practice": [
        "Tạo bucket duy nhất trong Region học; upload HTML/CSS/JS.",
        "Cấu hình static website theo lab, kiểm tra policy và quyền truy cập.",
        "Bật encryption/versioning nếu phù hợp rồi xóa bucket/object."
      ],
      "takeaways": [
        "S3 tách storage khỏi compute và là nền tảng của Data Lake.",
        "Public access phải là quyết định có chủ đích, không phải cách sửa lỗi nhanh."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 11,
      "week": 3,
      "title": "Amazon RDS",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "EC2",
        "RDS"
      ],
      "labs": [
        {
          "title": "Get Started with Amazon RDS",
          "url": "https://000005.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "RDS là managed relational database cho dữ liệu có schema và OLTP.",
        "Aurora, MySQL, MariaDB, Oracle, SQL Server, PostgreSQL; DB subnet group, endpoint, port.",
        "Automated backup, snapshot, Multi-AZ, read replica, encryption và SSL/TLS."
      ],
      "practice": [
        "Tạo subnet group và RDS instance theo lab.",
        "Chọn engine, storage và backup phù hợp; kết nối từ client/EC2 đến endpoint.",
        "Kiểm tra snapshot/backup rồi xóa instance test."
      ],
      "takeaways": [
        "Managed service giảm vận hành nhưng không loại bỏ trách nhiệm chọn cấu hình và bảo mật.",
        "Database nên ở private subnet; chỉ application tier được phép kết nối DB port."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 12,
      "week": 3,
      "title": "DynamoDB và NoSQL modeling",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "DynamoDB"
      ],
      "labs": [
        {
          "title": "DynamoDB Essentials",
          "url": "https://000060.awsfcaj.com/"
        },
        {
          "title": "DynamoDB Immersion Day",
          "url": "https://000039.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "DynamoDB là key-value/document database với độ trễ đơn mili-giây.",
        "Partition key, sort key, item, attribute và index.",
        "Tư duy access pattern khác với relational schema."
      ],
      "practice": [
        "Tạo table, chọn key và nhập item mẫu.",
        "Thực hiện PutItem, GetItem, Query và Scan bằng Console/CLI.",
        "Thiết kế dữ liệu cho book/user/order; kiểm tra capacity mode, TTL/index nếu lab có.",
        "Xóa table sau khi hoàn tất."
      ],
      "takeaways": [
        "DynamoDB yêu cầu thiết kế access pattern trước khi tạo table.",
        "Query theo key hiệu quả hơn Scan toàn bảng."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 13,
      "week": 3,
      "title": "Auto Scaling và Load Balancer",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "EC2",
        "Auto Scaling",
        "ALB"
      ],
      "labs": [
        {
          "title": "EC2 Auto Scaling Group",
          "url": "https://000006.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Launch Template, AMI, Target Group, ALB và Auto Scaling Group.",
        "Minimum, desired, maximum capacity, health check và scaling policy."
      ],
      "practice": [
        "Dùng ứng dụng EC2 ngày 8 làm nguồn.",
        "Tạo Launch Template, Target Group và ALB; tạo ASG trên nhiều AZ.",
        "Kiểm tra target health, thay đổi desired capacity hoặc tạo tải thử.",
        "Cleanup ALB/ASG/EC2."
      ],
      "takeaways": [
        "ASG thay thế instance lỗi và scale theo tải dựa trên template chuẩn.",
        "Stateless workload phù hợp hơn với mô hình ASG."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 14,
      "week": 3,
      "title": "CloudWatch metrics, logs và alarms",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "EC2",
        "CloudWatch",
        "SNS"
      ],
      "labs": [
        {
          "title": "Amazon CloudWatch Workshop",
          "url": "https://000008.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Metrics, Logs, Logs Insights, alarms, dashboard và metric filters.",
        "CloudWatch Agent thu thập metrics/logs chi tiết từ EC2.",
        "SNS gửi thông báo khi alarm chuyển trạng thái."
      ],
      "practice": [
        "Cài CloudWatch Agent; đọc metrics, log group và log stream.",
        "Dùng Logs Insights để query log.",
        "Tạo metric filter cho error, alarm và SNS notification."
      ],
      "takeaways": [
        "Monitoring phải trả lời hệ thống có khỏe không, lỗi gì và ai cần được báo.",
        "Log có giá trị khi có retention, query, filter và alarm."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 15,
      "week": 3,
      "title": "Dashboard và tổng kết nền tảng",
      "date": "",
      "track": "AWS Foundation",
      "services": [
        "EC2",
        "S3",
        "RDS",
        "ALB",
        "CloudWatch"
      ],
      "labs": [
        {
          "title": "CloudWatch Workshop",
          "url": "https://000008.awsfcaj.com/"
        },
        {
          "title": "Highly Available Web Application",
          "url": "https://000101.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Dashboard nên gắn với KPI và câu hỏi vận hành.",
        "Availability, scalability, durability và performance là các khái niệm khác nhau.",
        "EC2, ALB, ASG, RDS/S3 và CloudWatch phối hợp thành web architecture."
      ],
      "practice": [
        "Tạo dashboard CPU, request count, latency, error rate và target health.",
        "Tạo tải/lỗi có kiểm soát để quan sát metric và alarm.",
        "Vẽ kiến trúc web HA, kiểm kê và cleanup tài nguyên còn tồn tại."
      ],
      "takeaways": [
        "Kiến trúc tốt phải có request flow, data flow, observability và recovery plan.",
        "Đây là mốc kiểm tra AWS Foundation trước khi đi sâu Backend/Solutions Architect."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 16,
      "week": 4,
      "title": "Route 53 và DNS hybrid",
      "date": "",
      "track": "Solutions Architect",
      "services": [
        "VPC",
        "Route 53"
      ],
      "labs": [
        {
          "title": "Hybrid DNS Management with Route 53",
          "url": "https://000010.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "DNS, hosted zone, record, resolver và TTL.",
        "Public/private hosted zone và hybrid DNS giữa local/on-premises với VPC.",
        "Health check và DNS-based failover."
      ],
      "practice": [
        "Tạo record theo lab và kiểm tra phân giải.",
        "Đọc sơ đồ private DNS/hybrid DNS; kiểm tra route và endpoint liên quan.",
        "Xóa hosted zone/record thử nghiệm."
      ],
      "takeaways": [
        "DNS là một thành phần kiến trúc giúp tách ứng dụng khỏi địa chỉ IP.",
        "Record, TTL và health check ảnh hưởng trực tiếp đến failover."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 17,
      "week": 4,
      "title": "CloudFront và edge delivery",
      "date": "",
      "track": "Solutions Architect",
      "services": [
        "S3",
        "CloudFront",
        "Lambda"
      ],
      "labs": [
        {
          "title": "CloudFront",
          "url": "https://000094.awsfcaj.com/"
        },
        {
          "title": "CloudFront + Lambda@Edge",
          "url": "https://000130.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Distribution, origin, behavior, cache policy và viewer protocol policy.",
        "CDN giảm latency; HTTPS, invalidation và origin protection.",
        "Lambda@Edge cho logic tại edge nhưng có giới hạn triển khai."
      ],
      "practice": [
        "Tạo distribution trỏ tới S3/origin.",
        "Cấu hình HTTP-to-HTTPS, cache behavior và invalidation.",
        "Đọc/thực hành Lambda@Edge nếu account đáp ứng điều kiện; cleanup distribution."
      ],
      "takeaways": [
        "Cache policy sai có thể trả dữ liệu cũ hoặc lộ dữ liệu.",
        "CloudFront vừa là performance layer vừa có thể hỗ trợ bảo mật."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 18,
      "week": 4,
      "title": "VPC Peering",
      "date": "",
      "track": "Solutions Architect",
      "services": [
        "VPC",
        "VPC Peering"
      ],
      "labs": [
        {
          "title": "VPC Peering",
          "url": "https://000019.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Peering kết nối hai VPC qua private IP; CIDR không được overlap.",
        "Route table phải cập nhật ở cả hai phía.",
        "Security Group, NACL và cross-peer DNS vẫn quyết định traffic."
      ],
      "practice": [
        "Tạo/dùng hai VPC theo lab.",
        "Cập nhật NACL, tạo và accept peering connection.",
        "Thêm route hai phía, bật cross-peer DNS khi cần và kiểm tra connectivity.",
        "Xóa peering sau khi test."
      ],
      "takeaways": [
        "Tạo peering chưa đủ; route và firewall mới quyết định traffic.",
        "CIDR planning từ đầu giúp tránh tái cấu trúc network."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 19,
      "week": 4,
      "title": "Transit Gateway",
      "date": "",
      "track": "Solutions Architect",
      "services": [
        "VPC",
        "Transit Gateway"
      ],
      "labs": [
        {
          "title": "AWS Transit Gateway",
          "url": "https://000020.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Transit Gateway, attachment, route table, association và propagation.",
        "So sánh full mesh Peering với hub-and-spoke Transit Gateway.",
        "Centralized network control và route segmentation."
      ],
      "practice": [
        "Dựng topology theo infrastructure setup của lab.",
        "Tạo attachments và route giữa các VPC.",
        "Phân tích đường đi packet, route propagation; cleanup sau lab."
      ],
      "takeaways": [
        "Chọn network service dựa trên số lượng VPC, tính mở rộng, governance và chi phí.",
        "Centralization chỉ hiệu quả khi route ownership rõ ràng."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 20,
      "week": 4,
      "title": "Backup, restore và DR",
      "date": "",
      "track": "Solutions Architect",
      "services": [
        "EBS",
        "RDS",
        "DynamoDB",
        "SNS",
        "AWS Backup",
        "Elastic Disaster Recovery"
      ],
      "labs": [
        {
          "title": "AWS Backup",
          "url": "https://000013.awsfcaj.com/"
        },
        {
          "title": "Elastic Disaster Recovery",
          "url": "https://000100.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Backup plan, rule, retention, recovery point và restore test.",
        "AWS Backup bảo vệ EBS, RDS, DynamoDB và EFS tập trung.",
        "Backup/restore khác continuous disaster recovery; RPO/RTO và SNS notification."
      ],
      "practice": [
        "Tạo Backup Plan, gán resource bằng tag/assignment.",
        "Tạo backup, kiểm tra recovery point và restore tài nguyên test.",
        "Đọc quy trình Elastic Disaster Recovery; lập RPO/RTO cho web app.",
        "Cleanup."
      ],
      "takeaways": [
        "Backup chỉ có ý nghĩa nếu restore được và được kiểm thử.",
        "DR bắt đầu từ yêu cầu RPO/RTO, không bắt đầu từ tên dịch vụ."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 21,
      "week": 5,
      "title": "Tags, Resource Groups và governance",
      "date": "",
      "track": "Solutions Architect",
      "services": [],
      "labs": [
        {
          "title": "Tags and Resource Groups",
          "url": "https://000027.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Tag cho owner, environment, application, cost center và data classification.",
        "Resource Groups, cost allocation và automation theo tag."
      ],
      "practice": [
        "Gắn bộ tag chuẩn cho tài nguyên đang sử dụng.",
        "Tạo Resource Group cho môi trường học tập/application.",
        "Tìm tài nguyên thiếu tag và áp dụng quy ước tag cho các lab sau."
      ],
      "takeaways": [
        "Tagging là nền tảng cho cost tracking, automation và incident response.",
        "Workload khó vận hành nếu không có owner và environment rõ ràng."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 22,
      "week": 5,
      "title": "Systems Manager: Run Command, patching và inventory",
      "date": "",
      "track": "Solutions Architect",
      "services": [
        "IAM",
        "EC2",
        "Systems Manager"
      ],
      "labs": [
        {
          "title": "AWS Systems Manager",
          "url": "https://000031.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Managed node, Run Command, Patch Manager, Inventory và Resource Groups.",
        "Systems Manager tập trung hóa operational data và thao tác trên nhiều server.",
        "SSM Agent, IAM instance profile và network connectivity."
      ],
      "practice": [
        "Đăng ký EC2 làm managed node.",
        "Dùng Run Command chạy lệnh trên một/nhiều máy.",
        "Xem inventory và patch compliance; ghi lại output/lỗi rồi cleanup."
      ],
      "takeaways": [
        "Quản trị tập trung giảm thao tác thủ công và tăng auditability.",
        "Automation đáng tin cậy cần scope tài nguyên, permission và logging rõ ràng."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 23,
      "week": 5,
      "title": "Session Manager",
      "date": "",
      "track": "Solutions Architect",
      "services": [
        "VPC",
        "EC2",
        "Systems Manager",
        "Session Manager"
      ],
      "labs": [
        {
          "title": "Systems Manager Session Manager",
          "url": "https://000058.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Shell session qua Systems Manager thay cho public SSH/RDP.",
        "Session logs, audit trail và port forwarding.",
        "Private subnet có thể cần VPC endpoints/network path tới SSM services."
      ],
      "practice": [
        "Kết nối EC2 bằng Session Manager.",
        "Thực hiện lệnh kiểm tra OS/application và thử port forwarding nếu phù hợp.",
        "Xem session log; đảm bảo Security Group không mở cổng quản trị rộng."
      ],
      "takeaways": [
        "Security tốt thường là giảm bề mặt truy cập, không chỉ thêm firewall rule.",
        "Session Manager cho phép truy cập private instance mà vẫn audit được."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 24,
      "week": 5,
      "title": "Infrastructure as Code với CloudFormation",
      "date": "",
      "track": "Solutions Architect",
      "services": [
        "IAM",
        "AWS CLI",
        "CloudShell",
        "S3",
        "CloudFormation"
      ],
      "labs": [
        {
          "title": "AWS CloudFormation",
          "url": "https://000037.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Template, Resources, Parameters, Outputs, intrinsic functions và stack lifecycle.",
        "Drift, update, rollback và dependency.",
        "CloudShell là browser-based shell có AWS CLI và thừa hưởng IAM permissions hiện tại."
      ],
      "practice": [
        "Dùng CloudShell chuẩn bị template YAML đơn giản.",
        "Tạo stack gồm S3 bucket hoặc network resource; dùng Parameters/Outputs.",
        "Update stack, quan sát change set/rollback và xóa stack."
      ],
      "takeaways": [
        "IaC làm infrastructure có thể review, lặp lại và phục hồi.",
        "Tạo tài nguyên bằng code không có nghĩa là miễn phí; vẫn phải cleanup."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 25,
      "week": 5,
      "title": "KMS, S3 security và WAF",
      "date": "",
      "track": "Solutions Architect",
      "services": [
        "IAM",
        "S3",
        "KMS",
        "WAF"
      ],
      "labs": [
        {
          "title": "KMS",
          "url": "https://000033.awsfcaj.com/"
        },
        {
          "title": "S3 Security Best Practices",
          "url": "https://000069.awsfcaj.com/"
        },
        {
          "title": "AWS WAF",
          "url": "https://000026.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "KMS key, key policy, encryption at rest và CloudTrail.",
        "S3 Block Public Access, bucket policy và resource policy.",
        "WAF web ACL/rule để bảo vệ application/API."
      ],
      "practice": [
        "Tạo KMS key hoặc dùng key theo lab; cấu hình S3 encryption.",
        "Kiểm tra ai được dùng key và ai được đọc object.",
        "Tạo WAF Web ACL với rule thử nghiệm, xem metric/log rồi cleanup."
      ],
      "takeaways": [
        "Bảo mật dữ liệu cần bảo vệ lúc lưu trữ, truyền và truy cập.",
        "KMS policy, IAM policy và resource policy phối hợp với nhau."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 26,
      "week": 6,
      "title": "AWS Lambda và serverless fundamentals",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "EC2",
        "CloudWatch",
        "Lambda"
      ],
      "labs": [
        {
          "title": "Serverless Automation with AWS Lambda",
          "url": "https://000022.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Function, handler, runtime, event, execution role và timeout.",
        "Serverless chạy code theo sự kiện mà không quản lý server trực tiếp.",
        "Lambda tự động start/stop EC2 để tối ưu chi phí; cần chú ý cold start, idempotency và logs."
      ],
      "practice": [
        "Tạo Lambda function theo lab.",
        "Cấu hình execution role quyền tối thiểu để thao tác EC2.",
        "Test start/stop hoặc automation; xem CloudWatch Logs rồi cleanup."
      ],
      "takeaways": [
        "Lambda phù hợp cho automation, event processing và API backend không liên tục.",
        "Retry/idempotency và permission quan trọng không kém code."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 27,
      "week": 6,
      "title": "Lambda tương tác với S3 và DynamoDB",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "S3",
        "RDS",
        "DynamoDB",
        "Lambda",
        "API Gateway"
      ],
      "labs": [
        {
          "title": "Lambda + S3 + DynamoDB",
          "url": "https://000078.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Kiến trúc serverless gồm Lambda, S3, DynamoDB và API Gateway.",
        "S3 event trigger; Lambda đọc/ghi DynamoDB qua AWS SDK.",
        "Execution role, event payload, error handling và timeout."
      ],
      "practice": [
        "Tạo Lambda được kích hoạt bởi S3 event.",
        "Đọc object từ S3, ghi/truy vấn DynamoDB và xử lý event mẫu.",
        "Kiểm thử CRUD hoặc luồng tương ứng; xem log và cleanup bucket/table/function."
      ],
      "takeaways": [
        "Serverless giảm quản lý hạ tầng nhưng tăng yêu cầu về event contract và observability.",
        "S3 phù hợp object; DynamoDB phù hợp metadata/transactional records."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 28,
      "week": 6,
      "title": "API Gateway và frontend gọi API",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "DynamoDB",
        "Lambda",
        "API Gateway"
      ],
      "labs": [
        {
          "title": "Frontend to API Gateway",
          "url": "https://000079.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Resource, method, integration, deployment stage và endpoint.",
        "Frontend → API Gateway → Lambda → DynamoDB.",
        "CORS, HTTP method, status code và API contract."
      ],
      "practice": [
        "Tạo API Gateway tích hợp Lambda.",
        "Test API bằng Postman; chạy frontend React được lab cung cấp.",
        "Kiểm tra CORS, response error và cleanup API/function/table."
      ],
      "takeaways": [
        "Frontend không nên chứa credentials hoặc truy cập trực tiếp database.",
        "API contract phải rõ input, output, error và authentication."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 29,
      "week": 6,
      "title": "Cognito authentication/authorization",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "Cognito"
      ],
      "labs": [
        {
          "title": "Authentication with Amazon Cognito",
          "url": "https://000081.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "User Pool là user directory; Identity Pool cấp AWS credentials cho tài nguyên.",
        "User pool tokens, identity credentials và authentication flow.",
        "Authentication người dùng khác authorization đến API/resource."
      ],
      "practice": [
        "Tạo User Pool, sign-up, verify email, sign-in và reset password.",
        "Tích hợp token vào frontend/API hoặc authorizer theo bài.",
        "Kiểm tra truy cập được phép/bị từ chối rồi cleanup user pool nếu không giữ."
      ],
      "takeaways": [
        "Đăng nhập thành công không đồng nghĩa user được phép làm mọi thao tác.",
        "Token, role/group và API authorizer phải khớp vai trò người dùng."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 30,
      "week": 6,
      "title": "AWS SAM và serverless IaC",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "DynamoDB",
        "CloudFormation",
        "Lambda",
        "API Gateway",
        "SAM",
        "ECR"
      ],
      "labs": [
        {
          "title": "Deploying applications with SAM",
          "url": "https://000080.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "SAM shorthand syntax cho functions, APIs, databases và event source.",
        "SAM transform thành CloudFormation.",
        "Preparation, frontend deployment, Lambda, API Gateway, Postman test và cleanup."
      ],
      "practice": [
        "Cài/kiểm tra SAM CLI hoặc dùng môi trường lab.",
        "Viết template YAML cho Lambda/API/DynamoDB và deploy.",
        "Test API bằng Postman và frontend; đọc CloudFormation stack rồi cleanup."
      ],
      "takeaways": [
        "SAM là cầu nối giữa backend development và IaC.",
        "Template cần quản lý parameters, secrets, logs và rollback."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 31,
      "week": 7,
      "title": "SQS, SNS và xử lý bất đồng bộ",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "DynamoDB",
        "SNS",
        "Lambda",
        "SQS"
      ],
      "labs": [
        {
          "title": "Processing orders with SQS and SNS",
          "url": "https://000083.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "SQS queue, producer, consumer, visibility timeout và xử lý bất đồng bộ.",
        "SNS topic, publish/subscribe và decoupling.",
        "Luồng order: API → queue → SNS notification → admin → DynamoDB."
      ],
      "practice": [
        "Tạo SQS queue và SNS topic.",
        "Tạo API/Lambda đưa order vào queue và publish thông báo.",
        "Test GET/POST/DELETE theo lab; kiểm tra message tồn đọng/lỗi rồi cleanup."
      ],
      "takeaways": [
        "Queue hấp thụ traffic spike và tách producer/consumer.",
        "Hệ thống async cần retry, duplicate handling, visibility timeout và DLQ."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 32,
      "week": 7,
      "title": "Workflow orchestration với Step Functions",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "Lambda",
        "Step Functions"
      ],
      "labs": [
        {
          "title": "Getting Started with AWS Step Functions",
          "url": "https://000047.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "State machine, state, transition, input/output và execution.",
        "Retry, Catch, timeout và xử lý lỗi trong workflow.",
        "Orchestration khác choreography trong event-driven architecture."
      ],
      "practice": [
        "Tạo state machine và kết nối các Lambda/task.",
        "Chạy execution với input hợp lệ và input gây lỗi.",
        "Quan sát execution history, thử Retry/Catch và cleanup."
      ],
      "takeaways": [
        "Workflow rõ ràng giúp dễ quan sát, retry và thay đổi từng bước.",
        "Không nên dùng Step Functions cho logic đơn giản nếu chi phí/độ phức tạp không cần thiết."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 33,
      "week": 7,
      "title": "Monitoring serverless với CloudWatch và X-Ray",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "CloudWatch",
        "Lambda",
        "API Gateway",
        "X-Ray"
      ],
      "labs": [
        {
          "title": "Monitoring Serverless Applications",
          "url": "https://000085.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "CloudWatch metrics, logs, alarms và custom metrics cho Lambda/API.",
        "X-Ray trace qua API Gateway, Lambda và downstream; trace map và root cause analysis.",
        "CloudTrail audit API activity khác với CloudWatch/X-Ray monitoring/tracing."
      ],
      "practice": [
        "Bật monitoring cho serverless app.",
        "Đọc Lambda logs/metrics; tạo alarm cho error, throttling hoặc duration.",
        "Bật X-Ray, tạo request test và xem trace map.",
        "Xác định bottleneck/lỗi rồi cleanup instrumentation nếu cần."
      ],
      "takeaways": [
        "Serverless không có server để SSH debug; logs, metrics và traces là kênh điều tra chính.",
        "Dashboard phải gắn với câu hỏi vận hành và ngưỡng hành động."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 34,
      "week": 7,
      "title": "GraphQL và AWS AppSync",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "DynamoDB",
        "AppSync"
      ],
      "labs": [
        {
          "title": "Introduction to AWS AppSync",
          "url": "https://000086.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "GraphQL schema, query, mutation và resolver.",
        "AppSync cung cấp managed GraphQL API tương tác DynamoDB.",
        "REST endpoint cố định khác GraphQL client chọn dữ liệu cần lấy."
      ],
      "practice": [
        "Tạo AppSync API/schema và resolver đến DynamoDB.",
        "Thực hiện create/read/update/delete qua GraphQL console/client.",
        "Kiểm tra authorization và cleanup API/table."
      ],
      "takeaways": [
        "GraphQL phù hợp khi client có nhu cầu dữ liệu linh hoạt.",
        "Schema và authorization cần chặt chẽ để tránh query quá rộng/lộ dữ liệu."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 35,
      "week": 7,
      "title": "CI/CD cho serverless",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "CloudFormation",
        "Lambda",
        "SAM",
        "CodePipeline"
      ],
      "labs": [
        {
          "title": "Serverless CI/CD with CodePipeline",
          "url": "https://000084.awsfcaj.com/"
        },
        {
          "title": "CI/CD Pipeline",
          "url": "https://000017.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Source, build, deploy stage và artifact.",
        "CodePipeline, SAM/CloudFormation và Lambda/API.",
        "Rollback, approval, logs và least privilege cho pipeline role."
      ],
      "practice": [
        "Chuẩn bị source và repository theo lab.",
        "Tạo pipeline source/build/deploy.",
        "Commit thay đổi nhỏ, quan sát pipeline và kiểm tra API sau deploy.",
        "Kiểm tra log, thử rollback/redeploy version trước và cleanup."
      ],
      "takeaways": [
        "CI/CD là cơ chế kiểm soát thay đổi, không chỉ là nút Deploy tự động.",
        "Pipeline cũng là workload cần bảo mật và logging."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 36,
      "week": 8,
      "title": "Docker: image, container và registry",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "EC2",
        "RDS",
        "Docker",
        "ECR"
      ],
      "labs": [
        {
          "title": "Deploy Application on Docker",
          "url": "https://000015.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Image, container, Dockerfile, port mapping và environment variable.",
        "Build/run/push image và vai trò của ECR.",
        "Image immutable; dữ liệu persistent nên nằm ở storage/database phù hợp."
      ],
      "practice": [
        "Đóng gói ứng dụng thành Docker image.",
        "Chạy local/EC2, push image vào ECR và chạy từ registry.",
        "Kết nối application đến RDS theo lab; không bake credentials vào image.",
        "Cleanup image/EC2/RDS test."
      ],
      "takeaways": [
        "Container chuẩn hóa cách đóng gói và chạy ứng dụng.",
        "Image nên nhỏ, reproducible và không chứa secret."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 37,
      "week": 8,
      "title": "Amazon ECS",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "EC2",
        "ALB",
        "ECR",
        "ECS",
        "Fargate"
      ],
      "labs": [
        {
          "title": "Deploy applications on ECS",
          "url": "https://000016.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "ECS cluster, task definition, task, service và container definition.",
        "ECS trên EC2 khác Fargate; ALB, target group và service health.",
        "Desired count, health check và deployment."
      ],
      "practice": [
        "Tạo ECS cluster và task definition trỏ image ECR.",
        "Tạo service, networking và ALB.",
        "Kiểm tra task, target health, log và truy cập; scale service rồi cleanup."
      ],
      "takeaways": [
        "ECS tách lifecycle container khỏi host.",
        "Task definition là đơn vị cấu hình quan trọng để tái tạo deployment."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 38,
      "week": 8,
      "title": "ECS/Fargate và container hóa monolith",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "IAM",
        "EC2",
        "Docker",
        "ECS",
        "Fargate"
      ],
      "labs": [
        {
          "title": "Monolith to Microservices with Docker and AWS Fargate",
          "url": "https://000067.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Fargate chạy container không cần quản lý EC2 worker node.",
        "Vấn đề khi chuyển monolith: service boundary, config, storage, networking và observability.",
        "Task role/execution role và container networking."
      ],
      "practice": [
        "Đọc kiến trúc lab và xác định phần monolith được container hóa.",
        "Deploy task/service Fargate; cấu hình environment variables và IAM task role.",
        "Kiểm tra health/log/scaling và dọn Fargate service."
      ],
      "takeaways": [
        "Container hóa không tự động biến monolith thành microservices.",
        "Tách service theo bounded context và nhu cầu scale/deploy độc lập."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 39,
      "week": 8,
      "title": "CI/CD cho ECS",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "ECR",
        "ECS"
      ],
      "labs": [
        {
          "title": "CI/CD with ECS Container",
          "url": "https://000017.awsfcaj.com/"
        },
        {
          "title": "CI/CD for ECS Applications",
          "url": "https://000152.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Source → build image → push ECR → deploy ECS.",
        "Image tag, artifact, task definition revision và service deployment.",
        "Rolling deployment, health check và continuous monitoring."
      ],
      "practice": [
        "Cấu hình pipeline/build process cho ứng dụng container.",
        "Tạo thay đổi code, build image mới và cập nhật task definition.",
        "Theo dõi ECS deployment, target health và logs; kiểm tra pipeline failure rồi cleanup."
      ],
      "takeaways": [
        "CI/CD container phải quản lý code version, image version và task definition version.",
        "Health check là điều kiện để deployment tự động an toàn."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 40,
      "week": 8,
      "title": "EKS, Kubernetes và lựa chọn platform",
      "date": "",
      "track": "Backend Cloud",
      "services": [
        "IAM",
        "ECS",
        "Fargate",
        "EKS"
      ],
      "labs": [
        {
          "title": "Getting Started with EKS",
          "url": "https://000126.awsfcaj.com/"
        },
        {
          "title": "CI/CD for EKS",
          "url": "https://000062.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Kubernetes cluster, control plane, node, pod, deployment và service.",
        "EKS managed control plane, IAM/networking và CI/CD Kubernetes.",
        "So sánh ECS/Fargate và EKS theo kiểm soát, phức tạp và kỹ năng vận hành."
      ],
      "practice": [
        "Đọc/thực hành Getting Started nếu account đủ quota.",
        "Deploy workload mẫu, expose service, quan sát pod/deployment/service/log.",
        "Đọc phần CI/CD EKS; nếu thiếu quota, hoàn thành bằng manifest và pipeline design."
      ],
      "takeaways": [
        "EKS mạnh nhưng có learning curve và chi phí vận hành cao hơn ECS.",
        "Chọn platform dựa trên workload và năng lực đội ngũ."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 41,
      "week": 9,
      "title": "Kiến trúc Data Lake trên S3",
      "date": "",
      "track": "Data Engineer",
      "services": [
        "S3",
        "SAM",
        "S3 Data Lake",
        "PII",
        "Data Governance"
      ],
      "labs": [
        {
          "title": "Data Lake on AWS",
          "url": "https://000035.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Data Lake lưu raw, semi-structured và processed data trên S3.",
        "Raw/landing, processed/curated và analytics/serving zones.",
        "Data Catalog, schema discovery, partitioning và data governance."
      ],
      "practice": [
        "Phân loại dữ liệu GHN theo các lớp Raw, Bronze, Silver và Gold.",
        "Xác định Raw/Bronze/Silver có thể chứa PII; Gold và lớp BI phải loại bỏ hoặc che mờ PII.",
        "Đối chiếu retention, encryption và quyền truy cập với ADR 006 của project.",
        "Đọc architecture diagram của lab.",
        "Tạo bucket/prefix cho raw và processed data.",
        "Chuẩn bị sample streaming/music/device data.",
        "Ghi lại owner, format, partition và retention; bật encryption."
      ],
      "takeaways": [
        "Data Lake cần governance ngay từ lúc thiết kế prefix, schema và vòng đời dữ liệu; không chờ đến lúc làm dashboard mới xử lý PII.",
        "Data Lake không chỉ là một bucket lớn; cần catalog, governance, format và lifecycle.",
        "Tách raw khỏi processed giúp tái xử lý và kiểm tra nguồn."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 42,
      "week": 9,
      "title": "Ingestion và Glue Data Catalog",
      "date": "",
      "track": "Data Engineer",
      "services": [
        "S3",
        "SAM",
        "Glue",
        "Athena",
        "Iceberg",
        "PII"
      ],
      "labs": [
        {
          "title": "Building a Data Lake with Your Own Data",
          "url": "https://000070.awsfcaj.com/"
        },
        {
          "title": "Data Lake on AWS",
          "url": "https://000035.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Data preparation, ingestion, crawler và catalog.",
        "Glue Data Catalog lưu metadata để Athena/Glue biết schema/location.",
        "Data quality: schema, null, duplicate, timestamp và naming."
      ],
      "practice": [
        "Đối chiếu schema orders với data contract, đánh dấu to_name, to_phone, to_address là PII.",
        "Kiểm tra Gold KPI không chứa các cột PII.",
        "Ghi lại lineage từ payload GHN đến bảng Iceberg và masked view để xác định nơi cần kiểm soát truy cập.",
        "Upload sample data vào S3 raw prefix.",
        "Tạo Glue database/crawler; chạy crawler và kiểm tra table/schema.",
        "Sửa schema/partition nếu sai; ghi data lineage từ file đến table."
      ],
      "takeaways": [
        "Catalog và data contract giúp biết trường nào nhạy cảm, nằm ở đâu và được phép xuất hiện ở lớp nào.",
        "Catalog biến object storage thành dữ liệu có thể khám phá và truy vấn.",
        "Crawler tiện lợi nhưng cần kiểm tra schema và chi phí."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 43,
      "week": 9,
      "title": "Glue ETL và data transformation",
      "date": "",
      "track": "Data Engineer",
      "services": [
        "Glue",
        "Kinesis",
        "DataBrew",
        "PII"
      ],
      "labs": [
        {
          "title": "Building a Data Lake with Your Own Data",
          "url": "https://000070.awsfcaj.com/"
        },
        {
          "title": "Analytics on AWS",
          "url": "https://000072.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "ETL/ELT, Glue Job, Spark, DataBrew và Glue Studio.",
        "Làm sạch, đổi kiểu dữ liệu, loại duplicate, chuẩn hóa field và ghi curated data.",
        "Batch processing và khái niệm streaming với Kinesis."
      ],
      "practice": [
        "Kiểm tra transformation không đưa PII vào bảng Gold.",
        "Xác định các trường PII cần giữ ở Silver để phục vụ nghiệp vụ nhưng phải được bảo vệ khi truy cập.",
        "Ghi nhận yêu cầu không log nguyên payload chứa tên, số điện thoại hoặc địa chỉ.",
        "Tạo Glue job/pipeline theo lab.",
        "Đọc raw, transform và ghi curated; xem log và kiểm tra output schema.",
        "Thử lỗi dữ liệu có kiểm soát, sửa job rồi chạy lại."
      ],
      "takeaways": [
        "Data quality không chỉ là kiểu dữ liệu và duplicate; còn gồm phân loại dữ liệu và kiểm soát việc PII đi qua pipeline.",
        "Data pipeline cần kiểm tra chất lượng trước khi dùng cho báo cáo.",
        "ETL job cần logging, retry và output truy vết được."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 44,
      "week": 9,
      "title": "Athena và SQL trên S3",
      "date": "",
      "track": "Data Engineer",
      "services": [
        "IAM",
        "S3",
        "Glue",
        "Athena"
      ],
      "labs": [
        {
          "title": "Data Lake on AWS",
          "url": "https://000035.awsfcaj.com/"
        },
        {
          "title": "Glue + Athena Cost Analysis",
          "url": "https://000040.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Athena truy vấn S3 bằng SQL không cần database server.",
        "Workgroup, query result location và quyền S3.",
        "Partition pruning, columnar format và giới hạn dữ liệu scan để tối ưu chi phí."
      ],
      "practice": [
        "Kiểm tra orders_masked chỉ hiển thị tên/số điện thoại đã che mờ và không đưa to_address ra BI.",
        "Kiểm tra query BI dùng orders_masked hoặc delivery_kpis, không query bảng orders thô.",
        "Đối chiếu query result location và quyền đọc với IAM Role Matrix.",
        "Chạy SELECT, WHERE, GROUP BY và JOIN trên Glue Catalog table.",
        "Tạo bảng/partition, so sánh bytes scanned và lưu result vào S3.",
        "Phân tích query runtime/scan cost; xóa result/test resources không cần."
      ],
      "takeaways": [
        "Athena query được dữ liệu không có nghĩa mọi role đều được query mọi bảng; workgroup, IAM và view phải phối hợp.",
        "Athena tính phí theo dữ liệu scan; query đúng vẫn có thể đắt nếu scan toàn dataset.",
        "Partition, Parquet và chỉ chọn cột cần thiết là tối ưu quan trọng."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 45,
      "week": 9,
      "title": "QuickSight dashboard",
      "date": "",
      "track": "Data Engineer",
      "services": [
        "S3",
        "Athena",
        "QuickSight"
      ],
      "labs": [
        {
          "title": "Getting Started with QuickSight",
          "url": "https://000073.awsfcaj.com/"
        },
        {
          "title": "Data Lake",
          "url": "https://000035.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Data source, dataset, analysis, visual và dashboard.",
        "Dataset chứa nguồn và data preparation; dashboard là view-only analysis đã publish.",
        "Filter, parameter, control, sort order và interactivity."
      ],
      "practice": [
        "Kiểm tra dashboard/KPI chỉ sử dụng Gold và orders_masked.",
        "Chạy privacy check để xác nhận không có số điện thoại 10 chữ số chưa che trong output BI.",
        "Ghi nhận giới hạn: kiểm tra local không thay thế kiểm tra quyền Analyst trên AWS thật.",
        "Kết nối QuickSight đến Athena/S3 dataset.",
        "Tạo analysis, KPI visuals, filter/control và dashboard tương tác.",
        "Chia sẻ trong phạm vi an toàn; xóa analysis/dataset/account resource nếu không cần."
      ],
      "takeaways": [
        "Dashboard an toàn phải được kiểm tra cả nguồn dữ liệu và output hiển thị.",
        "Data pipeline tạo giá trị khi kết quả giúp người dùng nghiệp vụ hành động.",
        "Dashboard nên bắt đầu từ KPI/câu hỏi, không phải số lượng biểu đồ."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 46,
      "week": 10,
      "title": "Hệ sinh thái AWS Analytics",
      "date": "",
      "track": "Data Engineer",
      "services": [
        "AWS Account",
        "IAM",
        "S3",
        "Lambda",
        "Glue",
        "Athena",
        "QuickSight",
        "Kinesis",
        "EMR",
        "Redshift",
        "Iceberg",
        "PII"
      ],
      "labs": [
        {
          "title": "Analytics on AWS Workshop",
          "url": "https://000072.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Vai trò của S3, Glue, Athena, Kinesis, EMR, QuickSight, Lambda và Redshift.",
        "Batch, streaming, ETL, data warehouse và BI.",
        "Luồng ingestion → storage → transformation → analysis → visualization."
      ],
      "practice": [
        "Đối chiếu luồng S3 → Iceberg/Athena → QuickSight với các lớp bảo vệ PII.",
        "Xác định trách nhiệm Member 4: encryption/lifecycle, masked view, IAM boundary và redaction.",
        "Ghi rõ phần kiểm tra nào thuộc local harness và phần nào cần AWS account.",
        "Đọc architecture diagram; lập bảng use case, input, service, output và scale.",
        "Chọn luồng batch S3 → Glue → Athena → QuickSight.",
        "Phác thảo luồng real-time Kinesis và so sánh với batch."
      ],
      "takeaways": [
        "Data platform chỉ hoàn chỉnh khi có cả data flow, access control, retention và evidence kiểm thử.",
        "Data Engineer cần hiểu vị trí của service trong toàn data platform.",
        "Chọn công nghệ dựa trên latency, volume, schema, cost và năng lực vận hành."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 47,
      "week": 10,
      "title": "Glue Studio, DataBrew, EMR và Redshift",
      "date": "",
      "track": "Data Engineer",
      "services": [
        "Glue",
        "Athena",
        "EMR",
        "Redshift",
        "DataBrew",
        "Iceberg"
      ],
      "labs": [
        {
          "title": "Analytics on AWS Workshop",
          "url": "https://000072.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Glue Studio/interactive session, DataBrew, EMR Spark và Redshift warehouse.",
        "Khác biệt giữa serverless Glue/Athena và xử lý Spark/warehouse."
      ],
      "practice": [
        "Đối chiếu trade-off chi phí và vận hành của Glue/Spark với Athena/Iceberg trong proposal.",
        "Kiểm tra lựa chọn analytics không làm mất các yêu cầu masking, retention và audit.",
        "Ghi chú rằng project hiện tại dùng Athena/Iceberg theo ADR, không tự mở rộng sang công nghệ ngoài phạm vi đã chốt.",
        "Thực hành/đọc module Glue Studio và interactive session.",
        "Tạo transformation trực quan bằng DataBrew nếu môi trường hỗ trợ.",
        "So sánh Glue Job với Spark trên EMR; vẽ luồng Glue → Redshift."
      ],
      "takeaways": [
        "Chọn engine phân tích phải xét đồng thời chi phí, khả năng kiểm soát dữ liệu và yêu cầu compliance.",
        "Không phải dataset nào cũng cần EMR/Redshift.",
        "Tách processing, storage và serving giúp thay đổi từng thành phần độc lập."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 48,
      "week": 10,
      "title": "Cost/performance với Glue và Athena",
      "date": "",
      "track": "Data Engineer",
      "services": [
        "S3",
        "CloudFormation",
        "KMS",
        "Glue",
        "Athena",
        "CDK"
      ],
      "labs": [
        {
          "title": "Cost and Performance Analysis with Glue and Athena",
          "url": "https://000040.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Data source, catalog, query và cách diễn giải cost/performance report.",
        "Bytes scanned, file format, partition và query pattern ảnh hưởng chi phí."
      ],
      "practice": [
        "Đối chiếu ngân sách KMS, S3 lifecycle, Athena scan và retention trong proposal.",
        "Kiểm tra Raw chuyển Glacier sau 30 ngày và hết hạn sau 365 ngày theo ADR 006.",
        "Chuẩn bị bằng chứng cdk synth để xác nhận lifecycle render đúng CloudFormation.",
        "Thiết lập foundation theo lab.",
        "Catalog dữ liệu, chạy query tổng hợp và tạo output phân tích.",
        "So sánh query trước/sau khi giới hạn partition/cột.",
        "Ghi phát hiện và đề xuất tối ưu dựa trên số đo."
      ],
      "takeaways": [
        "Retention và security là một phần của cost/performance design, không phải tài liệu phụ.",
        "Tối ưu chi phí cần số liệu đo được, không chỉ cảm giác.",
        "Cách tổ chức dữ liệu thường ảnh hưởng đồng thời hiệu năng và chi phí."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 49,
      "week": 10,
      "title": "DynamoDB advanced data modeling",
      "date": "",
      "track": "Data Engineer",
      "services": [
        "DynamoDB",
        "PII"
      ],
      "labs": [
        {
          "title": "DynamoDB Immersion Day",
          "url": "https://000039.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Single-table design, access pattern, composite key, GSI/LSI.",
        "Query/Scan, hot partition, capacity và item size.",
        "DynamoDB Streams, event-driven architecture và global serverless application ở track nâng cao."
      ],
      "practice": [
        "Đối chiếu access pattern point-lookup của OrdersTable với nhu cầu CSKH.",
        "Xác định PII cần được bảo vệ trong DynamoDB và Analyst không được đọc trực tiếp bảng này.",
        "Thiết kế is_redacted/redacted_at để serving layer biết record đã được xử lý quyền xóa.",
        "Chọn use case bookstore/order hoặc user management.",
        "Liệt kê access patterns trước khi thiết kế table.",
        "Đề xuất partition key, sort key và index; kiểm tra bằng dữ liệu mẫu.",
        "Giải một design challenge và giải thích trade-off."
      ],
      "takeaways": [
        "Data model và access pattern ảnh hưởng trực tiếp đến cách thực hiện redaction và least privilege.",
        "DynamoDB design bắt đầu từ câu hỏi ứng dụng cần trả lời, không từ schema SQL.",
        "Phải dự đoán phân bố key và traffic để tránh hot partition."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 50,
      "week": 10,
      "title": "Hoàn thiện pipeline dữ liệu và cleanup",
      "date": "",
      "track": "Data Engineer",
      "services": [
        "S3",
        "Docker",
        "Glue",
        "Athena",
        "QuickSight",
        "LocalStack",
        "MinIO",
        "PII"
      ],
      "labs": [
        {
          "title": "Data Lake with Your Data",
          "url": "https://000070.awsfcaj.com/"
        },
        {
          "title": "QuickSight",
          "url": "https://000073.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Data preparation → S3 → Glue catalog/ETL → Athena → QuickSight.",
        "Data quality, lineage, query cost, dashboard usability và lifecycle."
      ],
      "practice": [
        "Chạy lại pipeline local từ dữ liệu mẫu đến Silver/Gold và kiểm tra output masking.",
        "Kiểm tra không có PII thô trong BI SQL, Gold SQL, fixture hoặc log Processor.",
        "Ghi lại quy trình cleanup Docker/LocalStack/MinIO sau khi hoàn thành kiểm thử.",
        "Chạy lại pipeline từ input đến dashboard.",
        "Kiểm tra schema, số bản ghi, null/duplicate, KPI, thời gian chạy và bytes scanned.",
        "Cleanup theo lab và xuất bản sơ đồ pipeline/ghi chú kỹ thuật."
      ],
      "takeaways": [
        "Cleanup và kiểm tra lineage là một phần của vận hành data platform, không chỉ là việc sau lab.",
        "Pipeline hoàn chỉnh phải có input, transform, query, visualization và kiểm chứng.",
        "Đây là mốc đánh giá năng lực Data Engineer cơ bản."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 51,
      "week": 11,
      "title": "Thiết kế capstone và tài liệu kiến trúc",
      "date": "",
      "track": "Capstone",
      "services": [
        "IAM",
        "S3",
        "DynamoDB",
        "SNS",
        "CloudFront",
        "KMS",
        "Lambda",
        "API Gateway",
        "Cognito",
        "SQS",
        "S3 Data Lake",
        "Glue",
        "Athena",
        "QuickSight",
        "PII"
      ],
      "labs": [
        {
          "title": "Highly Available Web Application",
          "url": "https://000101.awsfcaj.com/"
        },
        {
          "title": "Serverless Bookstore",
          "url": "https://000078.awsfcaj.com/"
        },
        {
          "title": "Data Lake",
          "url": "https://000035.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Chuyển yêu cầu thành kiến trúc gồm frontend, API, compute, database, data lake và analytics.",
        "Well-Architected trade-offs: security, reliability, performance, cost và operations.",
        "Ranh giới giữa transactional backend và analytical data platform."
      ],
      "practice": [
        "Bổ sung threat assumptions cho PII: ai được xem Raw, Silver, masked view và Gold.",
        "Ghi quyết định KMS CMK cho S3, AWS-managed KMS cho DynamoDB/SQS theo scope đã duyệt.",
        "Đưa retention, masking, redaction và IAM Role Matrix vào README/architecture evidence.",
        "Chọn capstone: bookstore/order management có dashboard doanh thu.",
        "Vẽ kiến trúc gồm S3/CloudFront, API Gateway, Lambda, Cognito, DynamoDB, SQS/SNS, S3 Data Lake, Glue, Athena và QuickSight.",
        "Viết README gồm mục tiêu, user flow, data flow, threat assumptions, cost guardrails và tag convention."
      ],
      "takeaways": [
        "Security cần xuất hiện trong architecture document cùng lúc với user flow và data flow.",
        "Kiến trúc tốt phải giải thích được vì sao chọn dịch vụ và trade-off.",
        "Backend giao dịch và data analytics tách luồng nhưng liên kết qua event/data pipeline."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 52,
      "week": 11,
      "title": "Backend serverless có authentication",
      "date": "",
      "track": "Capstone",
      "services": [
        "S3",
        "DynamoDB",
        "Lambda",
        "API Gateway",
        "Cognito",
        "Athena",
        "PII"
      ],
      "labs": [
        {
          "title": "Lambda + S3 + DynamoDB",
          "url": "https://000078.awsfcaj.com/"
        },
        {
          "title": "API Gateway",
          "url": "https://000079.awsfcaj.com/"
        },
        {
          "title": "Cognito",
          "url": "https://000081.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Cognito sign-in → token → API authorizer → Lambda → DynamoDB/S3.",
        "API resource/access pattern, execution role, validation và error response."
      ],
      "practice": [
        "Phân biệt authentication của người dùng với authorization đến DynamoDB/S3/Athena.",
        "Xác định CSKH và BI có data access khác nhau; không để frontend tự quyết định quyền.",
        "Rà soát log/error response để không trả về PII hoặc nguyên payload.",
        "Tạo backend CRUD tối thiểu cho entity capstone.",
        "Tích hợp Cognito và bảo vệ API.",
        "Kết nối Lambda với DynamoDB/S3; test happy path và unauthorized path.",
        "Ghi log và chuẩn bị cleanup script/checklist."
      ],
      "takeaways": [
        "Có token đăng nhập chưa có nghĩa là được đọc mọi dữ liệu; quyền phải được kiểm tra ở resource layer.",
        "Authentication, authorization và data access là ba lớp cần kiểm tra riêng.",
        "API chỉ expose nghiệp vụ cần thiết; frontend không quyết định quyền bằng logic giao diện."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 53,
      "week": 11,
      "title": "Asynchronous processing và data pipeline",
      "date": "",
      "track": "Capstone",
      "services": [
        "S3",
        "CloudWatch",
        "SNS",
        "Lambda",
        "SQS",
        "X-Ray",
        "Glue",
        "Athena",
        "PII"
      ],
      "labs": [
        {
          "title": "SQS/SNS",
          "url": "https://000083.awsfcaj.com/"
        },
        {
          "title": "Data Lake with Your Data",
          "url": "https://000070.awsfcaj.com/"
        },
        {
          "title": "CloudWatch/X-Ray",
          "url": "https://000085.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Order/event vào SQS để xử lý bất đồng bộ, SNS để thông báo.",
        "Dữ liệu giao dịch đưa vào S3 raw zone; Glue curated; Athena query.",
        "Monitoring API, queue, Lambda, pipeline và query."
      ],
      "practice": [
        "Kiểm tra Raw được ghi trước khi đẩy event để giữ khả năng replay có kiểm soát.",
        "Đối chiếu DLQ, replay và log với yêu cầu không làm mất hoặc làm lộ PII.",
        "Kiểm tra event mới không khôi phục PII sau khi record đã REDACTED.",
        "Thêm queue vào một luồng nghiệp vụ không cần phản hồi đồng bộ.",
        "Tạo publisher/consumer hoặc Lambda xử lý message.",
        "Xuất dữ liệu mẫu vào S3, catalog Glue và query Athena.",
        "Bật CloudWatch/X-Ray; kiểm tra duplicate/error và cleanup dữ liệu thử."
      ],
      "takeaways": [
        "Retry/replay cần đi cùng idempotency và privacy fence; nếu không, lỗi pipeline có thể làm PII quay lại.",
        "Event-driven architecture giảm coupling và xử lý tải không đều.",
        "Data pipeline nên được thiết kế sớm nhưng không làm chậm transaction path."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 54,
      "week": 11,
      "title": "Security, observability, IaC và cost review",
      "date": "",
      "track": "Capstone",
      "services": [
        "IAM",
        "S3",
        "DynamoDB",
        "AWS Backup",
        "CloudFormation",
        "KMS",
        "WAF",
        "Lambda",
        "Cognito",
        "SAM",
        "Glue",
        "Athena",
        "PII"
      ],
      "labs": [
        {
          "title": "CloudFormation",
          "url": "https://000037.awsfcaj.com/"
        },
        {
          "title": "KMS",
          "url": "https://000033.awsfcaj.com/"
        },
        {
          "title": "WAF",
          "url": "https://000026.awsfcaj.com/"
        },
        {
          "title": "AWS Backup",
          "url": "https://000013.awsfcaj.com/"
        },
        {
          "title": "Budgets",
          "url": "https://000007.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "IaC bằng CloudFormation/SAM; least privilege cho Cognito/API/Lambda/DynamoDB/S3/Glue.",
        "Encryption, WAF, backup/restore, logs/alarms và cost controls."
      ],
      "practice": [
        "Cập nhật BaseStack với KMS CMK, S3 Block Public Access, SSL bắt buộc, versioning và lifecycle.",
        "Viết IAM Role Matrix cho BI, CSKH, Lambda, Athena và Admin.",
        "Tạo scripts/scan_pii.py, scripts/redact_order.py và migration redaction.",
        "Rà log Processor và bỏ việc ghi nguyên order payload.",
        "Chuyển phần chính capstone sang template IaC hoặc viết template backend.",
        "Kiểm tra S3 Block Public Access, KMS, IAM policy và WAF rule.",
        "Tạo dashboard/alarm cho error rate, latency, Lambda duration và queue depth.",
        "Thử backup/restore, kiểm tra tag/budget và xóa tài nguyên tạm."
      ],
      "takeaways": [
        "IaC, IAM, logs, cost và data retention phải được review cùng nhau trước khi deploy.",
        "Production readiness là tổng hợp của bảo mật, quan sát, phục hồi, tự động hóa và chi phí.",
        "IaC/checklist chứng minh hệ thống có thể tái triển khai chứ không chỉ chạy một lần trên Console."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 55,
      "week": 11,
      "title": "Demo, đánh giá và báo cáo cuối kỳ",
      "date": "",
      "track": "Capstone",
      "services": [
        "AWS Account",
        "IAM",
        "DynamoDB",
        "Iceberg",
        "LocalStack",
        "Trino",
        "PII",
        "CDK"
      ],
      "labs": [
        {
          "title": "FCJ Workforce Program",
          "url": "https://cloudjourney.awsfcaj.com/8-fcjworkforce/"
        },
        {
          "title": "Highly Available Web Application",
          "url": "https://000101.awsfcaj.com/"
        },
        {
          "title": "Serverless Bookstore",
          "url": "https://000078.awsfcaj.com/"
        },
        {
          "title": "Data Lake",
          "url": "https://000035.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Case study gồm vấn đề, kiến trúc, demo, quyết định, metric, hạn chế và bài học.",
        "Liên hệ project với serverless, database, CI/CD, security, monitoring, cost và analytics.",
        "Phân biệt phần đã triển khai với phần mới dừng ở thiết kế/đọc lab."
      ],
      "practice": [
        "Chạy cdk synth, BI verification, PII scan, fixture validation và redaction trên LocalStack/Trino.",
        "Xác nhận DynamoDB và Iceberg cùng chuyển PII thành REDACTED.",
        "Kiểm tra chạy redaction lần hai cho kết quả already-redacted; full test đạt 92/92.",
        "Ghi rõ trong báo cáo phần đã kiểm thử local và phần còn cần kiểm tra trên AWS account thật.",
        "Demo đăng nhập, gọi API, tạo dữ liệu, xử lý event và xem dashboard.",
        "Trình bày architecture/data-flow diagram, IAM/security model và backup plan.",
        "Ghi metrics: latency, error rate, số bản ghi, query scan/cost và pipeline runtime.",
        "Viết báo cáo, đính link lab/screenshots/logs cần thiết và cleanup toàn bộ tài nguyên không dùng."
      ],
      "takeaways": [
        "Demo compliance cần có output, test result và giới hạn môi trường; không chỉ có sơ đồ kiến trúc.",
        "Hoàn thành lộ trình không chỉ là xong số lượng lab; cần giải thích và bảo vệ quyết định kỹ thuật.",
        "Portfolio tốt nên thể hiện hệ thống secure, observable, repeatable, scalable và cost-aware."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 56,
      "week": 12,
      "title": "Rà soát branch và Pull Request",
      "date": "",
      "track": "Member 4 — Security & Data Governance",
      "services": [
        "CloudFormation",
        "Iceberg",
        "CDK"
      ],
      "labs": [
        {
          "title": "CI/CD Pipeline",
          "url": "https://000017.awsfcaj.com/"
        },
        {
          "title": "CloudFormation",
          "url": "https://000037.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Branch, commit, Pull Request, review và rollback trong quy trình CI/CD.",
        "CloudFormation/CDK template là nguồn mô tả để review thay đổi hạ tầng."
      ],
      "practice": [
        "Kiểm tra branch Member 4 được tạo từ origin/develop mới nhất.",
        "Đọc diff và phân loại file riêng của Security với các shared contract của Processor/Iceberg.",
        "Chuẩn bị PR vào develop, không merge trực tiếp."
      ],
      "takeaways": [
        "PR là bước kiểm soát thay đổi; thay đổi cross-module cần đúng reviewer."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 57,
      "week": 12,
      "title": "Kiểm thử tích hợp và bằng chứng",
      "date": "",
      "track": "Member 4 — Security & Data Governance",
      "services": [
        "IAM",
        "CloudWatch",
        "PII",
        "CDK"
      ],
      "labs": [
        {
          "title": "Data Lake on AWS",
          "url": "https://000035.awsfcaj.com/"
        },
        {
          "title": "CloudWatch Workshop",
          "url": "https://000008.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Verification evidence, log, metrics và kết quả query trong quy trình bàn giao.",
        "Phân biệt kiểm thử local với kiểm thử trên AWS thật."
      ],
      "practice": [
        "Lưu kết quả CDK synth và lifecycle template.",
        "Lưu output masking, redaction, PII scan và full test suite.",
        "Ghi rõ IAM AccessDenied và CloudWatch audit trên AWS thật chưa được thực hiện nếu chưa deploy."
      ],
      "takeaways": [
        "Báo cáo phải trung thực về môi trường kiểm thử và giới hạn của local emulator."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 58,
      "week": 12,
      "title": "Security review và rollback",
      "date": "",
      "track": "Member 4 — Security & Data Governance",
      "services": [
        "IAM",
        "AWS Budgets",
        "CloudFormation",
        "KMS",
        "PII"
      ],
      "labs": [
        {
          "title": "KMS",
          "url": "https://000033.awsfcaj.com/"
        },
        {
          "title": "CloudFormation",
          "url": "https://000037.awsfcaj.com/"
        },
        {
          "title": "AWS Budgets",
          "url": "https://000007.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "KMS key policy, CloudFormation update/rollback và cost guardrail.",
        "Migration schema khác với rollback code; không xóa metadata compliance tùy tiện."
      ],
      "practice": [
        "Rà soát Raw lifecycle, KMS scope, IAM matrix, redaction schema và log hygiene.",
        "Xác nhận rollback không khôi phục PII đã được REDACTED.",
        "Kiểm tra PR description theo template What/Why/How/Impact/Verification/Rollback."
      ],
      "takeaways": [
        "Rollback ứng dụng không được làm mất trạng thái bảo vệ dữ liệu."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 59,
      "week": 12,
      "title": "Bàn giao data lineage và vận hành",
      "date": "",
      "track": "Member 4 — Security & Data Governance",
      "services": [
        "IAM",
        "CloudWatch",
        "Docker"
      ],
      "labs": [
        {
          "title": "Data Lake on AWS",
          "url": "https://000035.awsfcaj.com/"
        },
        {
          "title": "CloudWatch Workshop",
          "url": "https://000008.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Lineage, retention, logs, alarms và runbook trong vận hành data platform.",
        "Cách xác định bước nào cần restore/replay và bước nào cần phê duyệt compliance."
      ],
      "practice": [
        "Bàn giao IAM Role Matrix, ADR 006, runbook, migration và script kiểm thử.",
        "Ghi quy trình redaction dry-run/--apply, kiểm tra idempotency và kiểm tra masked output.",
        "Dừng Docker sau kiểm thử bằng docker compose down; chỉ dùng down -v khi chấp nhận xóa dữ liệu volume local."
      ],
      "takeaways": [
        "Bàn giao tốt phải bao gồm quyền, dữ liệu, vận hành, cleanup và bằng chứng."
      ],
      "cleanup": [],
      "status": "planned"
    },
    {
      "id": 60,
      "week": 12,
      "title": "Tổng kết capstone và phần Member 4",
      "date": "",
      "track": "Member 4 — Security & Data Governance",
      "services": [
        "IAM",
        "S3",
        "DynamoDB",
        "CloudWatch",
        "KMS",
        "Iceberg",
        "PII",
        "CDK"
      ],
      "labs": [
        {
          "title": "FCJ Workforce Program",
          "url": "https://cloudjourney.awsfcaj.com/8-fcjworkforce/"
        },
        {
          "title": "Highly Available Web Application",
          "url": "https://000101.awsfcaj.com/"
        },
        {
          "title": "Data Lake",
          "url": "https://000035.awsfcaj.com/"
        }
      ],
      "knowledge": [
        "Đánh giá project theo security, reliability, performance, cost và operations.",
        "Cách trình bày phần đã triển khai, phần đã kiểm thử và phần còn chờ staging AWS."
      ],
      "practice": [
        "Trình bày deliverables Member 4: KMS/S3 Lifecycle, masking, IAM Role Matrix, redaction, PII scan và log hygiene.",
        "Báo cáo kết quả: CDK synth pass, BI/privacy pass, redaction DynamoDB/Iceberg pass, 92/92 tests pass.",
        "Nêu rõ phần chưa xác minh trên AWS thật: IAM negative test, CloudWatch audit và production deployment."
      ],
      "takeaways": [
        "Member 4 biến yêu cầu “đúng người xem đúng mức, dữ liệu an toàn và có thể audit” thành code, policy contract, test và tài liệu bàn giao."
      ],
      "cleanup": [],
      "status": "planned"
    }
  ],
  "services": [
    "ALB",
    "API Gateway",
    "AWS Account",
    "AWS Backup",
    "AWS Budgets",
    "AWS CLI",
    "AppSync",
    "Athena",
    "Auto Scaling",
    "Billing",
    "CDK",
    "CloudFormation",
    "CloudFront",
    "CloudShell",
    "CloudWatch",
    "CodePipeline",
    "Cognito",
    "Data Governance",
    "DataBrew",
    "Docker",
    "DynamoDB",
    "EBS",
    "EC2",
    "ECR",
    "ECS",
    "EKS",
    "EMR",
    "Elastic Disaster Recovery",
    "Fargate",
    "Glue",
    "IAM",
    "Iceberg",
    "KMS",
    "Kinesis",
    "Lambda",
    "LocalStack",
    "MinIO",
    "PII",
    "QuickSight",
    "RDS",
    "Redshift",
    "Route 53",
    "S3",
    "S3 Data Lake",
    "SAM",
    "SNS",
    "SQS",
    "Session Manager",
    "Step Functions",
    "Systems Manager",
    "Transit Gateway",
    "Trino",
    "VPC",
    "VPC Peering",
    "VPN",
    "WAF",
    "X-Ray"
  ],
  "checklist": [
    {
      "title": "AWS cơ bản",
      "items": [
        "Account, root user, MFA và AWS Budgets.",
        "IAM user/group/role, policy JSON và least privilege.",
        "AWS CLI, profiles và CloudShell.",
        "VPC, subnet, route table, SG, NACL, Internet/NAT Gateway.",
        "EC2, S3, RDS, DynamoDB, Auto Scaling và CloudWatch."
      ]
    },
    {
      "title": "Backend Cloud",
      "items": [
        "Lambda xử lý event.",
        "API Gateway, Lambda, DynamoDB và S3.",
        "Cognito bảo vệ API.",
        "SQS/SNS xử lý bất đồng bộ.",
        "SAM/CloudFormation triển khai.",
        "CloudWatch/X-Ray monitoring."
      ]
    },
    {
      "title": "Solutions Architect",
      "items": [
        "Web application HA trên nhiều AZ.",
        "Route 53, CloudFront, VPC Peering và Transit Gateway.",
        "Backup/restore, RPO/RTO.",
        "KMS, WAF, IAM conditions và Session Manager.",
        "Đánh đổi ECS/Fargate với EKS.",
        "Phân tích security, reliability, performance và cost."
      ]
    },
    {
      "title": "Data Engineer",
      "items": [
        "S3 Data Lake với raw/curated data.",
        "Glue Catalog/crawler và ETL.",
        "Athena trên S3.",
        "Partition, format và bytes scanned.",
        "QuickSight dataset/analysis/dashboard.",
        "DynamoDB theo access pattern."
      ]
    }
  ],
  "capstone": {
    "title": "Capstone tích hợp bốn định hướng",
    "days": [
      51,
      52,
      53,
      54,
      55
    ],
    "sections": [
      {
        "title": "Problem statement",
        "body": "Bookstore/order management có dashboard doanh thu, nối transactional backend với data platform."
      },
      {
        "title": "Architecture",
        "body": "Frontend → CloudFront/S3 → API Gateway → Cognito → Lambda → DynamoDB/S3."
      },
      {
        "title": "User flow",
        "body": "Đăng nhập, gọi API, tạo dữ liệu, xử lý event và xem dashboard."
      },
      {
        "title": "Data flow",
        "body": "Transaction/event → SQS/SNS → S3 raw → Glue → Athena → QuickSight."
      },
      {
        "title": "Security",
        "body": "Least privilege, encryption, WAF, Block Public Access, backup/restore và cost controls."
      }
    ]
  },
  "member4": {
    "title": "Member 4 — Security & Data Governance",
    "days": [
      56,
      57,
      58,
      59,
      60
    ],
    "sections": [
      {
        "title": "Phạm vi",
        "body": "KMS/S3 Lifecycle, masking, IAM Role Matrix, redaction, PII scan, log hygiene, testing và handover."
      },
      {
        "title": "Evidence",
        "body": "CDK synth, BI/privacy verification, redaction trên DynamoDB/Iceberg và full test suite."
      },
      {
        "title": "Giới hạn kiểm thử",
        "body": "Phân biệt bằng chứng local với các kiểm tra còn cần thực hiện trên AWS account thật."
      }
    ]
  },
  "links": [
    {
      "title": "Trang chính",
      "url": "https://cloudjourney.awsfcaj.com/"
    },
    {
      "title": "Explore AWS Services",
      "url": "https://cloudjourney.awsfcaj.com/1-explore/"
    },
    {
      "title": "Migrate to AWS",
      "url": "https://cloudjourney.awsfcaj.com/2-migrate/"
    },
    {
      "title": "Optimizing the System",
      "url": "https://cloudjourney.awsfcaj.com/3-optimize/"
    },
    {
      "title": "Modernize the Application",
      "url": "https://cloudjourney.awsfcaj.com/4-modernize/"
    },
    {
      "title": "Container Services",
      "url": "https://cloudjourney.awsfcaj.com/5-container/"
    },
    {
      "title": "Data & Analytics",
      "url": "https://cloudjourney.awsfcaj.com/6-dataandanalytic/"
    },
    {
      "title": "AI/ML Services",
      "url": "https://cloudjourney.awsfcaj.com/7-aimlservice/"
    },
    {
      "title": "FCJ Workforce Program",
      "url": "https://cloudjourney.awsfcaj.com/8-fcjworkforce/"
    }
  ]
};
