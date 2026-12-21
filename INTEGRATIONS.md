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

## Historical validation for 0.1.2

On a development instance the browser saved a synthetic run and showed **DISPUTED** with a pending review. The run API returned the same record on replay, refused conflicting input and blocked self-review. The MCP initialization, discovery, evaluation and unknown-tool checks passed. The AI Agent Studio execution plan completed successfully in 13393 ms and its script tool returned **DISPUTED**. This is one observation, not a latency benchmark.

No live zero-copy projection was bound. Requests without a mapping returned HTTP 503. The adapter unit tests simulate row filtering, stale observations and multiple matches. Separate-user acceptance and live provider performance remain release checks.

## Native MCP Server Console

The native endpoint is `/sncapps/mcp-server/mcp/x_snc_lp_entitle`. Its only tool, `x_snc_lp_entitle.lookup`, invokes `POST /api/x_snc_lp_entitle/decisions/lookup`. It accepts one string field, `run_id`, containing a 32-character lowercase hexadecimal snapshot ID. It returns only the decision, source and an advisory flag. The separate custom MCP evaluator accepts a scenario and computes a new simulation.

Build Agent generated the initial Gate Script Include in Studio. The three packages adapt that helper to use DecisionEngine.read because direct table access is denied. The requester role and owner ID are both required. Reviewer access alone is insufficient. The endpoint conceals invalid, missing and foreign IDs behind the same 404 response. Do not use this advisory response as an approval or a check on freshness.

### Deploy and verify

1. Install the scoped package first. Use the same sandbox hostname and private Now SDK alias for all commands. Run the instance test as an administrator in an isolated demo. The optional agent flag consumes platform capacity.
2. With MCP Server Console installed, review `register_mcp.py`. The apply step creates missing registry metadata via the Table API, including the server, REST tool, required input and enabled association. The demo stored the server in Global scope. Track these records separately during promotion. A failed step may leave a partial registration. Inspect it before retrying. The script stops on field drift and never deletes records.
3. Verify exactly one enabled tool in the console. Test with an approved OAuth client and an account holding `x_snc_lp_entitle.requester`. Save the sample from the workbench under that same account. Use the resulting ID for the native check. The client asks privately for a short-lived token. Never put tokens in commands, source or issues.

```sh
python3 instance_test.py "$HOST" "$ALIAS" --agent
python3 register_mcp.py "$HOST" "$ALIAS" --apply
python3 register_mcp.py "$HOST" "$ALIAS"
python3 native_smoke.py "$HOST" "$RUN_ID" DISPUTED
```

### Release checks

The demo registry showed one active server and one associated tool. A request using only an SDK session cannot establish the OAuth handshake. Validate authenticated discovery and invocation before promotion. Repeat with a second requester who must be denied access to the first run. Independently test reviewer separation, retention and load. Disable the server and its tool association before rolling back the scoped package. Keep the ledger intact.

See [ServiceNow server setup](https://www.servicenow.com/docs/r/intelligent-experiences/create-mcp-server.html) and the [MCP Server Console FAQ](https://www.servicenow.com/community/servicenow-otto-articles/mcp-server-console-faq/ta-p/3550125).

### Demo order consistency

An administrator can POST `{"action":"check_demo_orders"}` to the run route. The diagnostic compares one readable df_orders_sf order with its df_orders_dbx counterpart by order_id. It emits only consistent_sample, different_sample or unavailable and always sets eligible to false. No order data is saved. This tests source reachability and one pair only. It cannot establish a support agreement. Verify the connector, record access and matching keys if unavailable.
