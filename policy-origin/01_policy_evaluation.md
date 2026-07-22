# Policy Evaluation and Improvement Notes

## Basis

Reviewed source files:

- `persoracle_concept.md`
- original `persona_policy.md`
- original `persona_interview_policy.md`

## Overall Evaluation

The original policy drafts correctly identify the product's strongest idea: Persoracle Personas are not prompts or lightweight profiles, but reusable AI Persona Agents whose value comes from decision models, goals, pain points, behavior, memory, and stable bias.

The drafts also correctly separate Persona Interview from general AI chat. Interview is a follow-up workflow after Persona Validation, not an open-ended assistant conversation.

## Strengths Preserved

- Persona as structured object, not prompt prose.
- Base Persona -> Project Persona -> Custom Persona -> Community Validation -> Base Persona lifecycle.
- Decision Model as the most important layer.
- Persona personality remains stable while opinion may change as project facts change.
- Token minimization through Project Summary, Conversation Summary, recent messages, and Persona State.
- Full chat history is not the product asset; insights and Persona Graph are.

## Gaps Closed

| Gap | Resolution |
|---|---|
| Project Summary was described in concept but had no policy owner | Added `04_project_context_policy.md` |
| Persona Validation flow lacked a policy distinct from Persona object design | Added `05_persona_validation_policy.md` |
| Insight Extraction was present in concept/interview but not governed | Added `06_insight_extraction_policy.md` |
| Persona Graph/community promotion was a vision, not an operational policy | Added `07_persona_graph_policy.md` |
| Hidden bias and demographic personas could create stereotype risk | Added `08_privacy_and_safety_policy.md` |
| Root files could become duplicate sources of truth | Converted root policy files into relocation stubs |

## Required Improvements Applied to Persona Policy

- Clarified immutable vs editable layers.
- Added minimum schema expectations rather than only conceptual layer names.
- Added persona quality checks: decision consistency, behavioral distinctness, non-flattery, and evidence-grounded opinions.
- Separated stable traits from project-specific patches.
- Added explicit prohibition against changing Persona identity to satisfy the user.

## Required Improvements Applied to Persona Interview Policy

- Clarified that every interview must originate from a validation result.
- Added interview state transition rules.
- Added allowed and forbidden context.
- Added compression triggers and summary requirements.
- Added termination outputs: interview summary, insight candidates, purchase-intent change, and recommended project improvements.

## Remaining Product Decisions

These are intentionally not decided in policy-origin because they require product or implementation choice:

- Exact number and names of initial Base Personas.
- Paid/free plan limits for interviews and validations.
- Whether Community Persona promotion is automated, human-reviewed, or hybrid in v1.
- Exact model/provider and token budget.
- Whether Hypora integration ships in v1 or later.
