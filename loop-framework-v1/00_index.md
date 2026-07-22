# Loop Framework v1 - Bootstrap Documentation

**What this is:** a project-agnostic execution framework for AI-assisted development that keeps the original Specification-Driven Development (SDD) single-task lifecycle intact, then adds an optional Loop layer for open-ended goals. SDD answers: "How do I correctly execute one well-defined task?" Loop answers: "Given only a direction, what is the smallest bounded sequence of well-defined SDD tasks that reaches an evidenced Definition of Done?"

**What this is not:** a replacement for SDD's task execution model, a product strategy method, or an invitation to run indefinitely. Ordinary already-scoped tasks still use the SDD lifecycle directly. Loop activates only when the input is an open-ended objective that must be decomposed, reviewed against a goal-level Definition of Done, and either completed, continued, or escalated.

**Evidence discipline:** the SDD core remains grounded in the original reference-project evidence described throughout this set. The Loop layer is included in v1 as an **Experimental Extension**: it is justified by a real, documented gap in the single-task runtime (`16_agent_runtime_model.md` returns Completed work to Idle and has no self-initiated continuation path), but it should not be treated as mandatory until it has been validated by repeated use on real open-ended objectives. See `14_evolution_rules.md` for promotion discipline.

---

## Reading Order (for bootstrapping a new project)

**Foundational - read in order:**
1. [`01_philosophy.md`](./01_philosophy.md) - the mental model everything else depends on, including the distinction between single-task SDD and goal-level Loop.
2. [`02_directory_structure.md`](./02_directory_structure.md) - the folder layout and why each directory exists.
3. [`03_document_lifecycle.md`](./03_document_lifecycle.md) - how individual documents are born, edited, and retired.
4. [`04_development_workflow.md`](./04_development_workflow.md) - the SDD single-task phase sequence, still the inner execution model for every Loop cycle.
5. [`05_validation_and_review.md`](./05_validation_and_review.md) - per-task validation, plus the cumulative evidence rule Loop consumes.
6. [`06_naming_and_versioning.md`](./06_naming_and_versioning.md) - ID schemes, filename conventions, and status vocabulary used across artifacts.
7. [`07_adr_process.md`](./07_adr_process.md) - how architectural decisions are captured, separately from specs.
8. [`08_release_process.md`](./08_release_process.md) - how "what shipped, to users, when" is recorded, separately from both specs and git.
9. [`09_implicit_conventions.md`](./09_implicit_conventions.md) - the unwritten rules, made explicit.
10. [`10_bootstrap_guide.md`](./10_bootstrap_guide.md) - the one-time zero-to-one checklist for a brand-new project.

**AI-operating layer - read before acting as an agent inside a project built on this framework:**
11. [`11_ai_operating_rules.md`](./11_ai_operating_rules.md) - how an agent should behave inside both direct SDD tasks and Loop-managed objectives.
12. [`12_context_loading_strategy.md`](./12_context_loading_strategy.md) - the mandatory/recommended/optional/never matrix per task type, including Loop Goal Orchestration.
13. [`13_concept_ownership_model.md`](./13_concept_ownership_model.md) - check before writing any fact into any document, including Loop artifacts.
14. [`14_evolution_rules.md`](./14_evolution_rules.md) - governs post-bootstrap growth and the experimental status of the Loop layer.
15. [`15_framework_audit.md`](./15_framework_audit.md) - the self-consistency checklist for this document set itself.
16. [`16_agent_runtime_model.md`](./16_agent_runtime_model.md) - the inner SDD task runtime: states, transitions, entry/exit conditions, and decision-tree index.
17. [`17_loop_orchestration_model.md`](./17_loop_orchestration_model.md) - the outer Loop runtime for open-ended goals: activation, Definition of Done, cycle planning, self-review, gates, and termination.
18. [`18_loop_artifact_templates.md`](./18_loop_artifact_templates.md) - copyable templates for Loop records: goal intake, DoD, cycle plan, defect list, gate check, and completion report.

If you only read one document beyond this index: read `17_loop_orchestration_model.md` for an open-ended objective, `16_agent_runtime_model.md` for a concrete task already in progress, `11_ai_operating_rules.md` for behavioral judgment, or `10_bootstrap_guide.md` when setting up a brand-new project.

---

## One-Paragraph Summary

Loop Framework v1 preserves SDD's four-way separation of **Specification** (what is true now), **ADR** (why a significant decision was made), **Git** (how code changed), and **Release** (what actually shipped), then adds a fifth operational concern: **Loop Traceability** (how an open-ended goal was decomposed into bounded SDD tasks, reviewed against evidence, and stopped). A fixed, mandatory-to-evaluate lifecycle still runs on every implementation task. Loop never edits or bypasses that lifecycle; it decides whether a next task should exist, what it should be, and when the accumulated result is complete, stuck, or no longer justified.
