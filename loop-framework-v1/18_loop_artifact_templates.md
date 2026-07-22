# Loop Artifact Templates

Use these templates when `17_loop_orchestration_model.md` activates. They are task artifacts, not living specifications. Keep them in the working session by default; persist them only when the project has explicitly introduced a durable Loop record location.

## 1. Goal Intake

```md
## Goal Statement

Loop ID:
- LOOP-YYYY-MM-DD-...

Status:
- Active

Raw user goal:
> ...

Interpreted objective:
- ...

Loop activation reason:
- Direct SDD was insufficient because ...

Out of scope:
- ...
```

## 2. Definition of Done

```md
## Definition of Done

Cycle ceiling:
- ...

Evidence boundary:
- Allowed evidence: ...
- Evidence unavailable without escalation: ...

| ID | Criterion | Evidence check | Initial status |
|---|---|---|---|
| DOD-01 | ... | ... | Pending |
| DOD-02 | ... | ... | Pending |
```

Rules:

- Every criterion must have an evidence check.
- Do not add a criterion after cycle 1 unless the change is an explicit escalation outcome.
- Do not weaken a criterion after implementation starts merely because the result is difficult.

## 3. Cycle Plan

```md
## Cycle N Plan

Cycle task:
- ...

Task type:
- Feature Implementation / Bug Fix / Refactoring / Documentation Review / Architecture Change / Validation / Infrastructure Work / Other

Relevant DoD criteria:
- DOD-...

Expected SDD validation:
- L1:
- L2:
- L3:
- L4:
- L5:

Why this is one bounded SDD task:
- ...

Escalation risks before starting:
- ...
```

## 4. Cycle Result

```md
## Cycle N Result

SDD outcome:
- Completed / Blocked / Waiting for Human

Artifacts changed:
- ...

Validation evidence:
- ...

SDD Drift Check:
- Implementation -> Specification:
- Architecture -> ADR:
- Release -> Current state:
- Folder ownership:
- Obsolete documentation:

Artifact Decision Matrix:

| Artifact | Change? | Reasoning |
|---|---|---|
| Specification | Yes / No | ... |
| ADR | Yes / No | ... |
| Release | Yes / No | ... |
| Validation | L... | ... |
| Version | Yes / No | ... |
| Git Commit | Yes / No | ... |
```

## 5. Cumulative Defect List

```md
## Defect List After Cycle N

| ID | Severity | Dimension | Evidence | Candidate next task | Status |
|---|---|---|---|---|---|
| DEF-001 | Critical / Major / Minor | Goal Satisfaction / Specification Conformance / Architectural Integrity / Validation Evidence / Regression Safety | ... | ... | Open |
```

Severity rules:

- Critical blocks completion.
- Major blocks completion unless individually accepted with a stated reason.
- Minor does not block completion but still needs disposition.

## 6. Gate Check

```md
## Gate Check After Cycle N

Decision:
- Complete / Continue / Blocked / Escalate

Evidence:
- DoD status:
- Critical defects:
- Major defects:
- Minor defects:
- Cycle ceiling remaining:
- Defect trend:

Reasoning:
- ...

Next action:
- ...
```

## 7. Completion Report

```md
## Loop Completion Report

Goal:
- ...

Cycles run:
- ...

Final DoD status:

| ID | Criterion | Final status | Evidence |
|---|---|---|---|
| DOD-01 | ... | Pass / Accepted / Blocked / Failed | ... |

Final defect disposition:

| ID | Severity | Disposition | Reason |
|---|---|---|---|
| DEF-001 | ... | Fixed / Accepted / Out of scope | ... |

Per-cycle traceability:

| Cycle | Task | SDD outcome | Key evidence |
|---|---|---|---|
| 1 | ... | Completed | ... |

Final decision:
- Complete / Blocked / Escalated

Escalation reason, if any:
- ...
```

## 8. Minimal Inline Form

For small loops that finish in one or two cycles, this compact form is acceptable:

```md
Loop:
- Goal: ...
- DoD: ...
- Ceiling: ...
- Cycle 1: ...
- Evidence: ...
- Defects: ...
- Gate: Complete / Continue / Blocked / Escalate
```

The compact form is not allowed when there are unresolved Critical/Major defects, missing validation evidence, or more than two cycles.
