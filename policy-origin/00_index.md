# Persoracle Policy Origin Index

This directory is the canonical home for Persoracle's product and AI-persona policies. These policies are upstream of the service app SDD tree: `sdd/` may reference them, but should not duplicate full policy text.

## Source Concept

- [`../persoracle_concept.md`](../persoracle_concept.md) - original service concept summary used as the policy source.

## Policy Set

| File | Purpose |
|---|---|
| [`01_policy_evaluation.md`](./01_policy_evaluation.md) | Evaluation of the original root policy drafts and the changes made in this policy-origin set |
| [`02_persona_policy.md`](./02_persona_policy.md) | Canonical Persona object, lifecycle, editability, and quality rules |
| [`03_persona_interview_policy.md`](./03_persona_interview_policy.md) | Canonical follow-up interview policy and context/state rules |
| [`04_project_context_policy.md`](./04_project_context_policy.md) | Project Summary policy, because all validation and interview behavior depends on this context |
| [`05_persona_validation_policy.md`](./05_persona_validation_policy.md) | Persona recommendation and first-pass validation output rules |
| [`06_insight_extraction_policy.md`](./06_insight_extraction_policy.md) | Interview/validation insight extraction, storage, and ranking rules |
| [`07_persona_graph_policy.md`](./07_persona_graph_policy.md) | Persona Library, Custom Persona, Community Validation, and Persona Graph governance |
| [`08_privacy_and_safety_policy.md`](./08_privacy_and_safety_policy.md) | Data minimization, anonymization, stereotype prevention, and AI-output safety rules |
| [`09_preset_persona_library_policy.md`](./09_preset_persona_library_policy.md) | Initial 50 preset Personas and character-image style policy |

## Ownership Rule

When a policy fact conflicts with a service implementation spec, resolve the policy first, then update the SDD document that references it. The implementation spec describes how the app implements the policy; this directory owns the policy itself.

## Archived Drafts

| File | Purpose |
|---|---|
| [`archive/2026-07-21_persona_policy_original.md`](./archive/2026-07-21_persona_policy_original.md) | Original root `persona_policy.md` draft before relocation/improvement |
| [`archive/2026-07-21_persona_interview_policy_original.md`](./archive/2026-07-21_persona_interview_policy_original.md) | Original root `persona_interview_policy.md` draft before relocation/improvement |
