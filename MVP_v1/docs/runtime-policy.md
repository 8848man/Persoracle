# Runtime Policy

## Scope

This document defines the current local runtime limits for Persoracle MVP v1.

The current implementation resolves a credit bucket per request.

- If the configured bucket header is absent, the server falls back to the configured default bucket id.
- If the configured bucket header is present, the server uses that header value as the active bucket id.

## Project Creation Limit

- The local workspace allows up to `3` persisted projects.
- Existing workspaces with more than `3` projects are preserved as-is.
- New project creation is blocked only when the current stored project count is already `3` or higher.
- The project creation limit is currently enforced in the frontend project state layer.

## Internal AI Credit Policy

- AI credit enforcement is handled on the local server before Gemini requests are sent.
- Credits are persisted in a local ledger file at `MVP_v1/.local/credit-state.json` by default.
- The current local ledger stores multiple buckets in one file.
- Once per local calendar day, if the remaining balance is below the configured floor, the balance is refilled to that floor.
- The default daily refill floor is `50`.
- Each AI request consumes a weighted cost from `1` to `5`.

## Credit Status API

- `GET /api/credits`
- Response shape: `{ result: { bucketId, remaining, dailyRefillTarget, lastRefillDate, costs, source, headerName } }`
- The response is read-only and does not mutate credits unless the daily refill rule applies.
- To inspect a specific bucket, send the configured bucket header with the request.

## Hosted Deployment Guidance

- The current bucket resolver is suitable for local MVP metering, not secure multi-tenant hosted billing.
- Today the active credit bucket is resolved from either:
  - the configured default bucket id, or
  - the configured request header
- In a hosted deployment, any client-controlled header is spoofable unless the server derives the bucket id from verified authentication or a trusted session.
- A hosted production rollout must bind credit buckets to a server-verified user identity before treating balances as authoritative per-user credits.
- The frontend currently uses a browser-persisted bucket id as a convenience identifier. This is useful for local continuity and request intake, but it is not a secure personal billing identity.

## Token Request Intake

- The credit dialog submits manual token requests into Firebase from the browser.
- The Firebase web config is public by design and is not treated as a secret.
- The client request flow does not grant credits directly. It only creates a request record for manual review.
- Production safety still depends on Firebase project configuration outside this repo:
  - Firebase Authentication should gate writes.
  - Firestore security rules should restrict writes to the intended collection and allowed fields.
  - App Check should be enabled if the hosted deployment needs additional abuse resistance.

## Firebase Event Logging

- The browser now writes product event logs into Firebase Firestore for MVP usage analysis.
- Event logs are written to the `eventLogs_v1` collection through the shared Firebase client layer.
- Event writes are fire-and-forget and must not block UI flows.
- The client records browser continuity with:
  - `bucketId`
  - `sessionId`
  - `projectId` when relevant
- Event logging must not store raw user-authored content such as:
  - project narratives
  - memo bodies
  - interview messages
  - credit request notes
  - email addresses
- Logged props should stay limited to counts, booleans, enum-like labels, and stable ids.
- The recommended retention window for `eventLogs_v1` is `90` days via Firestore TTL on `expireAt`.

## Environment Variables

The server reads both `.env` and `.env.local`.

- `PERSORACLE_DEFAULT_CREDIT_BUCKET_ID`
- `PERSORACLE_CREDIT_BUCKET_HEADER`
- `PERSORACLE_DAILY_CREDIT_FLOOR`
- `PERSORACLE_PROJECT_SYNC_REQUEST_CREDIT`
- `PERSORACLE_PROJECT_SUMMARY_REQUEST_CREDIT`
- `PERSORACLE_PERSONA_RECOMMEND_REQUEST_CREDIT`
- `PERSORACLE_PERSONA_VALIDATION_REQUEST_CREDIT`
- `PERSORACLE_PERSONA_INTERVIEW_REQUEST_CREDIT`
- `PERSORACLE_INTERVIEW_SUMMARY_REQUEST_CREDIT`
- `PERSORACLE_CREDIT_STATE_PATH` (optional override for the local ledger file)

## Current Default Costs

- `project-sync`: `1`
- `project-summary`: `2`
- `persona-recommend`: `3`
- `persona-validation`: `5`
- `persona-interview`: `2`
- `interview-summary`: `2`

## Future External Credit Sync Contract

When an external user credit system is introduced, preserve these fields as the sync contract:

- `bucketId`
- `remaining`
- `dailyRefillTarget`
- `lastRefillDate`
- `action`
- `required`
- `source`

The external system should map the active application user id into the configured bucket header or replace the resolver implementation entirely, while preserving the same request-cost mapping and insufficient-credit error contract.

## Error Contract

When the local server blocks an AI request for insufficient credits, it returns:

- `error.code = "insufficient_credits"`
- `error.credits.action`
- `error.credits.required`
- `error.credits.remaining`
- `error.credits.dailyRefillTarget`
- `error.credits.lastRefillDate`
