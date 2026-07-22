# Implementation Lifecycle

## Phase Sequence

```text
1. Classify task
2. Load context by task type
3. Read affected code before trusting specs
4. Resolve spec/policy fit
5. Implement
6. Verify
7. Validate
8. Sync documentation
9. Drift check and decision matrix
```

## Policy-First Rule

If a requested change alters Persona behavior, validation behavior, interview behavior, insight behavior, privacy, or Persona Graph governance, update `policy-origin/` first or explicitly state that the existing policy already covers the change.

## Spec-First Rule

If a requested change alters app behavior or contracts, update the relevant `sdd/` spec before or alongside implementation.

## Completion Rule

A task is not done until validation evidence and documentation sync are stated.
