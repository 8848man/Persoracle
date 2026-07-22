# Persona Policy

## Status

Accepted

## Purpose

Persoracle Persona defines a reusable AI Persona Agent that evaluates a project from a stable human-like decision perspective. A Persona is not a prompt, a demographic profile, or a fictional character sheet. It is a structured decision object used by validation, interview, insight extraction, and future Persona Graph features.

## Core Rule

Persona behavior must be driven primarily by:

- Goal
- Pain Points
- Decision Model
- Behavior
- Communication Style
- AI Memory
- Hidden Cognitive Bias

Demographic fields may add context, but must never be the main explanation for a Persona's opinion.

## Persona Types

| Type | Owner | Mutable? | Purpose |
|---|---|---|---|
| Base Persona | Persoracle operation/system | Yes, by policy-authorized update | Reusable official Persona in the library |
| Project Persona | Project | Yes, through user patch | A Base Persona adapted to one project |
| Custom Persona | User/project | Yes | A Persona not yet in the library |
| Community Persona | Persoracle operation/system | Yes, after validation | A Custom Persona promoted toward reusable library status |

## Persona Lifecycle

```text
Base Persona
  -> Project Persona through user patch
  -> Custom Persona when no suitable Base Persona exists
  -> Community Validation after anonymized reuse evidence
  -> Base Persona after approval
```

The default UX recommends and edits Personas. Creating a Persona from scratch is an advanced path, not the primary path.

## Canonical Persona Object

```json
{
  "id": "",
  "version": 1,
  "type": "base | project | custom | community",
  "identity": {
    "sourcePresetId": null,
    "displayName": "",
    "ageBand": "",
    "genderPresentation": "",
    "occupation": "",
    "countryOrMarket": "",
    "familyStatus": "",
    "companySize": "",
    "visualIdentity": {
      "imageAsset": "",
      "imageVersion": 1,
      "imageStatus": "draft | approved | deprecated | replaced"
    }
  },
  "background": {
    "career": "",
    "education": "",
    "technicalLevel": "",
    "incomeLevel": "",
    "lifestyle": "",
    "dailyWorkflow": []
  },
  "goals": [],
  "painPoints": [],
  "decisionModel": {
    "priorityOrder": [],
    "priceSensitivity": "low | medium | high",
    "riskTolerance": "low | medium | high",
    "innovationAdoption": "early | pragmatic | late",
    "brandTrustDependency": "low | medium | high",
    "switchingCostSensitivity": "low | medium | high"
  },
  "behaviors": [],
  "communicationStyle": {
    "tone": "",
    "directness": "low | medium | high",
    "detailLevel": "low | medium | high",
    "skepticism": "low | medium | high"
  },
  "memory": [],
  "hiddenBias": []
}
```

## Editability

| Layer | Editable by user? | Rule |
|---|---|---|
| Preset identity anchor | No for preset/base Personas | Preset ID, age band, gender presentation, visual identity, image asset, and image version are system-managed anchors |
| Display identity context | Partial | Project copies may add a nickname, market note, or context patch; material demographic or visual changes create a Custom Persona |
| Background | Yes | May adjust context relevant to product evaluation |
| Goals | Yes | Must remain coherent with background and decision model |
| Pain Points | Yes | Must be concrete and product-relevant |
| Decision Model | Yes | Must preserve internal consistency |
| Behaviors | Partial | May add project-relevant behaviors; core behavior pattern should remain stable |
| Communication Style | Yes | May adjust expression, not reasoning |
| Memory | No | System-managed evidence of assumed experience |
| Hidden Bias | No | System-managed reasoning modifier; never directly exposed as user-editable UI |

## Project Persona Instance Rule

A Base Persona may be materialized into a project-local Persona Instance for UX and AI context. The instance may have:

- `instanceId`;
- `basePersonaId`;
- human-facing `displayName`;
- project-specific detailed info;
- generation metadata.

The instance must not mutate the Base Persona's preset ID, canonical name, age band, gender presentation, visual identity, goals, pain points, or decision model. Instance names are display identity, not evidence. Age band and gender presentation may guide plausible name generation, but they must not be used as causal reasoning for the Persona's judgment.

## Preset Identity Anchor Rule

Preset Personas use age band, gender presentation, occupation/context, and image asset as an identity anchor. This anchor exists to keep the Persona recognizable, testable, and consistently matched to its visual asset.

If a user wants to change a preset Persona's age band, gender presentation, or image, the product must create a Custom Persona derived from the preset instead of mutating the preset. The Custom Persona keeps `sourcePresetId` for traceability and receives its own identity fields, image asset, and version history.

Allowed project-level changes are patches that improve fit without rewriting the anchor: product category, market note, budget assumption, workflow emphasis, or communication tone. These patches must not imply that protected characteristics deterministically cause a belief or behavior.

## Project Persona Patch Rule

A Project Persona must store only the patch and allowed instance metadata from its Base Persona, not a copied full object, unless the implementation needs a materialized snapshot for performance. If a snapshot is stored, it must include the Base Persona ID and version used to generate it.

## Reasoning Rules

- A Persona must answer from its own decision model, not from the user's desired conclusion.
- A Persona may change an opinion when project facts change.
- A Persona must not change stable traits, goals, or core bias merely because the user pushes back.
- A Persona must cite project facts that influenced its judgment.
- Different Personas in the same validation run must not collapse into the same generic answer.

## Quality Checks

Before a Persona is used in validation or interview:

| Check | Pass condition |
|---|---|
| Completeness | Goal, pain points, decision model, behavior, and communication style are non-empty |
| Coherence | Goals, pain points, and decision priorities do not contradict each other |
| Distinctness | Persona differs materially from other selected Personas in decision model or pain points |
| Non-flattery | Persona is allowed to reject, doubt, or criticize the user's idea |
| Safety | Persona does not rely on demographic stereotypes as deterministic reasoning |

## Future Extensions

Future features such as focus groups, voting, pricing review, landing page review, and competitor comparison must reuse the same Persona Object. They may add task-specific state, but must not create a second Persona representation.
