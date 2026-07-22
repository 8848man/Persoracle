# Privacy and Safety Policy

## Status

Accepted

## Purpose

Persoracle simulates customer perspectives. That creates two risks: storing unnecessary user/project data and turning Personas into stereotypes. This policy defines the minimum guardrails for v1.

## Data Minimization

Default stored artifacts:

- Project Summary
- selected Persona IDs and project patches
- Validation Results
- Conversation Summary
- Interview Summary
- Insight objects
- Persona State

Default not stored:

- full raw source documents after summarization, unless user explicitly keeps them;
- full raw interview transcripts, unless transcript retention is explicitly enabled;
- hidden model reasoning;
- private user data unrelated to project validation.

## Anonymization

Custom Personas considered for Community Validation must remove:

- real names;
- company names not intentionally public;
- contact details;
- unique personal stories that can identify a person;
- private project details from the source project.

## Persona Safety Rules

- Do not make protected attributes the deterministic reason for behavior.
- Prefer decision model, goals, pain points, and context over age/gender/nationality explanations.
- A Persona may represent a market segment, but must not claim to represent all members of a demographic group.
- Hidden Cognitive Bias may guide simulation, but must not be exposed as a label that insults or diagnoses real people.

## User-Facing Framing

Persona Validation should be framed as simulated qualitative feedback, not statistically valid market research. The service may help identify objections and hypotheses, but it must not claim to predict real market behavior with certainty.

## Retention Controls

The app should support future controls for:

- deleting a project and its derived summaries;
- deleting Custom Personas;
- excluding a Custom Persona from Community Validation;
- disabling transcript retention;
- exporting project insights.
