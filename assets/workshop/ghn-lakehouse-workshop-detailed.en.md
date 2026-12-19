# Workshop — GHN Logistics Analytics Platform

# 1. Getting Started with the Workshop

## 1.1. Business problem and Workshop objectives

GHN Logistics Analytics Platform collects shipment data from GHN for two groups of users: Customer Support/Operations needs to look up an order's current state; BI and management need to track delivery quality, return rates and lead time by time, route and shop. An order can change status repeatedly; events can be duplicated, arrive out of order or be lost; payloads can also contain recipient PII.

The project therefore combines reliable ingestion, asynchronous event processing, duplicate and stale event protection, fast operational lookup, history/current state storage in the Lakehouse, BI KPI aggregation, PII protection and cost/lifecycle controls. Lambda, SQL and CDK modules form one pipeline:

```mermaid
flowchart TD
  GHN["GHN sends events"] --> Receiver["Webhook Receiver accepts events"]
  Receiver --> Raw["S3 Raw stores original payloads"]
  Raw --> SQS["SQS FIFO preserves event order"]
  SQS --> Processor["Processor normalizes and writes DynamoDB"]
  Processor --> Bronze["Bronze stores data for the lakehouse"]
  Bronze --> Silver["Iceberg Silver stores event history and current state"]
  Silver --> Gold["Gold aggregates KPIs"]
  Gold --> BI["Gold KPI / Masked View"]
  BI --> QuickSight["QuickSight"]
```

### Expected outcomes

Learners should be able to run the pipeline and explain why each layer exists, where data travels and what to verify before moving from the local harness to AWS staging. Specifically:

- Describe the webhook path from GHN to DynamoDB and Iceberg.
- Distinguish operational serving from analytical serving; explain Raw, Bronze, Silver and Gold.
- Explain `MessageGroupId = order_code`, the state machine, delivery attempts and terminal states.
- Check masked views and data access boundaries.
- Run the local pipeline before preparing AWS staging.

The Workshop also distinguishes three activities that are often confused:

- **Building:** writing Lambda, SQL, CDK and scripts.
- **Validation:** running the local pipeline, querying data and checking invariants.
- **Deployment:** using CDK to deploy to AWS staging or production after approval.

`cdk synth` only validates templates. It does not create or modify AWS resources.

## 1.2. Architecture to understand before practice

The project has two main data paths.

### Operational path

The operational path prioritizes low latency:

```mermaid
flowchart LR
  Webhook["Webhook"] --> SQS["SQS FIFO"] --> Processor["Processor Lambda"] --> DynamoDB["DynamoDB"]
```

It answers questions such as:

- What is the current status of `ORDER-001`?
- How many delivery attempts have been made?
- Has the order reached a terminal state?
- Can Customer Support look up the current state?

### Analytical path

The analytical path prioritizes history, queries and aggregation:

```mermaid
flowchart LR
  Raw["Raw/Bronze"] --> Staging["Bronze Staging"] --> Silver["Iceberg Silver"] --> Gold["Gold"] --> BI["BI"]
```

It answers questions such as:

- What is the First-Attempt Delivery Rate?
- What is the return rate by date or route?
- What is the average lead time for delivered orders?
- How are COD and shipping fees distributed by province?

Both paths share the same event source but serve different goals. DynamoDB and Iceberg each have their own role; neither replaces the other.

## 1.3. Repository structure

Important directories:

| Directory | Role |
|---|---|
| `cdk/` | AWS infrastructure written in Python CDK |
| `src/lambda/ingestor/` | Webhook, GHN client, normalization, reconciliation |
| `src/lambda/processor/` | Transform, DynamoDB writer and Bronze writer |
| `sql/` | DDL, MERGE, maintenance, masked view and Gold KPI |
| `scripts/` | Local harness, seed data, replay, validation and operational tools |
| `tests/` | Integration, E2E, chaos and infrastructure tests |
| `docs/` | Proposal, ADR, architecture, runbook and module walkthrough |
| `quicksight/` | KPI queries and BI-related assets |

Member 4's security sections are marked for identification, but they remain connected to the other modules because security must be enforced throughout the data flow.

---

# 2. Business Problem and Data Contract

## 2.1. Order lifecycle

A GHN order is not a static record. Its status can change repeatedly during delivery:

```mermaid
flowchart TD
  Ready["ready_to_pick"] --> Picking["picking"]
  Picking --> Picked["picked"]
  Picked --> Transit["storing / sorting / transporting"]
  Transit --> Delivering["delivering"]
  Delivering --> Delivered["delivered"]
  Delivering --> Failed["delivery_fail → retry delivery"]
```

An order may go through several delivery attempts. The system must store:

- Current status.
- Number of delivery attempts.
- Phase within the current attempt.
- Update timestamp.
- Previous event history.

Terminal states such as `delivered`, `returned`, `cancelled`, `lost`, `damage` or `scrap` must be protected against old events arriving late.

## 2.2. GHN data sources

The project processes two main payload formats:

### Order Detail

Order Detail is a complete order snapshot. It typically contains:

- `order_code`
- `status`
- `created_date`
- `updated_date`
- `weight`
- `shipping_fee`
- `cod_amount`
- Recipient information
- A `log` array containing status history

### Webhook Callback

Webhook Callback is an event sent by GHN when a change occurs. Callbacks may use PascalCase and do not always contain every Order Detail field.

The Webhook Handler must normalize callbacks into a consistent internal contract before sending them to SQS and Bronze.

## 2.3. Data classification

The contract distinguishes these field groups:

### PII

- `to_name`
- `to_phone`
- `to_address`

### Operational data

- `order_code`
- `status`
- `delivery_attempt`
- `phase_rank`
- `created_at`
- `updated_at`
- `delivered_at`

### Financial/business data

- `weight`
- `shipping_fee`
- `cod_amount`
- `lead_time_hours`
- `to_province_id`
- `to_district_id`

PII can exist in Raw, Bronze, Silver and DynamoDB because the pipeline needs complete data for processing. However, not every layer may expose it to end users. Gold and masked BI surfaces must remove or mask PII.

---

# 3. Ingestion Layer

## 3.1. Why webhook-first

Continuously polling open orders causes three problems:

- API request volume grows substantially.
- GHN rate limits can be reached easily.
- The system makes unnecessary calls for unchanged orders.

Webhook-first delegates most change detection to GHN. The system reacts when an event arrives instead of continuously asking for updates.

Polling is still used through reconciliation as a safety layer to find missed events.

## 3.2. Webhook Receiver

The Webhook Receiver is the system's entry point. It should keep request processing small so events are accepted quickly and durably.

Main steps:

1. Receive the HTTP callback from API Gateway.
2. Authenticate using HMAC or a shared token.
3. Parse JSON and perform basic payload validation.
4. Normalize field names and timestamps.
5. Write the payload to S3 Raw.
6. Register the order in the Watchlist if needed.
7. Send the message to SQS FIFO.
8. Return a response to GHN.

The Receiver does not calculate KPIs, decide the final current state or write Silver/Gold directly.

## 3.3. S3 Raw

S3 Raw stores original payloads before more complex transformations. If Bronze, Processor or Athena fails, the team can return to Raw for investigation or replay.

Raw principles:

- Do not present synthetic data as production data.
- Disable public access.
- Require SSL.
- Encrypt using a KMS Customer Managed Key.
- Enable versioning.
- Apply an explicit lifecycle.

Current lifecycle:

```text
Days 0–30: S3 Standard
After day 30: Glacier
After 365 days: expire
```

Raw objects transitioned to Glacier must be restored before reading. The runbook must state this clearly so operators do not expect immediate access as with S3 Standard.

## 3.4. SQS FIFO

SQS FIFO:

- Decouples the receiver from the processor.
- Absorbs traffic bursts.
- Preserves event order within each `order_code`.

The message group uses the order code:

```text
MessageGroupId = order_code
```

Events for `ORDER-001` must be ordered within their group, while events for `ORDER-002` can be processed independently.

FIFO also provides deduplication within a time window. Queue deduplication does not replace Processor and Iceberg idempotency because events may return after that window or through replay.

## 3.5. Reconciliation

Reconciliation Lambda runs on a schedule and reads nonterminal orders from the Watchlist. For each order it:

1. Acquires a fencing lease.
2. Calls GHN Order Detail.
3. Normalizes the response.
4. Calculates `business_hash`.
5. Compares it with the serving state.
6. Writes Raw and sends an SQS event if a change exists.
7. Updates the hash and lease state.
8. Marks the Watchlist entry terminal when applicable.

The fencing lease prevents two processes from handling the same order simultaneously. `business_hash` allows a short circuit when the new payload matches the processed one.

Run a sample event through the local harness:

```bash
python3 scripts/smoke_local_pipeline.py --status delivered --minio
```

Then check the SQS FIFO event, Raw object and Processor result. Resend the same event and confirm idempotent processing without unintended extra state or event rows. This is local validation, not AWS staging evidence.

---

# 4. Fast-Path Operational Serving

## 4.1. Processor Lambda

The Processor turns normalized events into DynamoDB items and Bronze metadata.

Processor steps:

1. Receive an SQS event or S3 notification.
2. Read the order payload.
3. Validate required fields.
4. Normalize status.
5. Parse timestamps.
6. Convert numeric values to DynamoDB-compatible types.
7. Calculate `delivery_attempt` and `phase_rank`.
8. Write DynamoDB using conditional writes.
9. Write Bronze if needed.
10. Route failed records to the DLQ.

The Processor does not calculate Gold KPIs. It prepares correct, safe data for subsequent layers.

## 4.2. Two-level state machine

The state machine protects current state using four ordered criteria:

```text
is_terminal > delivery_attempt > phase_rank > updated_at
```

### `is_terminal`

Once an order is terminal, old events must not return it to an in-delivery state.

### `delivery_attempt`

A valid newer attempt can overwrite an older one. For example, `delivering` in attempt 2 can replace `delivery_fail` in attempt 1.

### `phase_rank`

Within an attempt, later phases take precedence over earlier phases. This protects against clock skew.

### `updated_at`

The timestamp is the final tie-breaker when terminal state, delivery attempt and phase rank cannot distinguish events. This ordering prevents clock skew or late events from moving current state backwards.

## 4.3. DynamoDB Orders

DynamoDB serves point lookups:

```text
pk = ORDER#<order_code>
sk = <created_date>
```

Items may contain:

- Current status;
- Terminal flag;
- Delivery attempt;
- Phase rank;
- Created/updated timestamps;
- Financial fields;
- Recipient fields needed for serving and redaction;
- Redaction metadata.

DynamoDB is not an analytical warehouse. Queries by date or province and historical aggregations should use Iceberg/Athena.

## 4.4. DLQ and replay

The DLQ stores records that cannot be processed normally, such as:

- Malformed JSON.
- Missing required fields.
- Downstream write failures.
- Temporary failures requiring retry/replay.

Before replaying, operators must use dry-run to inspect records and identify the cause. Do not manually delete DLQ records before understanding why they failed.

For records containing PII, logs should include only safe metadata such as order code, reason and timestamp, never the complete payload.

---

# 5. Analytical Lakehouse

## 5.1. Bronze

Bronze stores an immutable event trail and references to Raw. BI does not read Bronze directly.

Typical Bronze metadata:

- Event ID;
- Order code;
- Status;
- Event type;
- Source;
- Event time;
- Ingest time;
- Raw URI;
- Raw SHA-256.

`raw_uri` traces an event back to its original payload. `raw_sha256` helps check whether the payload has changed.

## 5.2. Bronze Staging

Bronze staging flattens data and normalizes input for Silver MERGE.

Normalized fields include:

- Status;
- Created/updated timestamps;
- Delivery attempt;
- Phase rank;
- Weight;
- Shipping fee;
- COD;
- Lead time;
- Recipient data;
- Source and ingest metadata.

Bronze staging keeps SQL MERGE from having to read Raw's complex JSON structure directly.

## 5.3. Silver `order_events`

`order_events` is append-only. Each valid event is stored once based on event identity.

This table supports:

- Status change history;
- Lead time calculation;
- Cohort analysis;
- Missing or duplicate event detection;
- Investigation of incorrect current state.

The event table does not represent an order's single current state. Current state is stored in `orders`.

## 5.4. Silver `orders`

`orders` is a current-state snapshot with one record per order representing its highest-priority state.

MERGE must:

- Deduplicate the source batch;
- Apply state ordering;
- Prevent old events from overwriting terminal states;
- Preserve existing fields when the source provides no new value;
- Preserve `REDACTED` for redacted orders.

### Redaction fence

When `is_redacted=true`, PII fields must not be restored from new source events:

```mermaid
flowchart TD
  Redacted["target.is_redacted = true"] --> Name["Keep target.to_name"]
  Redacted --> Phone["Keep target.to_phone"]
  Redacted --> Address["Keep target.to_address"]
```

This connects privacy controls to Lakehouse MERGE. A one-time update without a fence allows PII to return after reconciliation or the next webhook. DynamoDB serves point lookups; Iceberg stores history and analytical current state. DynamoDB does not replace the analytical warehouse.

Lineage must preserve traceability: `raw_uri` points to the original payload, `raw_sha256` supports integrity checks, and metadata passes from Bronze through Staging and Silver under the data contract. When Silver has a problem, lineage supports tracing back to Bronze/Raw for audit, replay or debugging.

## 5.5. Gold `delivery_kpis`

Gold contains aggregate KPIs, including:

- Total Orders.
- Delivered Orders.
- First-Attempt Delivery Rate.
- First-Attempt Completed.
- Return Rate.
- Mature Cohort Orders.
- Average Lead Time.
- Total COD.
- Total Shipping Fee.

Gold does not need recipient names, phone numbers or addresses, making it a suitable data surface for many BI dashboards.

## 5.6. Athena and Trino

Athena v3 is the intended AWS engine. Trino is the local engine for checking SQL before deployment.

Considerations:

- Local SQL may use a different catalog prefix from Athena.
- Local Trino may not support view creation in the same way as Athena.
- The local harness may materialize `orders_masked` as a table snapshot.
- Production Athena requires a dynamic view to read current data.

When the local masked view uses a fallback table, rebuild it after source `orders` changes, especially after redaction.

---

# 6. BI and Masking

## 6.1. `orders_masked`

`orders_masked` is the data surface for BI and analysts. It exposes only fields needed for analysis and handles PII:

```text
to_name  = Nguyễn Văn A  → N***
to_phone = 0901234567    → 090*****67
to_address               → omitted
```

Values already set to `REDACTED` must not be masked again:

```text
REDACTED → REDACTED
```

This ensures the output correctly indicates that PII has been handled through redaction.

## 6.2. QuickSight data boundary

QuickSight should not connect directly to Silver tables containing PII. Its sources should be:

- `delivery_kpis` for aggregate KPIs;
- `orders_masked` for masked order-level details.

Check that BI queries do not reference:

```text
orders.to_name
orders.to_phone
orders.to_address
```

or the original `orders` table without an approved business reason.

## 6.3. KPI data flow

```mermaid
flowchart TD
  Silver["Silver orders"] --> KPI["delivery_kpis → KPI dashboard"]
  Silver --> Masked["orders_masked → masked detail analysis"]
```

Validate both KPI logic and privacy. A correctly calculated KPI that reads the wrong table still fails the requirements.

---

# 7. Security, Privacy and Governance

## 7.1. KMS and encryption

S3 Raw and S3 Curated use separate Customer Managed KMS Keys by domain, with automatic rotation enabled.

CDK declares:

- Key description;
- Rotation;
- Removal policy;
- Bucket encryption key;
- Bucket access control.

DynamoDB and SQS currently use AWS-managed KMS encryption under scope 2B. This provides encryption at rest but lacks the independent revocation available with S3 domain-specific customer-managed keys.

Check the template configuration with:

```bash
cdk synth --app "python3 cdk/app.py"
```

`cdk synth` does not deploy or change AWS account resources.

## 7.2. S3 security and lifecycle

S3 Raw/Curated controls:

- Block Public Access.
- SSL enforcement.
- Versioning.
- KMS encryption.
- Lifecycle rules.
- Retain policy for important data.

Raw lifecycle:

```mermaid
flowchart TD
  Raw["raw object"] --> Standard["days 0–30: S3 Standard"]
  Raw --> Glacier["after 30 days: Glacier"]
  Raw --> Expire["after 365 days: expire"]
```

## 7.3. IAM Role Matrix

The IAM Role Matrix is the access contract for implementing least privilege. Actual permissions must be compared with deployed policies.

| Persona | Allowed | Not allowed |
|---|---|---|
| BI Analyst | `orders_masked`, `delivery_kpis` | Original `orders`, Raw/Bronze, DynamoDB PII, secrets |
| Customer Support/Operations | Business-scoped order point lookup | Unrestricted Raw/Silver scans |
| Processor | Read events, write DynamoDB/Bronze, send to DLQ | Full account administration |
| Reconciler | Watchlist, reconciliation state, Raw, SQS | Unnecessary BI permissions |
| Security/Compliance | Approved audit and redaction | Using audit permissions for daily operations |

IAM `AccessDenied` when an Analyst queries the original table is a negative test to verify on AWS staging after real roles/policies are deployed. The matrix itself is not evidence that permissions have been tested.

## 7.4. Right-to-be-Forgotten

The project uses redaction rather than deleting the entire order record:

```text
to_name    = REDACTED
to_phone   = REDACTED
to_address = REDACTED
is_redacted = true
redacted_at = timestamp
```

Reasons to retain order records:

- Orders may serve as business documents;
- Gold KPIs still need order figures;
- Status history is needed for auditing;
- Deleting entire rows may distort reconciliation data.

`redact_order.py` defaults to dry-run. Only `--apply` writes data. Repeating the operation for the same order must be safe and report `already-redacted`.

```bash
python3 scripts/redact_order.py <ORDER_CODE> --created-date YYYY-MM-DD
python3 scripts/redact_order.py <ORDER_CODE> --created-date YYYY-MM-DD --apply
```

Use only synthetic PII during practice. `--apply` writes data and should run only after reviewing the order, creation date and request approval.

## 7.5. Preventing PII from returning

Protect redaction at multiple points:

- The Transformer includes recipient fields and redaction metadata in the item.
- The DynamoDB writer prevents new events from overwriting redacted items.
- Iceberg MERGE preserves current PII values when the target is redacted.
- The local lakehouse runner uses the same invariant as production SQL.

## 7.6. PII scan and log hygiene

`scan_pii.py` checks:

- Whether the masked view exists;
- Whether `to_address` is exposed;
- Whether Gold SQL contains PII;
- Whether BI SQL queries raw tables;
- Whether fixtures contain phone patterns;
- Whether Processor/Webhook handlers log raw payloads.

Logs should contain:

```text
order_code
status
error reason
source
timestamp
```

Logs should not contain:

```text
to_name
to_phone
to_address
raw order payload
```

Run local checks if the scripts exist in the checkout:

```bash
python3 scripts/scan_pii.py
python3 scripts/validate_contract_fixtures.py
```

Local results do not replace CloudWatch log audits on deployed Lambda functions.

---

# 8. Orchestration and Operations

## 8.1. Step Functions

Step Functions orchestrates lakehouse steps in order:

```mermaid
flowchart TD
  Events["MERGE order_events"] --> Orders["MERGE orders"] --> Gold["Refresh Gold KPI"]
```

Maintenance is separated from curation to reduce Iceberg commit conflicts:

```mermaid
flowchart TD
  Orders["OPTIMIZE orders"] --> Events["OPTIMIZE order_events"] --> Vacuum["VACUUM"]
```

## 8.2. EventBridge schedules

Main schedules:

- Reconciliation runs daily.
- Lakehouse curation runs periodically.
- Maintenance runs in a separate window without overlapping MERGE.

Verify actual schedules against the timezone configured in CDK and documented in the runbook.

## 8.3. CloudWatch and SNS

Monitoring should track:

- Lambda errors;
- SQS backlog;
- DLQ depth;
- API Gateway 5xx;
- Queue age;
- DynamoDB write behavior;
- Workflow failures.

CloudWatch Alarms send SNS notifications when the pipeline behaves abnormally.

## 8.4. Runbook and recovery

The runbook should answer:

- When should webhooks be checked?
- When should the SQS backlog be checked?
- When should DLQ records be replayed?
- When should backfill run?
- When should Glacier objects be restored?
- How can PII leaks be checked?
- How can a CDK change be rolled back?

Do not manually delete DLQ or audit data before identifying the cause and preserving evidence.

## 8.5. Troubleshooting & Reflection

Common environment setup problems:

| Symptom | Common cause | Resolution |
|---|---|---|
| `python: command not found` | macOS has `python3` but no `python` alias | Use `python3` |
| `externally-managed-environment` | pip cannot install packages into system Python | Create and activate a virtual environment |
| `cdk: command not found` | AWS CDK CLI is not installed | Install the CLI when synth/deploy is needed |
| `No module named aws_cdk` | CDK dependencies are missing from the virtual environment | Install `cdk/requirements.txt` into the correct environment |
| Unhealthy Docker service | Docker is stopped, misconfigured or a port is occupied | Check `docker compose ps` and `docker compose logs` |

Data and masking problems:

| Symptom | Common cause | Resolution |
|---|---|---|
| Local `orders_masked` shows old PII | Trino fallback reads a table snapshot | Rerun `scripts/verify_bi_kpis.py` to rebuild/check the masked surface |
| PII returns after MERGE | A write path does not preserve the `is_redacted` fence | Check the schema, MERGE and local runner |
| Repeated redaction still updates data | A script or write path is not idempotent | Check state; repeat runs must recognize `already-redacted` |
| Athena `AccessDenied` | The role lacks permissions or queries a protected table | Compare with the IAM Role Matrix; verify policies on AWS staging |
| Glacier Raw data is not immediately readable | The object has transitioned to cold storage | Restore it before replay/backfill |

The project's difficulty lies in keeping multiple data layers aligned with one contract. Processor changes can affect DynamoDB, Bronze and Iceberg; schema changes can affect MERGE, BI and migrations.

Lessons learned:

- IaC makes infrastructure reviewable and reproducible.
- The local harness finds problems before using AWS.
- Idempotency must hold from the queue through Iceberg.
- Masking does not replace IAM.
- Redaction must be protected in every write path.
- Local verification must not be presented as production evidence.

### [Member 4] Data Governance & Security

Member 4 works with module owners to compare ADR 006 with code, check KMS and S3 Lifecycle, build the IAM Role Matrix, verify masked views and protect DynamoDB/Iceberg redaction. This is a shared contract across the pipeline, not ownership of the entire Lakehouse, MERGE, Gold KPI or BI. Record local results with corresponding output; verify IAM negative tests and CloudWatch audits on AWS staging where evidence is still missing.

---

# 9. Workshop Implementation Plan

## 9.1. Phase 1 — Read the architecture and data contract

Start with:

- `README.md`;
- `docs/PROPOSAL.md`;
- `docs/architecture.md`;
- `docs/data-contracts.md`;
- `docs/runbook.md`;
- Related ADRs.

Understand the system before running commands: each layer's source of truth, where data travels and which component is responsible for each step.

## 9.2. Phase 2 — Set up the local environment

### Prerequisites and safety considerations

The local harness runs without deploying real AWS resources: LocalStack emulates required AWS APIs, MinIO stores objects, Iceberg REST manages the catalog and Trino executes SQL. Requirements are Python 3.11 or newer, Docker Desktop/Compose, Git and a Python virtual environment. AWS CLI and CDK CLI are needed only for synth/deploy or AWS staging checks.

On macOS, use `python3` if `python` is unavailable. If pip reports `externally-managed-environment`, install packages in a virtual environment rather than system Python. Do not commit `.env`, AWS credentials, GHN API tokens or webhook secrets. Confirm the AWS profile and Region before deploying. `cdk synth` only generates/validates CloudFormation templates; it does not modify the AWS account.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
pip install -r cdk/requirements.txt
```

Start the environment:

```bash
docker compose up -d
```

Then check these services:

- LocalStack;
- MinIO;
- Iceberg REST;
- Trino.

Initialize resources:

```bash
python3 scripts/init_local_env.py
python3 scripts/init_lakehouse_local.py
```

## 9.3. Phase 3 — Run the sample pipeline

Seed sample data, then run:

```mermaid
flowchart TD
  Bronze["Bronze event"] --> Staging["Bronze staging"]
  Staging --> Events["Silver order_events"]
  Events --> Orders["Silver orders"]
  Orders --> Gold["Gold delivery_kpis"]
```

At each layer, check the schema, record count, status, timestamps and important fields.

## 9.4. Phase 4 — Check ingestion and serving

Check:

- Webhook authentication.
- Whether Raw objects are written.
- Whether SQS uses the correct `MessageGroupId`.
- Whether the Processor transforms status correctly.
- Whether DynamoDB uses the correct keys.
- Whether duplicate/stale events are correctly ignored.
- Whether failed records reach the DLQ.

## 9.5. Phase 5 — Check the lakehouse and BI

Check:

- Bronze metadata includes the raw URI and hash.
- Silver `order_events` is append-only and idempotent.
- Silver `orders` has the correct current state.
- Gold KPIs use the correct metrics.
- BI queries use Gold/masked views.

## 9.6. Phase 6 — Check security and privacy

Main steps:

1. Run `cdk synth`.
2. Check KMS key rotation in the template.
3. Check Raw lifecycle: 30 days → Glacier → 365 days.
4. Run masking verification.
5. Run the PII scan.
6. Create a DynamoDB item with synthetic PII.
7. Run a redaction dry-run.
8. Run redaction with `--apply`.
9. Query DynamoDB and Iceberg.
10. Refresh Silver.
11. Confirm that PII does not return.
12. Run redaction again to check idempotency.

## 9.7. Phase 7 — Review and hand over

Before opening a PR:

- Check the branch and baseline.
- Read the diff against `develop`.
- Run the full test suite.
- Identify files that contain shared contracts.
- Distinguish local verification from AWS verification.
- Prepare rollback notes.

The relevant owners should review Processor/DynamoDB changes, schema/Iceberg MERGE and shared data contracts. The Tech Lead reviews architecture, infrastructure and PR scope. Do not infer ownership solely from Workshop content.

---

# 10. Limitations and next steps

- `cdk synth` only renders and validates CloudFormation; it does not deploy AWS resources.
- LocalStack, MinIO and Trino do not fully replace real AWS services.
- AWS staging still requires Analyst IAM `AccessDenied` checks.
- Audit CloudWatch logs after Lambda deployment.
- Verify actual lifecycle settings in S3 Console or AWS CLI after deployment.
- Production Athena uses dynamic views; the local fallback may be a table snapshot.
- Restore Glacier Raw objects before replay.
- Do not put real credentials or PII in fixtures, logs, Git or the website.

> Testing, Cost Estimation and resource Cleanup remain separate common Workshop sections and are not repeated in this document.
