# Operations and trust boundaries

## Platform

See [instance integrations](INTEGRATIONS.md) for the native ledger and agent. The outbound request adapter and Docker API below are independent of that ledger.

Scope `x_snc_lp_entitle`. Assign `x_snc_lp_entitle.requester` to a sandbox tester. Requests permit create and own-record read with explicit write and delete restrictions. The insert rule resets caller-supplied results. Preview uses public synthetic fixtures only. Validate non-admin permissions separately.

Outbound traffic defaults off. For a connected test, expose the service privately behind authenticated TLS. Set the named REST message **Entitlement Evidence** and its submit method to the gateway /v1/runs route. Inject the writer bearer through a managed credential or proxy, never a script. Set `x_snc_lp_entitle.enabled` to true only after connectivity and identity checks. Submit sample.json in the payload field. Expect queued then complete with trace ID. Disabled requests become held. A failed request needs reconciliation by sys_id before resubmission. There is no automatic retry.

## Service contract

Node 24, built-in SQLite, one replica and one persistent local volume. init.mjs generates separate random keys inside the private .data directory. Compose mounts files at /run/secrets. Keep the directory private. Replace these files with a managed secret store in a shared environment.

| Request | Authority | Behavior |
|---|---|---|
| GET /health | Local | Policy version |
| POST /v1/runs | Writer | JSON up to 16000 bytes and Idempotency-Key of 1–64 letters, digits, underscores or hyphens |
| GET /v1/runs/ID/replay | Reviewer | Recorded snapshot, current evaluation at original time, drift flag and review |
| POST /v1/runs/ID/review | Reviewer | JSON with digest from submission and verdict accept or reject |

Supply Authorization Bearer with the relevant key. Identical parsed JSON with the same key returns the saved result. Changed property order can cause a conflict. An immediate transaction serializes writes. Acceptance requires an eligible unchanged decision less than 15 minutes old. A unique review and one outbox entry commit together. A rejection creates no outbox entry. The outbox is a local intent log with no delivery worker. Review credentials apply across the synthetic dataset. They provide role separation without individual user attribution.

## Diagnostics and rollback

Trace ID, HTTP status and policy version go to stdout. Inspect docker compose logs decision. Check 403 for key selection, 404 for unknown IDs, 409 for stale or repeated decisions, 413 for input size and 422 for processing or validation failures. Keep raw input out of logs. Monitor fallback or blocked decisions and reconcile any uncertain response through replay.

Disable the scoped property first, stop gateway traffic and retain the database for review. Back up the stopped volume before migration. Restore a compatible image and schema together. Use the platform rollback context only after reviewing dependencies. No production SLA, multi-node failover, automatic retention, tamper-proof audit storage or external side effects are claimed.
