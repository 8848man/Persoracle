# Validation

## Validation Levels

| Level | Triggered by | Required evidence |
|---|---|---|
| L1 Syntax | Every code/config change | compile, typecheck, lint, import, or equivalent |
| L2 Contract | API/schema/context packet change | contract examples match implementation |
| L3 Behavioral | Persona, validation, interview, insight logic | behavior matches policy-origin and domain specs |
| L4 Integration | Cross-layer behavior | producer/consumer both updated |
| L5 Product | User-visible flow | screen flow works from user's perspective |

## SDD Drift Check

Every task closes by checking:

1. implementation still matches SDD specs;
2. SDD specs still reference current policy-origin;
3. policy-origin was updated if product behavior changed;
4. backend/frontend/AI contracts remain aligned;
5. obsolete docs were archived or marked moved.

## Artifact Decision Matrix

| Artifact | Change? | Reason |
|---|---|---|
| Policy Origin | Yes / No | ... |
| SDD Spec | Yes / No | ... |
| ADR | Yes / No | ... |
| Release | Yes / No | ... |
| Validation | L1-L5 | ... |
