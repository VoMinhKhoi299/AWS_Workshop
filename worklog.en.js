import { worklog } from './data.js';

const weekTranslations = {
  1: { title: 'AWS Accounts, Costs, IAM, and CLI', description: 'From AWS accounts, root users, and the Console to the AWS CLI, profiles, and credentials.' },
  2: { title: 'VPC, EC2, IAM Roles, and S3', description: 'From VPCs and network segmentation to Amazon S3 and static websites.' },
  3: { title: 'RDS, DynamoDB, Auto Scaling, and CloudWatch', description: 'From Amazon RDS to dashboards and a review of the AWS foundations.' },
  4: { title: 'Solutions Architecture: DNS, CDN, Networking, and DR', description: 'From Route 53 and hybrid DNS to backup, restore, and disaster recovery.' },
  5: { title: 'Operations, IaC, and Security', description: 'From tags, Resource Groups, and governance to KMS, S3 security, and WAF.' },
  6: { title: 'Backend Cloud: Lambda, API Gateway, DynamoDB, and Cognito', description: 'From AWS Lambda and serverless fundamentals to AWS SAM and serverless IaC.' },
  7: { title: 'Advanced Backend Cloud: Messaging, Workflows, Monitoring, and CI/CD', description: 'From SQS, SNS, and asynchronous processing to CI/CD for serverless applications.' },
  8: { title: 'Containers and Application Deployment Architecture', description: 'From Docker images, containers, and registries to EKS, Kubernetes, and platform selection.' },
  9: { title: 'Data Engineering: Data Lakes, Glue, and Athena', description: 'From S3 data lake architecture to QuickSight dashboards.' },
  10: { title: 'Advanced Data Platforms, Cost and Performance, and DynamoDB Design', description: 'From the AWS Analytics ecosystem to completing the data pipeline and cleanup.' },
  11: { title: 'Integrated Capstone Across Four Focus Areas', description: 'From capstone design and architecture documentation to the final demo, assessment, and report.' },
  12: { title: 'Capstone Completion, Review, and Handover', description: 'From branch and pull request reviews to the capstone wrap-up and Member 4 deliverables.' }
};

const dayTranslations = {
  1: {
    title: 'AWS Accounts, the Root User, and the Console',
    knowledge: [
      'Distinguish between an AWS account, the root user, IAM users, and the AWS Management Console.',
      'Understand Regions, Free Tier and credits, service quotas, and account-owner responsibilities.',
      'Secure the root user with MFA or a passkey, and identify tasks that require root-user access.'
    ],
    practice: [
      'Create or verify an AWS account using the lab, then enable MFA or a passkey for the root user.',
      'Choose a learning Region and explore the Console, Billing, and Resource Explorer.',
      'Record the Region, start date, and intended services. Never record secrets.'
    ],
    takeaways: [
      'Reserve the root user for account-level administration; use an IAM identity for day-to-day work.',
      'Secure the account and establish cost controls before deploying workloads.'
    ]
  },
  2: {
    title: 'AWS Budgets and Cost Controls',
    knowledge: [
      'Learn about Cost Budgets, Usage Budgets, Reserved Instance Budgets, and Savings Plans Budgets.',
      'Set alerts for actual or forecasted spending, then establish, monitor, and adjust targets.'
    ],
    practice: [
      'Create a cost budget based on a personal learning budget.',
      'Set email alerts at approximately 80% and 100%, then create an EC2 or service usage budget.',
      'Verify the notifications and note how to remove the budget and any test resources.'
    ],
    takeaways: [
      'Budgets primarily send alerts; they do not automatically prevent every charge.',
      'Cost management is a design requirement, not a task to leave until the end.'
    ]
  },
  3: {
    title: 'IAM Users, Groups, and Policies',
    knowledge: [
      'Understand the difference between authentication and authorization.',
      'Review IAM users, groups, roles, and JSON policies with Effect, Action, Resource, and Condition.',
      'Apply the principle of least privilege.'
    ],
    practice: [
      'Create an IAM group for a learning role, then create an IAM user and add it to the group.',
      'Attach a restricted policy and test both allowed and denied actions.',
      'Remove test users and policies, or document why any should remain.'
    ],
    takeaways: [
      'Groups provide more centralized permission management than assigning policies to each user.',
      'A policy that works is not necessarily safe; review both its Actions and Resources.'
    ]
  },
  4: {
    title: 'IAM Roles and Role Switching',
    knowledge: [
      'Compare permissions assigned to users with permissions assigned to roles.',
      'A trust policy controls who can assume a role; a permissions policy controls what the role can do.',
      'Temporary credentials are safer than long-lived access keys in many situations.'
    ],
    practice: [
      'Create an IAM role with an appropriate trust relationship and a least-privilege permissions policy.',
      'Switch roles from an authorized user.',
      'Verify permissions before and after assuming the role, then clean up.'
    ],
    takeaways: [
      'Roles are a core mechanism for EC2, Lambda, and other AWS services to access services securely.',
      'Prefer roles and temporary credentials when designing an architecture.'
    ]
  },
  5: {
    title: 'AWS CLI, Profiles, and Credentials',
    knowledge: [
      'The AWS CLI calls AWS APIs directly and is useful for automation and repeatable tasks.',
      'Review aws configure settings: Access Key ID, Secret Access Key, Region, and output format.',
      'Learn about named profiles, --profile, AWS_PROFILE, and the config and credentials files.'
    ],
    practice: [
      'Install the AWS CLI or use AWS CloudShell.',
      'Configure a profile and run aws sts get-caller-identity.',
      'Try read-only S3, IAM, or EC2 commands with --profile. Never commit credentials.'
    ],
    takeaways: [
      'The Console is easy to explore; the CLI is easier to repeat and automate.',
      'Profiles help prevent commands from running against the wrong account or Region.'
    ]
  },
  6: {
    title: 'VPCs and Network Segmentation',
    knowledge: [
      'Understand VPCs, Regions, Availability Zones, CIDR blocks, public and private subnets, and route tables.',
      'Review Internet Gateways, NAT Gateways, Security Groups, and Network ACLs.',
      'Security Groups are stateful, while network ACLs are stateless; network segmentation supports security.'
    ],
    practice: [
      'Review the architecture diagram and trace the path of a request.',
      'Identify public and private subnets, route tables, and firewall rules.',
      'Plan CIDR ranges and Availability Zones before deployment, and note components that may incur charges.'
    ],
    takeaways: [
      'A VPC is not a flat network; subnets and routes determine reachability and isolation.',
      'Design network flows before creating workloads.'
    ]
  },
  7: {
    title: 'Deploying a VPC and Site-to-Site VPN',
    knowledge: [
      'Build a VPC, subnets, routes, firewalls, and hybrid connectivity.',
      'A Site-to-Site VPN encrypts traffic between on-premises networks and AWS.',
      'Review Multi-AZ deployments, VPC Flow Logs, and Session Manager in production-ready designs.'
    ],
    practice: [
      'Deploy a VPC using the lab or its template.',
      'Create subnets, route tables, Internet or NAT Gateways, and Security Groups.',
      'Review Customer Gateway, Virtual Private Gateway or Transit Gateway, and tunnel configuration.',
      'Verify routes and connectivity, then remove the VPN and NAT Gateway if they were only used for practice.'
    ],
    takeaways: [
      'Hybrid connectivity depends on correct IP ranges, routes, firewalls, and encryption working together.',
      'Multi-AZ improves availability but must be balanced against cost.'
    ]
  },
  8: {
    title: 'EC2 and a Sample Application',
    knowledge: [
      'Review instances, AMIs, instance types, EBS, key pairs, and Security Groups.',
      'Understand the pending, running, stopped, and terminated lifecycle states.',
      'Deploy the AWS User Management sample application on Amazon Linux or Windows Server.'
    ],
    practice: [
      'Launch an EC2 instance in an appropriate subnet and connect to Linux or Windows as directed by the lab.',
      'Install and run the AWS User Management CRUD application.',
      'Verify the required access ports, then stop or terminate the instance after the lab.'
    ],
    takeaways: [
      'EC2 offers extensive control, but you remain responsible for the OS, patching, scaling, and security.',
      'Open only required ports; avoid SSH or RDP access from 0.0.0.0/0 in real environments.'
    ]
  },
  9: {
    title: 'EC2 IAM Roles and Session Manager',
    knowledge: [
      'An instance profile attaches an IAM role to EC2.',
      'Applications can use a role to access S3 or DynamoDB instead of storing access keys on the instance.',
      'Session Manager provides EC2 access without inbound SSH or RDP.'
    ],
    practice: [
      'Create a least-privilege role and attach it to an EC2 instance.',
      'Verify that the instance can call an AWS service with the assigned permissions.',
      'Connect with Session Manager and review session logs or command history.',
      'Revoke permissions or remove the test instance.'
    ],
    takeaways: [
      'Instance roles and Session Manager reduce secrets exposure and the attack surface.',
      'Server administration does not have to rely on a public IP address.'
    ]
  },
  10: {
    title: 'Amazon S3 and Static Websites',
    knowledge: [
      'Review S3 buckets, objects, keys, metadata, and storage classes.',
      'Common use cases include websites, backups, applications, and data lakes.',
      'Understand bucket policies, Block Public Access, ACLs, versioning, and encryption.',
      'S3 static website hosting is useful for learning; production sites should consider Amplify or CloudFront with HTTPS.'
    ],
    practice: [
      'Create a unique bucket in the learning Region and upload HTML, CSS, and JavaScript files.',
      'Configure static website hosting as directed by the lab, then verify policies and access.',
      'Enable encryption or versioning where appropriate, then remove the bucket and its objects.'
    ],
    takeaways: [
      'S3 separates storage from compute and is a foundation for data lakes.',
      'Public access should be intentional, not a quick fix for an access problem.'
    ]
  },
  11: {
    title: 'Amazon RDS',
    knowledge: [
      'RDS is a managed relational database service for structured data and OLTP workloads.',
      'Review Aurora, MySQL, MariaDB, Oracle, SQL Server, and PostgreSQL, as well as DB subnet groups, endpoints, and ports.',
      'Understand automated backups, snapshots, Multi-AZ deployments, read replicas, encryption, and SSL/TLS.'
    ],
    practice: [
      'Create a DB subnet group and an RDS instance following the lab.',
      'Choose an engine, storage, and backup configuration, then connect a client or EC2 instance to the endpoint.',
      'Verify a snapshot or backup, then remove the test instance.'
    ],
    takeaways: [
      'Managed services reduce operational work, but you are still responsible for configuration choices and security.',
      'Place databases in private subnets and allow connections to the database port only from the application tier.'
    ]
  },
  12: {
    title: 'DynamoDB and NoSQL Data Modeling',
    knowledge: [
      'DynamoDB is a key-value and document database designed for single-digit millisecond latency.',
      'Review partition keys, sort keys, items, attributes, and indexes.',
      'NoSQL data modeling starts with access patterns rather than a relational schema.'
    ],
    practice: [
      'Create a table, choose its keys, and add sample items.',
      'Run PutItem, GetItem, Query, and Scan operations in the Console or CLI.',
      'Model data for books, users, or orders; review capacity mode, TTL, and indexes where relevant.',
      'Delete the table when finished.'
    ],
    takeaways: [
      'Define access patterns before creating a DynamoDB table.',
      'Querying by key is more efficient than scanning an entire table.'
    ]
  },
  13: {
    title: 'Auto Scaling and Load Balancers',
    knowledge: [
      'Review launch templates, AMIs, target groups, ALBs, and Auto Scaling groups.',
      'Understand minimum, desired, and maximum capacity, health checks, and scaling policies.'
    ],
    practice: [
      'Reuse the EC2 application from Day 8 as the workload.',
      'Create a launch template, target group, ALB, and Auto Scaling group across multiple Availability Zones.',
      'Check target health, adjust desired capacity, or generate a test load.',
      'Remove the ALB, Auto Scaling group, and EC2 resources.'
    ],
    takeaways: [
      'Auto Scaling replaces unhealthy instances and scales with demand using a consistent template.',
      'Stateless workloads are a better fit for Auto Scaling groups.'
    ]
  },
  14: {
    title: 'CloudWatch Metrics, Logs, and Alarms',
    knowledge: [
      'Review metrics, Logs Insights, alarms, dashboards, and metric filters.',
      'The CloudWatch Agent collects detailed metrics and logs from EC2.',
      'SNS can send notifications when an alarm changes state.'
    ],
    practice: [
      'Install the CloudWatch Agent and inspect metrics, log groups, and log streams.',
      'Use Logs Insights to query logs.',
      'Create an error metric filter, an alarm, and an SNS notification.'
    ],
    takeaways: [
      'Monitoring should help answer whether a system is healthy, what failed, and who needs to know.',
      'Logs become useful when retention, querying, filtering, and alarms are configured.'
    ]
  },
  15: {
    title: 'Dashboards and AWS Foundations Review',
    knowledge: [
      'Dashboards should be built around KPIs and operational questions.',
      'Availability, scalability, durability, and performance are distinct concepts.',
      'EC2, ALB, Auto Scaling, RDS or S3, and CloudWatch work together in a web architecture.'
    ],
    practice: [
      'Create a dashboard for CPU, request count, latency, error rate, and target health.',
      'Generate a controlled load or error and observe the resulting metrics and alarms.',
      'Diagram a highly available web architecture, inventory remaining resources, and clean them up.'
    ],
    takeaways: [
      'A sound architecture includes request and data flows, observability, and a recovery plan.',
      'This review checks AWS foundation knowledge before moving deeper into Backend Cloud and Solutions Architecture.'
    ]
  },
  16: {
    title: 'Route 53 and Hybrid DNS',
    knowledge: [
      'Review DNS, hosted zones, records, resolvers, and TTLs.',
      'Understand public and private hosted zones and hybrid DNS between local or on-premises networks and a VPC.',
      'Learn about health checks and DNS-based failover.'
    ],
    practice: [
      'Create a record as directed by the lab and verify name resolution.',
      'Review the private and hybrid DNS diagram, including related routes and endpoints.',
      'Remove test hosted zones and records.'
    ],
    takeaways: [
      'DNS is an architectural component that decouples applications from IP addresses.',
      'Records, TTLs, and health checks directly affect failover behavior.'
    ]
  },
  17: {
    title: 'CloudFront and Edge Delivery',
    knowledge: [
      'Review distributions, origins, behaviors, cache policies, and viewer protocol policies.',
      'A CDN reduces latency; HTTPS, invalidations, and origin protection also matter.',
      'Lambda@Edge enables logic at the edge but has deployment constraints.'
    ],
    practice: [
      'Create a distribution with an S3 bucket or another origin.',
      'Configure HTTP-to-HTTPS redirection, cache behaviors, and an invalidation.',
      'Review or try Lambda@Edge if the account meets the prerequisites, then remove the distribution.'
    ],
    takeaways: [
      'An incorrect cache policy can serve stale data or expose information.',
      'CloudFront is both a performance layer and a potential security control.'
    ]
  },
  18: {
    title: 'VPC Peering',
    knowledge: [
      'Peering connects two VPCs over private IP addresses; their CIDR ranges must not overlap.',
      'Route tables must be updated on both sides.',
      'Security Groups, network ACLs, and cross-peer DNS settings still determine traffic flow.'
    ],
    practice: [
      'Create or use two VPCs following the lab.',
      'Update network ACLs, then create and accept a peering connection.',
      'Add routes on both sides, enable cross-peer DNS if needed, and test connectivity.',
      'Remove the peering connection after testing.'
    ],
    takeaways: [
      'Creating a peering connection is not enough; routes and firewalls determine whether traffic can flow.',
      'Planning CIDR ranges early helps avoid network redesign later.'
    ]
  },
  19: {
    title: 'Transit Gateway',
    knowledge: [
      'Review Transit Gateways, attachments, route tables, associations, and propagation.',
      'Compare full-mesh VPC Peering with a Transit Gateway hub-and-spoke design.',
      'Understand centralized network control and route segmentation.'
    ],
    practice: [
      'Build the topology using the lab infrastructure setup.',
      'Create attachments and routes between VPCs.',
      'Trace packet paths, review route propagation, and clean up after the lab.'
    ],
    takeaways: [
      'Choose a network service based on the number of VPCs, scalability, governance, and cost.',
      'Centralized networking works only when route ownership is clear.'
    ]
  },
  20: {
    title: 'Backup, Restore, and Disaster Recovery',
    knowledge: [
      'Review backup plans, rules, retention, recovery points, and restore testing.',
      'AWS Backup centrally protects services such as EBS, RDS, DynamoDB, and EFS.',
      'Backup and restore differ from continuous disaster recovery; understand RPO, RTO, and SNS notifications.'
    ],
    practice: [
      'Create a backup plan and assign resources using tags or another supported method.',
      'Create a backup, inspect its recovery point, and restore a test resource.',
      'Review the Elastic Disaster Recovery process and define RPO and RTO for a web application.',
      'Clean up test resources.'
    ],
    takeaways: [
      'A backup is useful only if it can be restored and the restore process is tested.',
      'Disaster recovery design starts with RPO and RTO requirements, not with a service name.'
    ]
  },
  21: {
    title: 'Tags, Resource Groups, and Governance',
    knowledge: [
      'Use tags for owner, environment, application, cost center, and data classification.',
      'Review Resource Groups, cost allocation, and tag-based automation.'
    ],
    practice: [
      'Apply a standard tag set to the resources currently in use.',
      'Create a Resource Group for a learning environment or application.',
      'Find untagged resources and adopt a consistent tagging convention for future labs.'
    ],
    takeaways: [
      'Tagging supports cost tracking, automation, and incident response.',
      'Workloads are difficult to operate when ownership and environment are unclear.'
    ]
  },
  22: {
    title: 'Systems Manager: Run Command, Patching, and Inventory',
    knowledge: [
      'Review managed nodes, Run Command, Patch Manager, Inventory, and Resource Groups.',
      'Systems Manager centralizes operational data and actions across multiple servers.',
      'Understand the SSM Agent, IAM instance profiles, and network connectivity requirements.'
    ],
    practice: [
      'Register an EC2 instance as a managed node.',
      'Use Run Command to execute commands on one or more machines.',
      'Review inventory and patch compliance, record outputs or errors, and clean up.'
    ],
    takeaways: [
      'Centralized administration reduces manual work and improves auditability.',
      'Reliable automation requires a clear resource scope, permissions, and logging.'
    ]
  },
  23: {
    title: 'Session Manager',
    knowledge: [
      'Use a Systems Manager shell session instead of public SSH or RDP.',
      'Review session logs, audit trails, and port forwarding.',
      'Private subnets may need VPC endpoints or another network path to Systems Manager services.'
    ],
    practice: [
      'Connect to an EC2 instance with Session Manager.',
      'Run OS or application checks and try port forwarding if appropriate.',
      'Review session logs and ensure the Security Group does not expose broad administrative access.'
    ],
    takeaways: [
      'Good security often comes from reducing the attack surface, not simply adding firewall rules.',
      'Session Manager enables auditable access to private instances.'
    ]
  },
  24: {
    title: 'Infrastructure as Code with CloudFormation',
    knowledge: [
      'Review templates, Resources, Parameters, Outputs, intrinsic functions, and the stack lifecycle.',
      'Understand drift, updates, rollbacks, and dependencies.',
      'CloudShell is a browser-based shell with the AWS CLI that uses the current IAM permissions.'
    ],
    practice: [
      'Use CloudShell to prepare a simple YAML template.',
      'Create a stack with an S3 bucket or network resource and use Parameters and Outputs.',
      'Update the stack, inspect a change set or rollback, and then delete it.'
    ],
    takeaways: [
      'IaC makes infrastructure reviewable, repeatable, and recoverable.',
      'Creating resources with code does not make them free; remember to clean them up.'
    ]
  },
  25: {
    title: 'KMS, S3 Security, and WAF',
    knowledge: [
      'Review KMS keys, key policies, encryption at rest, and CloudTrail.',
      'Understand S3 Block Public Access, bucket policies, and resource policies.',
      'Use WAF web ACLs and rules to protect applications and APIs.'
    ],
    practice: [
      'Create a KMS key or use the lab key, then configure S3 encryption.',
      'Verify who can use the key and who can read the object.',
      'Create a test WAF web ACL and rule, inspect metrics or logs, and clean up.'
    ],
    takeaways: [
      'Data security covers storage, transmission, and access.',
      'KMS, IAM, and resource policies work together.'
    ]
  },
  26: {
    title: 'AWS Lambda and Serverless Fundamentals',
    knowledge: [
      'Review functions, handlers, runtimes, events, execution roles, and timeouts.',
      'Serverless runs code in response to events without requiring direct server management.',
      'Lambda can start or stop EC2 instances to reduce costs; consider cold starts, idempotency, and logs.'
    ],
    practice: [
      'Create a Lambda function following the lab.',
      'Configure a least-privilege execution role for EC2 actions.',
      'Test a start/stop task or other automation, inspect CloudWatch Logs, and clean up.'
    ],
    takeaways: [
      'Lambda suits automation, event processing, and intermittently used API backends.',
      'Retries, idempotency, and permissions matter as much as the code.'
    ]
  },
  27: {
    title: 'Lambda Integrations with S3 and DynamoDB',
    knowledge: [
      'Review a serverless architecture using Lambda, S3, DynamoDB, and API Gateway.',
      'An S3 event can trigger Lambda, which can read from or write to DynamoDB using the AWS SDK.',
      'Understand execution roles, event payloads, error handling, and timeouts.'
    ],
    practice: [
      'Create a Lambda function triggered by an S3 event.',
      'Read an S3 object, write to or query DynamoDB, and process a sample event.',
      'Test the relevant CRUD flow, inspect logs, and clean up the bucket, table, and function.'
    ],
    takeaways: [
      'Serverless reduces infrastructure management but increases the need for clear event contracts and observability.',
      'S3 suits objects; DynamoDB suits metadata and transactional records.'
    ]
  },
  28: {
    title: 'API Gateway and Frontend API Calls',
    knowledge: [
      'Review resources, methods, integrations, deployment stages, and endpoints.',
      'Understand the frontend-to-API Gateway-to-Lambda-to-DynamoDB request flow.',
      'Learn about CORS, HTTP methods, status codes, and API contracts.'
    ],
    practice: [
      'Create an API Gateway API integrated with Lambda.',
      'Test the API with Postman and run the React frontend provided by the lab.',
      'Check CORS settings and error responses, then clean up the API, function, and table.'
    ],
    takeaways: [
      'A frontend should not contain credentials or connect directly to a database.',
      'An API contract should define inputs, outputs, errors, and authentication.'
    ]
  },
  29: {
    title: 'Cognito Authentication and Authorization',
    knowledge: [
      'A User Pool is a user directory; an Identity Pool provides AWS credentials for accessing resources.',
      'Review User Pool tokens, identity credentials, and authentication flows.',
      'User authentication is separate from authorization to access an API or resource.'
    ],
    practice: [
      'Create a User Pool, sign up, verify an email, sign in, and reset a password.',
      'Integrate a token with the frontend or API authorizer as required by the lab.',
      'Test allowed and denied access, then remove the User Pool if it is no longer needed.'
    ],
    takeaways: [
      'A successful sign-in does not mean a user is allowed to perform every action.',
      'Tokens, roles or groups, and API authorizers must reflect user responsibilities.'
    ]
  },
  30: {
    title: 'AWS SAM and Serverless IaC',
    knowledge: [
      'Review SAM shorthand syntax for functions, APIs, databases, and event sources.',
      'SAM transforms templates into CloudFormation.',
      'The lab covers preparation, frontend deployment, Lambda, API Gateway, Postman testing, and cleanup.'
    ],
    practice: [
      'Install or verify the SAM CLI, or use the lab environment.',
      'Write and deploy a YAML template for Lambda, API Gateway, and DynamoDB.',
      'Test the API with Postman and the frontend, inspect the CloudFormation stack, and clean up.'
    ],
    takeaways: [
      'SAM bridges backend development and infrastructure as code.',
      'Templates should account for parameters, secrets, logs, and rollback.'
    ]
  },
  31: {
    title: 'SQS, SNS, and Asynchronous Processing',
    knowledge: [
      'Review SQS queues, producers, consumers, visibility timeouts, and asynchronous processing.',
      'Understand SNS topics, publish-subscribe messaging, and decoupling.',
      'Trace an order flow: API → queue → SNS notification → administrator → DynamoDB.'
    ],
    practice: [
      'Create an SQS queue and an SNS topic.',
      'Create an API or Lambda function that queues an order and publishes a notification.',
      'Test the lab’s GET, POST, and DELETE operations, inspect pending or failed messages, and clean up.'
    ],
    takeaways: [
      'Queues absorb traffic spikes and decouple producers from consumers.',
      'Asynchronous systems need retries, duplicate handling, visibility timeouts, and a DLQ.'
    ]
  },
  32: {
    title: 'Workflow Orchestration with Step Functions',
    knowledge: [
      'Review state machines, states, transitions, input and output, and executions.',
      'Understand retries, catches, timeouts, and error handling in a workflow.',
      'Orchestration differs from choreography in event-driven architectures.'
    ],
    practice: [
      'Create a state machine and connect Lambda functions or other tasks.',
      'Run executions with valid input and input that triggers an error.',
      'Inspect execution history, try Retry and Catch behavior, and clean up.'
    ],
    takeaways: [
      'Clear workflows are easier to observe, retry, and change one step at a time.',
      'Avoid Step Functions for simple logic when its cost and complexity are not justified.'
    ]
  },
  33: {
    title: 'Serverless Monitoring with CloudWatch and X-Ray',
    knowledge: [
      'Review CloudWatch metrics, logs, alarms, and custom metrics for Lambda and APIs.',
      'X-Ray traces requests through API Gateway, Lambda, and downstream services; use trace maps for root-cause analysis.',
      'CloudTrail audits API activity, while CloudWatch and X-Ray provide monitoring and tracing.'
    ],
    practice: [
      'Enable monitoring for a serverless application.',
      'Review Lambda logs and metrics, then create an alarm for errors, throttling, or duration.',
      'Enable X-Ray, send a test request, and inspect the trace map.',
      'Identify bottlenecks or errors and remove instrumentation if needed.'
    ],
    takeaways: [
      'Serverless environments cannot be debugged by SSHing into a server; logs, metrics, and traces are the primary investigation tools.',
      'Dashboards should answer operational questions and support clear actions.'
    ]
  },
  34: {
    title: 'GraphQL and AWS AppSync',
    knowledge: [
      'Review GraphQL schemas, queries, mutations, and resolvers.',
      'AppSync provides a managed GraphQL API that can interact with DynamoDB.',
      'A REST endpoint defines fixed routes, while GraphQL lets clients request the data they need.'
    ],
    practice: [
      'Create an AppSync API and schema with a resolver connected to DynamoDB.',
      'Perform create, read, update, and delete operations in a GraphQL console or client.',
      'Verify authorization, then clean up the API and table.'
    ],
    takeaways: [
      'GraphQL is useful when clients need flexible data queries.',
      'Schemas and authorization must be carefully designed to prevent overly broad queries or data exposure.'
    ]
  },
  35: {
    title: 'CI/CD for Serverless Applications',
    knowledge: [
      'Review source, build, and deployment stages, along with their artifacts.',
      'Understand how CodePipeline, SAM or CloudFormation, and Lambda or APIs work together.',
      'Review rollback, approvals, logs, and least privilege for pipeline roles.'
    ],
    practice: [
      'Prepare source code and a repository following the lab.',
      'Create a pipeline with source, build, and deployment stages.',
      'Commit a small change, observe the pipeline, and verify the API after deployment.',
      'Inspect logs, try a rollback or redeployment of the previous version, and clean up.'
    ],
    takeaways: [
      'CI/CD controls changes; it is more than an automated Deploy button.',
      'A pipeline is itself a workload that requires security and logging.'
    ]
  },
  36: {
    title: 'Docker: Images, Containers, and Registries',
    knowledge: [
      'Review images, containers, Dockerfiles, port mappings, and environment variables.',
      'Understand how to build, run, and push an image, and the role of ECR.',
      'Images are immutable; persistent data belongs in an appropriate storage or database service.'
    ],
    practice: [
      'Package an application as a Docker image.',
      'Run it locally or on EC2, push the image to ECR, and run it from the registry.',
      'Connect the application to RDS as directed by the lab; never bake credentials into an image.',
      'Clean up test images and EC2 or RDS resources.'
    ],
    takeaways: [
      'Containers standardize how applications are packaged and run.',
      'Images should be small, reproducible, and free of secrets.'
    ]
  },
  37: {
    title: 'Amazon ECS',
    knowledge: [
      'Review ECS clusters, task definitions, tasks, services, and container definitions.',
      'Compare ECS on EC2 with Fargate, and review ALBs, target groups, and service health.',
      'Understand desired count, health checks, and deployments.'
    ],
    practice: [
      'Create an ECS cluster and a task definition that references an ECR image.',
      'Create a service, configure networking, and add an ALB.',
      'Check tasks, target health, logs, and access; scale the service and then clean up.'
    ],
    takeaways: [
      'ECS separates the container lifecycle from the host.',
      'A task definition is a key configuration unit for reproducible deployments.'
    ]
  },
  38: {
    title: 'ECS/Fargate and Containerizing a Monolith',
    knowledge: [
      'Fargate runs containers without requiring you to manage EC2 worker nodes.',
      'Monolith migration involves service boundaries, configuration, storage, networking, and observability.',
      'Review task roles, execution roles, and container networking.'
    ],
    practice: [
      'Review the lab architecture and identify which parts of the monolith are containerized.',
      'Deploy a Fargate task or service and configure environment variables and a task role.',
      'Check health, logs, and scaling, then remove the Fargate service.'
    ],
    takeaways: [
      'Containerizing an application does not automatically turn a monolith into microservices.',
      'Split services around bounded contexts and independent scaling or deployment needs.'
    ]
  },
  39: {
    title: 'CI/CD for ECS',
    knowledge: [
      'Understand the flow: source → build image → push to ECR → deploy to ECS.',
      'Review image tags, artifacts, task definition revisions, and service deployments.',
      'Understand rolling deployments, health checks, and continuous monitoring.'
    ],
    practice: [
      'Configure a pipeline or build process for a containerized application.',
      'Make a small code change, build a new image, and update the task definition.',
      'Monitor the ECS deployment, target health, and logs; investigate pipeline failures and clean up.'
    ],
    takeaways: [
      'Container CI/CD must track code, image, and task definition versions.',
      'Health checks are essential to safe automated deployments.'
    ]
  },
  40: {
    title: 'EKS, Kubernetes, and Platform Selection',
    knowledge: [
      'Review Kubernetes clusters, control planes, nodes, pods, deployments, and services.',
      'Understand the EKS managed control plane, IAM and networking, and Kubernetes CI/CD.',
      'Compare ECS or Fargate with EKS in terms of control, complexity, and operational skills.'
    ],
    practice: [
      'Review or complete the Getting Started lab if account quotas allow.',
      'Deploy a sample workload, expose a service, and inspect pods, deployments, services, and logs.',
      'Review the EKS CI/CD material; if quotas are insufficient, complete the exercise with manifests and pipeline design.'
    ],
    takeaways: [
      'EKS is powerful but has a steeper learning curve and higher operational overhead than ECS.',
      'Choose a platform based on the workload and the team’s capabilities.'
    ]
  },
  41: {
    title: 'S3 Data Lake Architecture',
    knowledge: [
      'A data lake stores raw, semi-structured, and processed data on S3.',
      'Review raw or landing, processed or curated, and analytics or serving zones.',
      'Understand the Data Catalog, schema discovery, partitioning, and data governance.'
    ],
    practice: [
      'Classify GHN data into Raw, Bronze, Silver, and Gold layers.',
      'Identify that Raw, Bronze, and Silver may contain PII; Gold and BI layers must exclude or mask it.',
      'Compare retention, encryption, and access controls with the project’s ADR 006.',
      'Review the lab architecture diagram.',
      'Create buckets or prefixes for raw and processed data.',
      'Prepare sample streaming, music, or device data.',
      'Record the owner, format, partitioning, and retention, and enable encryption.'
    ],
    takeaways: [
      'Build governance into prefix, schema, and lifecycle design from the start; do not wait until dashboard development to address PII.',
      'A data lake is more than a large bucket; it needs a catalog, governance, suitable formats, and lifecycle controls.',
      'Separating raw and processed data supports reprocessing and source verification.'
    ]
  },
  42: {
    title: 'Ingestion and the Glue Data Catalog',
    knowledge: [
      'Review data preparation, ingestion, crawlers, and catalogs.',
      'The Glue Data Catalog stores metadata so Athena and Glue can locate data and understand its schema.',
      'Check data quality, including schema, nulls, duplicates, timestamps, and naming.'
    ],
    practice: [
      'Compare the orders schema with its data contract and classify to_name, to_phone, and to_address as PII.',
      'Verify that Gold KPIs contain no PII columns.',
      'Trace lineage from GHN payloads to Iceberg tables and masked views to identify where access controls are needed.',
      'Upload sample data to an S3 raw prefix.',
      'Create a Glue database and crawler, run the crawler, and inspect the resulting table and schema.',
      'Fix schema or partitioning issues and record lineage from files to tables.'
    ],
    takeaways: [
      'A catalog and data contract identify sensitive fields, their locations, and the layers where they may appear.',
      'A catalog makes object storage discoverable and queryable.',
      'Crawlers are convenient, but their schema results and costs still need review.'
    ]
  },
  43: {
    title: 'Glue ETL and Data Transformation',
    knowledge: [
      'Review ETL and ELT, Glue Jobs, Spark, DataBrew, and Glue Studio.',
      'Transformations can clean data, change types, remove duplicates, standardize fields, and write curated data.',
      'Understand batch processing and the basics of streaming with Kinesis.'
    ],
    practice: [
      'Verify that transformations do not introduce PII into Gold tables.',
      'Identify PII that must remain in Silver for business use and ensure it is protected from unauthorized access.',
      'Record the requirement not to log raw payloads containing names, phone numbers, or addresses.',
      'Create a Glue job or pipeline following the lab.',
      'Read raw data, transform it, write curated output, inspect logs, and verify the output schema.',
      'Test a controlled data error, fix the job, and run it again.'
    ],
    takeaways: [
      'Data quality includes more than types and duplicates; it also covers data classification and controlling how PII moves through a pipeline.',
      'Validate data quality before using pipeline output for reporting.',
      'ETL jobs need logging, retries, and traceable outputs.'
    ]
  },
  44: {
    title: 'Athena and SQL on S3',
    knowledge: [
      'Athena queries data in S3 with SQL and does not require a database server.',
      'Review workgroups, query result locations, and S3 permissions.',
      'Use partition pruning, columnar formats, and scan limits to control costs.'
    ],
    practice: [
      'Verify that orders_masked exposes masked names and phone numbers and does not include to_address in BI.',
      'Confirm BI queries use orders_masked or delivery_kpis rather than raw orders tables.',
      'Compare query result locations and read permissions with the IAM Role Matrix.',
      'Run SELECT, WHERE, GROUP BY, and JOIN queries against Glue Catalog tables.',
      'Create a table or partition, compare bytes scanned, and save results to S3.',
      'Review query runtime and scan costs, then remove unneeded results and test resources.'
    ],
    takeaways: [
      'Athena’s ability to query data does not mean every role should query every table; workgroups, IAM, and views must work together.',
      'Athena charges by data scanned, so even a valid query can be expensive if it scans the entire dataset.',
      'Partitioning, Parquet, and selecting only required columns are important optimizations.'
    ]
  },
  45: {
    title: 'QuickSight Dashboards',
    knowledge: [
      'Review data sources, datasets, analyses, visuals, and dashboards.',
      'A dataset defines the source and data preparation; a dashboard is a published, view-only analysis.',
      'Understand filters, parameters, controls, sort order, and interactivity.'
    ],
    practice: [
      'Verify that dashboards and KPIs use only Gold data and orders_masked.',
      'Run a privacy check to confirm BI output contains no unmasked 10-digit phone numbers.',
      'Record the limitation: local checks do not replace testing Analyst permissions in a real AWS account.',
      'Connect QuickSight to an Athena or S3 dataset.',
      'Create an analysis, KPI visuals, filters or controls, and an interactive dashboard.',
      'Share it only within an appropriate scope, then remove unneeded analyses, datasets, or account resources.'
    ],
    takeaways: [
      'A secure dashboard requires checks on both its data sources and displayed output.',
      'A data pipeline creates value when its results help business users take action.',
      'Start dashboard design with KPIs and questions, not with the number of charts.'
    ]
  },
  46: {
    title: 'The AWS Analytics Ecosystem',
    knowledge: [
      'Review the roles of S3, Glue, Athena, Kinesis, EMR, QuickSight, Lambda, and Redshift.',
      'Compare batch and streaming, ETL, data warehouses, and BI.',
      'Trace the flow from ingestion to storage, transformation, analysis, and visualization.'
    ],
    practice: [
      'Compare the S3 → Iceberg/Athena → QuickSight flow with the PII protection layers.',
      'Identify Member 4 responsibilities: encryption and lifecycle, masked views, IAM boundaries, and redaction.',
      'Record which checks run in the local harness and which require an AWS account.',
      'Review the architecture diagram and map use cases, inputs, services, outputs, and scale.',
      'Choose a batch flow from S3 to Glue, Athena, and QuickSight.',
      'Sketch a real-time Kinesis flow and compare it with batch processing.'
    ],
    takeaways: [
      'A data platform is complete only when data flows, access controls, retention, and test evidence are all addressed.',
      'Data Engineers need to understand each service’s role in the broader platform.',
      'Choose technologies based on latency, volume, schema, cost, and operational capability.'
    ]
  },
  47: {
    title: 'Glue Studio, DataBrew, EMR, and Redshift',
    knowledge: [
      'Review Glue Studio and interactive sessions, DataBrew, EMR Spark, and the Redshift data warehouse.',
      'Compare serverless Glue and Athena with Spark processing and data warehouses.'
    ],
    practice: [
      'Compare the cost and operational trade-offs of Glue and Spark with Athena and Iceberg in the proposal.',
      'Verify that analytics choices preserve masking, retention, and audit requirements.',
      'Note that the project uses Athena and Iceberg under its ADR and should not expand beyond the agreed scope without a decision.',
      'Review or practice the Glue Studio and interactive session module.',
      'Create a visual transformation with DataBrew if the environment supports it.',
      'Compare Glue Jobs with Spark on EMR and diagram a Glue-to-Redshift flow.'
    ],
    takeaways: [
      'Analytics engines should be selected with cost, data control, and compliance requirements in mind.',
      'Not every dataset needs EMR or Redshift.',
      'Separating processing, storage, and serving lets each component evolve independently.'
    ]
  },
  48: {
    title: 'Cost and Performance with Glue and Athena',
    knowledge: [
      'Review data sources, catalogs, queries, and how to interpret cost and performance reports.',
      'Understand how bytes scanned, file formats, partitions, and query patterns affect costs.'
    ],
    practice: [
      'Compare the proposal’s KMS budget, S3 lifecycle, Athena scan, and retention assumptions.',
      'Verify that Raw data transitions to Glacier after 30 days and expires after 365 days under ADR 006.',
      'Prepare cdk synth evidence to confirm the lifecycle configuration renders correctly in CloudFormation.',
      'Set up the lab foundation.',
      'Catalog data, run aggregate queries, and create analytical output.',
      'Compare queries before and after limiting partitions and columns.',
      'Record findings and propose optimizations based on measured results.'
    ],
    takeaways: [
      'Retention and security are part of cost and performance design, not supporting documentation.',
      'Cost optimization requires measured data, not guesswork.',
      'Data organization often affects both performance and cost.'
    ]
  },
  49: {
    title: 'Advanced DynamoDB Data Modeling',
    knowledge: [
      'Review single-table design, access patterns, composite keys, and GSIs or LSIs.',
      'Understand Query and Scan, hot partitions, capacity, and item size.',
      'Explore DynamoDB Streams, event-driven architecture, and global serverless applications in the advanced track.'
    ],
    practice: [
      'Compare OrdersTable point-lookup patterns with customer service needs.',
      'Identify PII that must be protected in DynamoDB and ensure Analysts cannot read the table directly.',
      'Design is_redacted and redacted_at fields so the serving layer can identify records processed for deletion.',
      'Choose a bookstore, order, or user-management use case.',
      'List access patterns before designing the table.',
      'Propose partition keys, sort keys, and indexes, then test them with sample data.',
      'Solve a design challenge and explain the trade-offs.'
    ],
    takeaways: [
      'Data modeling and access patterns affect how redaction and least privilege are implemented.',
      'DynamoDB design starts with the questions an application needs to answer, not with a SQL schema.',
      'Predict key distribution and traffic to avoid hot partitions.'
    ]
  },
  50: {
    title: 'Complete the Data Pipeline and Clean Up',
    knowledge: [
      'Review the flow: data preparation → S3 → Glue catalog and ETL → Athena → QuickSight.',
      'Consider data quality, lineage, query cost, dashboard usability, and lifecycle.'
    ],
    practice: [
      'Rerun the local pipeline from sample data through Silver and Gold, then verify masking in the output.',
      'Verify that raw PII does not appear in BI SQL, Gold SQL, fixtures, or Processor logs.',
      'Document how to clean up Docker, LocalStack, and MinIO after testing.',
      'Run the pipeline again from input through dashboard.',
      'Check schemas, record counts, nulls and duplicates, KPIs, runtime, and bytes scanned.',
      'Clean up lab resources and publish a pipeline diagram or technical notes.'
    ],
    takeaways: [
      'Cleanup and lineage checks are part of data platform operations, not just post-lab chores.',
      'A complete pipeline includes input, transformation, queries, visualization, and verification.',
      'This milestone assesses foundational Data Engineering skills.'
    ]
    },
    51: {
      title: 'Capstone Design and Architecture Documentation',
      knowledge: [
        'Translate requirements into an architecture with a frontend, API, compute, database, data lake, and analytics.',
        'Review Well-Architected trade-offs across security, reliability, performance, cost, and operations.',
        'Understand the boundary between a transactional backend and an analytical data platform.'
      ],
      practice: [
        'Document PII threat assumptions: who can access Raw, Silver, masked views, and Gold.',
        'Record the approved use of a KMS CMK for S3 and AWS-managed KMS for DynamoDB and SQS.',
        'Include retention, masking, redaction, and the IAM Role Matrix in the README or architecture evidence.',
        'Choose a capstone, such as a bookstore or order-management application with a revenue dashboard.',
        'Diagram S3 and CloudFront, API Gateway, Lambda, Cognito, DynamoDB, SQS and SNS, an S3 data lake, Glue, Athena, and QuickSight.',
        'Write a README covering goals, user and data flows, threat assumptions, cost guardrails, and tagging conventions.'
      ],
      takeaways: [
        'Address security in the architecture document alongside user and data flows.',
        'A sound architecture explains both service choices and their trade-offs.',
        'Transactional backends and analytics can use separate paths connected by events and data pipelines.'
      ]
    },
    52: {
      title: 'Authenticated Serverless Backend',
      knowledge: [
        'Trace the flow: Cognito sign-in → token → API authorizer → Lambda → DynamoDB or S3.',
        'Review API resources and access patterns, execution roles, validation, and error responses.'
      ],
      practice: [
        'Distinguish user authentication from authorization to access DynamoDB, S3, or Athena.',
        'Identify the different data access needs of customer service and BI; do not let the frontend decide permissions.',
        'Review logs and error responses to ensure they do not expose PII or raw payloads.',
        'Build a minimal CRUD backend for the capstone entity.',
        'Integrate Cognito and protect the API.',
        'Connect Lambda to DynamoDB or S3, then test both successful and unauthorized requests.',
        'Add logging and prepare a cleanup script or checklist.'
      ],
      takeaways: [
        'A valid login token does not grant access to all data; enforce permissions at the resource layer.',
        'Test authentication, authorization, and data access as separate concerns.',
        'Expose only required business operations through the API; do not rely on frontend logic to enforce permissions.'
      ]
    },
    53: {
      title: 'Asynchronous Processing and Data Pipelines',
      knowledge: [
        'Orders or events can enter SQS for asynchronous processing, with SNS used for notifications.',
        'Transactional data can be written to an S3 raw zone, curated with Glue, and queried with Athena.',
        'Review monitoring for APIs, queues, Lambda, pipelines, and queries.'
      ],
      practice: [
        'Verify that Raw data is written before an event is queued to support controlled replay.',
        'Compare DLQ, replay, and logging behavior with requirements to prevent PII loss or exposure.',
        'Verify that new events cannot restore PII after a record has been marked REDACTED.',
        'Add a queue to a business flow that does not require a synchronous response.',
        'Create a publisher and consumer, or a Lambda function that processes messages.',
        'Export sample data to S3, catalog it with Glue, and query it with Athena.',
        'Enable CloudWatch and X-Ray, check for duplicates or errors, and clean up test data.'
      ],
      takeaways: [
        'Retries and replay must work with idempotency and privacy controls; otherwise, pipeline failures could restore PII.',
        'Event-driven architectures reduce coupling and handle uneven workloads.',
        'Design data pipelines early without slowing down the transaction path.'
      ]
    },
    54: {
      title: 'Security, Observability, IaC, and Cost Review',
      knowledge: [
        'Review CloudFormation and SAM for IaC, plus least privilege for Cognito, APIs, Lambda, DynamoDB, S3, and Glue.',
        'Consider encryption, WAF, backup and restore, logs and alarms, and cost controls.'
      ],
      practice: [
        'Update BaseStack with a KMS CMK, S3 Block Public Access, required SSL, versioning, and lifecycle rules.',
        'Write an IAM Role Matrix for BI, customer service, Lambda, Athena, and administrators.',
        'Create scripts/scan_pii.py, scripts/redact_order.py, and a redaction migration.',
        'Review Processor logs and remove any logging of raw order payloads.',
        'Move the main capstone components to an IaC template or write a backend template.',
        'Verify S3 Block Public Access, KMS, IAM policies, and WAF rules.',
        'Create dashboards or alarms for error rate, latency, Lambda duration, and queue depth.',
        'Test backup and restore, review tags and budgets, and remove temporary resources.'
      ],
      takeaways: [
        'Review IaC, IAM, logs, costs, and data retention together before deployment.',
        'Production readiness combines security, observability, recovery, automation, and cost management.',
        'IaC and checklists show that a system can be redeployed, not just launched once in the Console.'
      ]
    },
    55: {
      title: 'Demo, Assessment, and Final Report',
      knowledge: [
        'A case study should cover the problem, architecture, demo, decisions, metrics, limitations, and lessons learned.',
        'Connect the project to serverless, databases, CI/CD, security, monitoring, cost, and analytics.',
        'Distinguish implemented work from designs or labs that were only reviewed.'
      ],
      practice: [
        'Run cdk synth, BI verification, PII scans, fixture validation, and redaction against LocalStack and Trino.',
        'Verify that DynamoDB and Iceberg both replace PII with REDACTED.',
        'Run redaction a second time and confirm the record remains already redacted; the full test suite should pass 92/92 tests.',
        'State clearly which checks were run locally and which still require a real AWS account.',
        'Demo sign-in, API calls, data creation, event processing, and the dashboard.',
        'Present architecture and data-flow diagrams, the IAM and security model, and the backup plan.',
        'Record latency, error rate, record counts, query scans and cost, and pipeline runtime.',
        'Write the report, include relevant lab links, screenshots, and logs, and remove unused resources.'
      ],
      takeaways: [
        'A compliance demo needs outputs, test results, and environment limitations, not just an architecture diagram.',
        'Completing a learning path is more than finishing labs; it also means explaining and defending technical decisions.',
        'A strong portfolio shows systems that are secure, observable, repeatable, scalable, and cost-aware.'
      ]
    },
    56: {
      title: 'Reviewing Branches and Pull Requests',
      knowledge: [
        'Review branches, commits, pull requests, code review, and rollback in a CI/CD workflow.',
        'CloudFormation and CDK templates describe infrastructure changes for review.'
      ],
      practice: [
        'Verify that the Member 4 branch was created from the latest origin/develop.',
        'Review the diff and distinguish Security-specific files from shared Processor or Iceberg contracts.',
        'Prepare a pull request targeting develop; do not merge directly.'
      ],
      takeaways: [
        'Pull requests control changes; cross-module changes need the right reviewers.'
      ]
    },
    57: {
      title: 'Integration Testing and Evidence',
      knowledge: [
        'Review verification evidence, logs, metrics, and query results as part of a handover.',
        'Distinguish local testing from testing in a real AWS environment.'
      ],
      practice: [
        'Save the CDK synth output and lifecycle template.',
        'Save masking, redaction, PII scan, and full test-suite results.',
        'Clearly state when IAM AccessDenied checks and CloudWatch audits have not been performed in a real AWS account.'
      ],
      takeaways: [
        'Reports must accurately describe the test environment and the limitations of a local emulator.'
      ]
    },
    58: {
      title: 'Security Review and Rollback',
      knowledge: [
        'Review KMS key policies, CloudFormation updates and rollbacks, and cost guardrails.',
        'A schema migration is different from a code rollback; do not casually remove compliance metadata.'
      ],
      practice: [
        'Review Raw lifecycle rules, KMS scope, the IAM matrix, redaction schema, and log hygiene.',
        'Verify that a rollback does not restore PII that has already been marked REDACTED.',
        'Check the pull request description against the What, Why, How, Impact, Verification, and Rollback template.'
      ],
      takeaways: [
        'An application rollback must not undo data-protection state.'
      ]
    },
    59: {
      title: 'Data Lineage and Operations Handover',
      knowledge: [
        'Review lineage, retention, logs, alarms, and runbooks for operating a data platform.',
        'Understand which steps require a restore or replay and which require compliance approval.'
      ],
      practice: [
        'Hand over the IAM Role Matrix, ADR 006, runbook, migration, and test scripts.',
        'Document the redaction dry-run and --apply procedure, idempotency checks, and masked-output verification.',
        'Stop Docker after testing with docker compose down; use down -v only when it is acceptable to delete local volume data.'
      ],
      takeaways: [
        'A good handover covers access, data, operations, cleanup, and evidence.'
      ]
    },
    60: {
      title: 'Capstone Wrap-Up and Member 4 Deliverables',
      knowledge: [
        'Assess the project across security, reliability, performance, cost, and operations.',
        'Explain what was implemented, what was tested, and what still awaits AWS staging.'
      ],
      practice: [
        'Present Member 4 deliverables: KMS and S3 Lifecycle, masking, the IAM Role Matrix, redaction, PII scanning, and log hygiene.',
        'Report results: CDK synth passed, BI and privacy checks passed, DynamoDB and Iceberg redaction passed, and 92/92 tests passed.',
        'Clearly identify checks not yet verified in a real AWS environment: IAM negative tests, CloudWatch audits, and production deployment.'
      ],
      takeaways: [
        'Member 4 turns “the right people can access the right data, data stays protected, and actions are auditable” into code, policy contracts, tests, and handover documentation.'
      ]
  }
};

export function worklogForLanguage(language) {
  if (language === 'vi') return worklog;
  if (language !== 'en') throw new RangeError(`Unsupported worklog language: ${language}`);

  return {
    ...worklog,
    weeks: worklog.weeks.map(week => ({ ...week, ...weekTranslations[week.id] })),
    days: worklog.days.map(day => {
      const translation = dayTranslations[day.id];
      if (!translation) throw new Error(`Missing English translation for worklog day ${day.id}.`);
      return { ...day, ...translation };
    })
  };
}
