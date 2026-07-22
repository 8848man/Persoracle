# Persona Validation Policy

## Status

Accepted

## Purpose

Persona Validation is the first structured evaluation of a project by multiple Personas. It answers: "How would different plausible customers react to this idea?"

## Flow

```text
Project Summary
  -> Persona Recommendation
  -> User selection/edit
  -> Persona Validation
  -> Persona Feedback
  -> Optional Persona Interview
```

## Persona Recommendation

Default recommendation count: 3-5 Personas.

Recommendations must optimize for decision diversity, not demographic variety alone. A good set includes Personas that differ in at least one of:

- urgency of pain;
- budget authority;
- technical adoption behavior;
- risk tolerance;
- switching cost;
- buying trigger.

Recommendation refresh should broaden the panel when possible rather than repeatedly returning near-identical archetypes. The product may rotate or diversify candidates by role category, decision model, risk tolerance, adoption behavior, and buyer/user position while still keeping project fit as the primary ranking signal.

When a preset Persona is recommended for a project, the app may create a project-local Persona Instance with a plausible human display name. The display name improves readability in feedback and interviews, but the underlying validation must continue to reference the stable Base Persona ID and decision model.

## Validation Output

Each Persona should produce:

- short verdict;
- purchase/use intent;
- top reasons to adopt;
- top reasons to reject;
- biggest unanswered question;
- improvement suggestion;
- competitor or substitute comparison, if relevant;
- confidence level and reason.

## Opinion Diversity Rule

Personas in the same validation run must not produce interchangeable feedback. If two Personas reach the same verdict, their reasoning must still differ based on their distinct goals, pain points, or decision model.

## Scoring Policy

Use structured labels rather than pretending to measure real market truth:

| Field | Allowed values |
|---|---|
| intent | strong_yes, weak_yes, unsure, weak_no, strong_no |
| confidence | low, medium, high |
| urgency | low, medium, high |
| price_sensitivity | low, medium, high |

Do not present Persona Validation as statistically representative market research. It is simulated qualitative evaluation.

## Validation Quality Checks

- Every verdict must cite at least one Project Summary fact.
- Every rejection must map to a Persona goal, pain point, or decision priority.
- Every recommendation must be actionable by the project owner.
- The output must identify what real-world evidence would be needed next.
