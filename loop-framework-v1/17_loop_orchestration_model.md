# Loop Orchestration Model

**Status:** Experimental Extension in Loop Framework v1. Use this for open-ended objectives. Do not route ordinary, already-scoped implementation tasks through Loop.

## Core Distinction

The existing SDD runtime answers one question: **how to execute one well-defined task correctly**. This document answers a different question: **whether another well-defined task should exist at all**.

Loop is an outer orchestration layer. Each cycle invokes the SDD lifecycle in `16_agent_runtime_model.md` exactly once, unmodified. Loop never replaces Specification-First, the ADR gate, validation levels, the SDD Drift Check, or the Artifact Decision Matrix. It only decides:

- what the goal-level Definition of Done is;
- what bounded task should be handed to SDD next;
- whether the accumulated result now satisfies the goal;
- whether to continue, complete, block, or escalate.

## Activation Decision

Use direct SDD when the request can be expressed as one concrete task with a known artifact boundary and an evidence check.

Use Loop when any of these are true:

- the request is a direction rather than a task, such as "improve", "evolve", "harden", "make robust", "restructure", or "bring this to v1";
- the correct first task requires decomposition before implementation can begin;
- completion depends on accumulated quality rather than one fixed contract;
- the work may need multiple SDD cycles, but the exact later cycles are not knowable yet;
- the agent must self-review against a goal-level Definition of Done after each cycle.

Escalate before starting Loop when the objective cannot be turned into falsifiable completion criteria without a human judgment, or when the question is whether the goal is worth pursuing at all. Product value, priority, and appetite for trade-offs remain outside both SDD and Loop unless the user has already supplied the decision boundary.

## Owned and Excluded Concepts

Loop owns:

- raw goal intake;
- goal decomposition;
- Definition of Done authoring;
- cycle planning;
- cumulative defect tracking;
- goal-referenced self-review;
- Loop-level gate checks;
- completion, blocked, or escalation reporting.

Existing SDD owns, per cycle:

- context loading for the concrete task type;
- Specification-First procedure;
- ADR trigger and lifecycle;
- implementation;
- L1-L5 validation;
- within-cycle refusal criteria;
- SDD Drift Check;
- Artifact Decision Matrix;
- release decision.

Outside both:

- whether the goal is valuable enough to pursue;
- business priority between competing objectives;
- accepting a product or architectural trade-off that the evidence cannot decide;
- model, tool, or staffing selection.

## Loop Lifecycle

```
Goal Intake
  -> Goal Decomposition and Definition of Done
  -> Cycle Planning
  -> SDD Task Execution
  -> Self-Review Against Definition of Done
  -> Gate Check
       -> Complete
       -> Continue -> Cycle Planning
       -> Blocked
       -> Escalate
  -> Completion or Escalation Report
```

### Goal Intake

**Purpose:** record the user's raw objective verbatim.

**Input:** the user's stated goal.

**Output:** Goal Statement.

**Exit criteria:** the goal is captured without interpretation.

**Failure condition:** none. Intake cannot fail; later stages may find the goal ambiguous.

### Goal Decomposition and Definition of Done

**Purpose:** convert the raw goal into falsifiable completion criteria and the first concrete SDD task.

**Inputs:** Goal Statement, relevant existing specs/ADRs/context documents loaded under `12_context_loading_strategy.md`.

**Outputs:** Definition of Done, evidence checks, first Cycle Task, explicit cycle ceiling.

**Exit criteria:** every DoD criterion has a concrete evidence check, and the first Cycle Task is narrow enough to run through SDD.

**Failure condition:** the goal remains too ambiguous for a falsifiable DoD after reasonable clarification. Escalate.

### Cycle Planning

**Purpose:** choose exactly one bounded SDD-executable task for the next cycle.

**Inputs:** DoD, cumulative defects, prior cycle evidence, cycle ceiling.

**Output:** one Cycle Task with scope, task type, expected evidence, and validation expectations.

**Exit criteria:** the task can enter `16_agent_runtime_model.md` at Task Received without inventing a special Loop-only implementation path.

**Failure condition:** no plausible next task would move the result toward the DoD. Escalate.

### SDD Task Execution

**Purpose:** run the existing SDD lifecycle completely unchanged.

**Inputs:** the Cycle Task.

**Outputs:** all normal SDD outputs, including changed artifacts, validation result, SDD Drift Check, and Artifact Decision Matrix.

**Exit criteria:** the SDD runtime reaches Completed, Blocked, or Waiting for Human.

**Failure condition:** owned by the SDD runtime. Loop does not reinterpret SDD failure.

### Self-Review Against Definition of Done

**Purpose:** review the accumulated result, not just the latest diff, against the goal-level DoD.

**Inputs:** DoD, all cycle outputs, current implementation/spec/ADR state as needed, validation evidence.

**Output:** cumulative Defect List with evidence references.

**Exit criteria:** every DoD criterion has an explicit current status: Pass, Critical defect, Major defect, Minor defect, Not applicable, or Blocked evidence.

**Failure condition:** required evidence cannot be gathered. Mark the criterion Blocked evidence; do not treat it as passed.

### Gate Check

**Purpose:** decide Complete, Continue, Blocked, or Escalate.

**Inputs:** Defect List, cycle ceiling, defect trend, unresolved decisions, SDD cycle status.

**Output:** one terminal or continuation decision.

**Exit criteria:** the decision is justified by evidence already recorded in the Loop ledger.

**Failure condition:** defects plateau or grow while the ceiling is reached, or continuation would require a decision the evidence cannot supply. Escalate.

### Completion or Escalation Report

**Purpose:** close the loop with traceability.

**Inputs:** Goal Statement, DoD, every Cycle Task, every SDD Artifact Decision Matrix, every Defect List, final Gate Check.

**Output:** final report with goal, DoD, cycle count, final status per criterion, accepted trade-offs, unresolved blockers, and escalation reason if any.

**Exit criteria:** every DoD criterion has a final explicit disposition.

**Failure condition:** none. This is terminal.

## Definition of Done Rules

DoD criteria must be:

- **falsifiable:** a future reviewer can tell pass from fail;
- **evidence-bearing:** each criterion names the check, artifact, command, review, or observation that proves it;
- **goal-level:** criteria describe the objective outcome, not the internal steps guessed at intake time;
- **stable:** criteria are authored before iteration begins and are not retrofitted after the result happens to look good;
- **bounded:** the loop has a cycle ceiling, resource budget, or explicit diminishing-returns rule before the first cycle starts.

Changing the DoD after cycle 1 is an escalation event unless the change only clarifies wording without weakening or redirecting the original goal.

## Default Bounds

If the user gives no explicit budget, use these defaults:

| Objective type | Default ceiling |
|---|---|
| Narrow improvement with clear local scope | 2 cycles |
| Moderate open-ended improvement or framework/documentation restructuring | 3 cycles |
| Explicitly comprehensive hardening/review effort | 5 cycles |

More than 5 autonomous cycles requires explicit human authorization. A loop may complete earlier. A loop must escalate earlier if continuing would require an unowned decision.

Diminishing returns are detected when a completed cycle resolves no Critical or Major defect, discovers an equal or larger number of unresolved Critical/Major defects than the previous cycle, or cannot identify a concrete next task that maps to a DoD gap.

## Self-Review Dimensions

Each dimension requires cited evidence. A bare assertion is not a review result.

| Dimension | Question |
|---|---|
| Specification Conformance | Does the accumulated implementation match the current relevant specs? |
| Architectural Integrity | Does the accumulated result honor every ADR touched across all cycles? |
| Validation Evidence | Have all triggered L1-L5 levels passed for every cycle, not just the latest? |
| Goal Satisfaction | Does the accumulated result satisfy the DoD? |
| Regression Safety | Did a later cycle break something an earlier cycle established? |

Goal Satisfaction is the novel Loop dimension. The others reuse existing SDD checks cumulatively.

## Defect Classification

| Severity | Meaning | Completion effect |
|---|---|---|
| Critical | Violates the DoD, breaks a current spec, breaks an accepted ADR, or invalidates required validation evidence | Blocks Complete |
| Major | Materially reduces goal satisfaction but violates no hard contract | Blocks Complete unless explicitly accepted with a stated reason |
| Minor | Cosmetic or nice-to-have gap | Does not block Complete; must still be listed or disposed |

Each defect maps to one candidate next task. A cycle may address multiple symptoms only when they share one coherent root cause and one validation story. Unrelated defects are not batched into one cycle.

The dimension that identified a defect must be re-checked with fresh evidence after the fix. Do not assume resolution merely because code or documentation changed.

## Gate Outcomes

### Complete

All of the following must be true:

1. The raw Goal Statement is recorded.
2. Every DoD criterion has a final disposition.
3. Zero unresolved Critical defects remain.
4. Every remaining Major defect is individually accepted with a stated reason, or fixed.
5. Every remaining Minor defect is listed as fixed, accepted, or out of scope.
6. Every SDD cycle produced its required Drift Check and Artifact Decision Matrix.
7. Required cumulative validation evidence exists, or any missing evidence is explicitly marked Blocked and prevents Complete.

### Continue

Continue autonomously only when all of the following are true:

1. At least one concrete unresolved Critical or Major defect maps to a bounded next task.
2. The cycle ceiling or resource budget has not been reached.
3. The defect trend shows progress or a newly discovered defect is directly actionable.
4. The next task does not require reversing an accepted ADR, changing the DoD, or accepting a product trade-off.

### Blocked

Use Blocked when a required mechanical step cannot be executed, such as missing tooling, inaccessible artifacts, or an unavailable validation environment. Blocked is not a decision state. When the obstacle clears, resume from the stage that found it.

### Escalate

Escalate when:

- the DoD is ambiguous and cannot be made falsifiable from available context;
- the cycle ceiling is reached with unresolved Critical defects;
- defects plateau or grow without a concrete evidence-backed next task;
- continuing would require accepting a Major defect as a trade-off;
- resolving a defect would require superseding or reversing an accepted ADR;
- product priority, business value, or risk appetite must be decided by a human.

## Loop Records and Storage

Loop must keep enough cross-cycle memory to avoid re-litigating decisions or defects already handled.

At minimum, the final assistant/task output must include the Loop Completion or Escalation Report. During a live loop, the active ledger may live in the working session.

Do not create persistent loop-run files by default. If a project needs durable loop history across sessions, introduce a root-level `loop/` directory by the normal evolution rules. Keep it outside `sdd/` because loop-run history records execution, not current product intent, for the same reason `release/` lives outside `sdd/`.

A persisted Loop run uses the statuses defined in `06_naming_and_versioning.md`: Active, Completed, Blocked, or Escalated. A terminal Loop record is frozen except to correct factual errors.

## Relationship to the Inner SDD Runtime

`16_agent_runtime_model.md` remains the authoritative state machine for one task. Loop invokes it as a black-box lifecycle once per cycle.

The Loop state "SDD Task Execution" may end in:

- **Completed:** Loop proceeds to Self-Review.
- **Blocked:** Loop reports Blocked unless the obstacle can be cleared within the current decision boundary.
- **Waiting for Human:** Loop escalates immediately; it must not convert a needed human decision into an autonomous continuation.

Loop never skips the SDD Drift Check, never suppresses the Artifact Decision Matrix, and never treats a failed SDD cycle as successful because the larger goal still seems directionally improved.
