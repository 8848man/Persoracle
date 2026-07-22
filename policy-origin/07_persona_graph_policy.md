# Persona Graph Policy

## Status

Experimental

## Purpose

Persona Graph is the long-term asset of Persoracle: a growing network of Persona definitions, behavior evidence, validation patterns, and reusable decision models.

## Graph Nodes

Initial graph nodes:

- Base Persona
- Custom Persona
- Community Persona
- Decision Model
- Pain Point
- Behavior Pattern
- Validation Result
- Insight

## Promotion Path

```text
Custom Persona
  -> anonymized candidate
  -> usage/quality review
  -> Community Persona
  -> Base Persona
```

## Promotion Criteria

A Custom Persona may be considered for promotion when:

- it is used across multiple projects or repeatedly requested;
- it has a coherent decision model;
- it produces distinct feedback compared with existing Base Personas;
- it contains no private user data;
- it passes safety and stereotype checks in `08_privacy_and_safety_policy.md`.

## Versioning

Base Personas and Community Personas must carry versions. Validation results and interview summaries should record the Persona version used, so older insights remain interpretable after a Persona evolves.

## Governance Rules

- Do not promote raw user-created Personas without anonymization.
- Do not merge Personas solely because their identity demographics are similar.
- Merge or relate Personas based on decision model, pain points, and behavior patterns.
- Keep a deprecated Persona discoverable if historical insights reference it.

## v1 Boundary

Persona Graph is a strategic direction. The v1 service app only needs enough structure to store Persona IDs, versions, validation results, and insights without blocking future graph expansion.
