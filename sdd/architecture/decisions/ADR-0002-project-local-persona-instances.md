# ADR-0002 - Project-Local Persona Instances

## Status

Accepted

## Date

2026-07-22

## Affects Specs

- `policy-origin/02_persona_policy.md`
- `policy-origin/05_persona_validation_policy.md`
- `sdd/persona/01_persona_system_spec.md`
- `sdd/persona/02_validation_and_interview_spec.md`
- `sdd/frontend/05_mvp_v1_local_storage_spec.md`

## Context

Persoracle ships with stable preset Personas and matched avatar assets. Those presets are useful as reusable decision objects, but the MVP felt too abstract when the UI showed only archetype names such as `Legal Counsel`, `Indie Hacker`, or `SMB Owner`.

Users need the Persona page, validation result, and interview flow to feel like they are interacting with plausible people. At the same time, preset IDs, canonical names, age bands, gender presentation, visual identity, and decision models must remain stable for image mapping, saved result references, policy traceability, and future Persona Graph expansion.

Recommendation refresh also should not repeatedly return near-identical Personas. It should broaden the evaluation panel by decision perspective, not by demographic variety alone.

## Decision

Use project-local Persona Instances for recommended and selected preset Personas.

Each instance is stored under the project and keyed by the stable Base Persona ID. The instance may contain:

| Field | Purpose |
|---|---|
| `instanceId` | Project-local instance identifier |
| `basePersonaId` | Stable preset or custom Persona ID |
| `baseName` | Canonical preset archetype name |
| `displayName` | Human-facing name used in UI, validation, insight, and interview copy |
| `ageBand` | Copied display anchor from the base Persona |
| `gender` | Copied display anchor from the base Persona |
| `locale` | Name generation locale |
| `source` | `auto`, `custom`, or future source marker |
| generation timestamp | Debugging and migration support |

The Base Persona remains the source of truth for avatar asset, canonical identity anchor, goal, pain, decision model, risk tolerance, price sensitivity, adoption behavior, and tags.

Recommendation refresh may rotate and diversify candidate selection by role category, decision model, risk tolerance, adoption behavior, buyer/user position, and project fit. Demographics are not a scoring objective.

## Rationale

Project-local instances make the product more legible without mutating reusable Persona definitions. A user can see `김지훈` or `Sarah Patel` in the flow while the system still references `PP-024 Indie Hacker` for policy, asset, and historical result stability.

This also gives future backend implementations a clean migration path: a validation run can reference both `basePersonaId` and `instanceId`, preserving what the user saw at the time of evaluation.

Keeping demographics as display anchors prevents the system from using age or gender as causal evidence. Age band and gender presentation may inform plausible name generation, but they must not explain a Persona's opinion.

Decision-diverse refresh improves validation quality because a useful panel should include different objections and buying triggers, such as end user, buyer, operator, technical reviewer, legal/privacy reviewer, or skeptical mainstream user.

## Alternatives Considered

| Alternative | Rejected because |
|---|---|
| Rename the Base Personas directly | Breaks stable policy names, image mapping, saved references, and future Persona Graph identity |
| Store full copied Persona objects per project | Creates drift and makes policy updates hard to propagate |
| Generate names only in the view layer | Makes validation, insights, and interviews inconsistent because stored outputs would not know the displayed name |
| Optimize refresh for demographic variety | Risks stereotyping and does not guarantee different decision models |
| Always rely on Gemini for diverse recommendations | Local fallback must remain usable when the AI proxy or provider is unavailable |

## Consequences

- UI surfaces should prefer `displayName` for user-facing copy and keep `baseName` as secondary context.
- Validation feedback should persist both Base Persona ID and Persona Instance metadata when available.
- AI context packets should include `displayName`, `baseName`, and `instanceId`.
- User-entered detailed info must remain project-local and must not mutate the Base Persona.
- Future backend schemas should model Persona Instance or Project Persona separately from Base Persona.
- Tests should verify that recommendation refresh broadens decision perspectives and that demographic fields are not used as causal evidence.
