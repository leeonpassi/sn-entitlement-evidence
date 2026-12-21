# Instance integration guide

## Scope and boundaries

The React preview, Studio workflow and MCP handler can evaluate examples. Only the instance run API writes decision records. The scoped Script Include checks the requester role. The agent has no write tool. The separate container API uses its own authorization, storage and approval rules. Do not treat container results as platform approvals.

```mermaid
flowchart LR
  Workbench --> Run[Authenticated run API]
  Run --> Policy[Scoped DecisionEngine]
  Fabric[Approved zero-copy projection] -->|GlideRecordSecure| Policy
  Policy --> Snapshot[(Run and review tables)]
  Studio[Agentic workflow] --> Assistant --> Script[Script tool] --> Policy
  Client[MCP client] --> MCP[Stateless JSON-RPC] --> Policy
```

## Access and testing

Install the SDK ZIP with AI Agent Studio dependencies present. Assign `x_snc_lp_entitle.requester` to test submitters and `x_snc_lp_entitle.reviewer` to independent reviewers. No trigger automatically launches AI. In a sandbox, use a private SDK credential alias on the matching host. The optional agent flag invokes a model and may consume usage credits.

```sh
python3 instance_test.py YOUR_HOST YOUR_ALIAS
python3 instance_test.py YOUR_HOST YOUR_ALIAS --agent
```

The script creates synthetic snapshots. Repeated keys return the same record for the same user and identical serialized request. A conflicting body returns 409. A successful workflow submission only confirms scheduling. Inspect AI Agent Studio execution plans for **Entitlement Evidence Verification**, then check tool execution status and the decision. The admin-only sample invocation accepts only the repository fixture from the caller’s own simulation. No raw SDK credentials are written to disk by the script.

## API contract

POST JSON to `/api/x_snc_lp_entitle/decisions/run` using authenticated ServiceNow REST credentials. A simulation accepts action submit, source simulation, a fresh alphanumeric key and input equal to sample.json. To fetch the stored result use action read and id. To review use action review, id and verdict accept or reject. Only another reviewer can decide once. Acceptance requires eligible fabric evidence within the shorter of 15 minutes or its freshness window. A review is a record only. No notification, deployment or customer change is performed.

POST JSON-RPC 2.0 to `/api/x_snc_lp_entitle/decisions/mcp`. The stateless endpoint implements initialize, notifications/initialized, ping, tools/list and tools/call. Pass tool name `x_snc_lp_entitle_evaluate` and arguments containing a scenario object. This is a custom authenticated MCP transport. It does not configure a native MCP registry connection or provide streaming. Use a managed ServiceNow authentication profile. The Studio script tool takes the same scenario as a serialized string.

## Workflow Data Fabric

Provision a dedicated ACL-protected zero-copy projection. Set `x_snc_lp_entitle.fabric_table` to its technical name through a restricted administrator change. Leave unset until the steward verifies filtering, sharing and retention. Require exactly one readable row matching subject_id (authenticated user sys_id) and evidence_key (request key). Include observed_at as a UTC date/time and payload_json as a string. Reject duplicate rows and observations older than 24 hours. The API stores an evidence snapshot even though the underlying query is zero-copy. Obtain approval for that retention and minimize the projection.

Project a contract identifier and two objects named crm and billing. Each has the identical contract identifier, tier (standard, premium or expired) and observed_at in ServiceNow UTC format. Missing, mismatched or stale observations fail closed. This path bypasses the synthetic lookup.

To submit use action submit, source fabric and the projection key. Clients cannot supply a table name. Remove the property to stop new fabric lookups. Revoke the app roles or disable the workflow and endpoints to suspend access. Preserve snapshots during rollback. Before production, validate non-admin role isolation, two-person review, row visibility, retention, load, incident response and the selected model’s data policy.

## Validation record for 0.1.2

On a development instance the browser saved a synthetic run and showed **DISPUTED** with a pending review. The run API returned the same record on replay, refused conflicting input and blocked self-review. The MCP initialization, discovery, evaluation and unknown-tool checks passed. The AI Agent Studio execution plan completed successfully in 13393 ms and its script tool returned **DISPUTED**. This is one observation, not a latency benchmark.

No live zero-copy projection was bound. Requests without a mapping returned HTTP 503. The adapter unit tests simulate row filtering, stale observations and multiple matches. Separate-user acceptance and live provider performance remain release checks.
