# Framework Audit

A re-runnable self-consistency checklist for this document set itself — the same discipline this framework asks of any project built on it (`14_evolution_rules.md`'s periodic-audit principle, applied reflexively). Re-run this whenever `loop-framework-v1/` itself is changed.

## Audit Checklist and Current Results

### 1. Every concept has exactly one canonical owner

**Method:** cross-check every substantive claim against `13_concept_ownership_model.md`.
**Result:** Pass for Loop Framework v1. The original SDD ownership fix remains intact: `06_naming_and_versioning.md` points to ADR and release canonical owners instead of restating them. New Loop concepts are assigned to `17_loop_orchestration_model.md` and `18_loop_artifact_templates.md` in `13_concept_ownership_model.md`; no SDD-owned task execution concept is reassigned to Loop.

### 2. No document duplicates another

**Method:** read every document against every other for restated (not just related) content.
**Result:** Pass. `02_directory_structure.md`'s brief ADR/Release/Loop directory summaries were checked against `07`/`08`/`17` and confirmed to be pointers, not restatements. `16_agent_runtime_model.md` keeps the inner SDD state machine; `17_loop_orchestration_model.md` owns only the outer goal loop.

### 3. Internal links remain valid

**Method:** automated sweep of every relative Markdown link to a local `.md` file across all 19 files.
**Result:** Pass as of the Loop Framework v1 restructuring. Re-run after any file add, rename, split, or relocation.

### 4. Reading order is consistent

**Method:** confirm `00_index.md`'s stated reading order matches the actual dependency order (a document should not be listed before documents it depends on to make sense).
**Result:** Pass. The foundational tier (1-10) remains ordered by dependency. The AI-operating tier now places `16_agent_runtime_model.md` before `17_loop_orchestration_model.md` because Loop invokes the inner SDD runtime once per cycle. `18_loop_artifact_templates.md` follows `17` because it supplies forms for concepts `17` owns.

### 5. Bootstrap instructions are complete

**Method:** verify `10_bootstrap_guide.md`'s mandatory/optional table and step sequence reference every directory and process document actually described elsewhere in the set, and that nothing described elsewhere is missing from the bootstrap sequence.
**Result:** Pass, with one gap closed during this revision: the original `10_bootstrap_guide.md` conflated one-time setup with ongoing evolution (Phase 7's stated concern). Fixed by moving all ongoing-evolution content into the new `14_evolution_rules.md` and replacing it with genuinely new content this document set didn't have before: a First-Review Sequence and a First-Validation Sequence, closing the gap between "here's the general validation model" (`05`) and "here's what running it looks like the very first time on a brand-new project" (`10`).

### 6. AI operating rules are internally consistent

**Method:** check every rule in `11_ai_operating_rules.md` against the decision procedures it summarizes (`04`'s Specification-First/ADR gate, `05`'s validation levels, `07`'s ADR trigger list, `13`'s concept ownership, `14`'s evolution rules) for contradiction.
**Result:** Pass. No contradictions found. `11`'s "Handling Implementation Drift" section correctly defers to `04`'s conflict-resolution order rather than restating or altering it; its refusal criteria are a strict subset of situations already implied by the mandatory-evaluation principle in `01` (Principle 5) and the unifying test added to that principle during this revision — nothing in `11` invents a new standard the rest of the framework doesn't already imply.

### 7. The framework can be understood without access to the Sentinel repository

**Method:** re-read every document checking for a reference that only makes sense with Sentinel-specific knowledge (an actual endpoint name, an actual table name, a Sentinel-specific file path outside of explicitly-marked "(Explicit, source: ...)" evidence citations).
**Result:** Pass. Every Sentinel-specific detail that appears is inside an explicit evidence citation (marked `(Explicit, ...)` or `(Inferred)`) illustrating a *generalized* pattern — e.g., `INC-YYYY-NNN` is cited once in `06_naming_and_versioning.md` as an illustrative example of the general "business entity code" pattern, not as a requirement that a new project use that exact format. No document assumes the reader has Sentinel's actual `sdd/` tree open alongside it.

### 8. Runtime Verification — does the framework answer the core execution questions?

**Method:** pose each question directly and locate the specific document/section that answers it — an unanswerable question is a real gap, not a phrasing problem.

| Question | Answered by |
|---|---|
| How does an AI begin work? | `16_agent_runtime_model.md` — Idle → Task Received → Context Loading |
| How does it know what to read? | `12_context_loading_strategy.md`'s per-task-type tier matrix |
| How does it decide what to modify? | `04`'s Specification-First/ADR combined tree, executed in the Decision Making state (`16`) |
| How does it know validation is complete? | `05`'s L1–L5 decision tree; the Validation state's exit condition (`16`) is "all triggered levels pass" |
| How does it avoid duplicate documentation? | `13_concept_ownership_model.md`, checked before writing any fact |
| How does it know when to stop (task complete)? | The Completed state's entry condition (`16`): Drift Check run and Artifact Decision Matrix produced, with findings explicitly stated |
| When must a human become involved? | `11`'s refusal criteria plus its Request-Human-or-Continue decision tree; the Waiting for Human state's entry conditions (`16`) |
| How does an open-ended objective become concrete work? | `17_loop_orchestration_model.md` — Goal Intake → DoD → Cycle Planning → SDD Task Execution |
| How does Loop know when to stop? | `17_loop_orchestration_model.md` — Gate Outcomes and completion conjunction |
| How are Loop records written consistently? | `18_loop_artifact_templates.md` |

**Result:** Pass. Every question has a specific, locatable answer — none require synthesizing an answer from unstated implications across multiple documents.

## Residual, Explicitly Acknowledged Gaps (Not Failures — Scope Boundaries)

- This framework describes the methodology; it does not include standalone starter-kit files such as a literal `ADR-0000-template.md`. Loop templates are provided in `18_loop_artifact_templates.md` because Loop's usefulness depends on consistent cross-cycle traceability.
- The per-task-type context-loading matrix in `12_context_loading_strategy.md` is a generalized starting point, not exhaustive — `12`'s own closing section ("Building Your Own Matrix for a New Task Type") explicitly anticipates and provides the test for extending it, rather than claiming completeness.
- The Loop layer is still experimental. It has a documented rationale, activation rule, bounded lifecycle, and templates, but it has not yet met `14_evolution_rules.md`'s promotion evidence threshold.
- This audit was performed by the same process that authored the framework in this revision, not by an independent reviewer — treat a genuinely independent second pass (a different agent or human, without having authored the content) as a valuable future validation step, not yet performed.

## Next Audit Trigger

Re-run this checklist the next time any document in `loop-framework-v1/` is added, split, or substantially edited — per `14_evolution_rules.md`'s own reorganization-warrants-scrutiny principle, applied to this framework's own maintenance.
