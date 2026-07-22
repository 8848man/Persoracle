# Persona System Spec

## Policy Source

Canonical policy: [`../../policy-origin/02_persona_policy.md`](../../policy-origin/02_persona_policy.md)

## App Responsibility

The app must store, retrieve, edit, and pass Persona Objects as structured data. Prompt-only personas are not allowed.

## Persona Representation

Minimum implementation fields:

- id
- version
- type
- identity
- background
- goals
- painPoints
- decisionModel
- behaviors
- communicationStyle
- memory
- hiddenBias

## Project Persona Patch

When a user edits a Base Persona, store:

- basePersonaId
- basePersonaVersion
- patch fields
- resulting Project Persona ID

The implementation may materialize a merged snapshot for runtime performance, but the source relationship must remain traceable.

## Quality Gate

Before a Persona can be used in validation:

- required layers are complete;
- decision model is coherent;
- editability rules were enforced;
- hidden bias is not exposed as user-editable UI;
- Persona is distinct enough from other selected Personas.
