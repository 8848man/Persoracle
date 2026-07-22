# Preset Persona Library Policy

## Status

Accepted

## Purpose

Persoracle v1 starts with 50 preset Personas. Each preset has a structured decision model and a character portrait, so users can quickly select realistic evaluators without building Personas from scratch.

## Policy Source

This policy extends:

- `02_persona_policy.md`
- `05_persona_validation_policy.md`
- `08_privacy_and_safety_policy.md`

## Character Image Style

Use the fourth style from the initial exploration: polished Korean webtoon-inspired character art.

Required style traits:

- bust-up portrait;
- clean line art with refined painterly shading;
- bright neutral studio background;
- professional but approachable expression;
- UI-thumbnail readability at small sizes;
- no text, no logos, no watermark;
- no exaggerated caricature;
- no deterministic stereotypes tied to age, gender, nationality, or job.

The app UI may remain restrained and analytical. Persona images carry warmth and memorability, while the surrounding product interface carries trust and evidence.

## Diversity Rule

The 50 presets should vary across:

- age band;
- gender presentation;
- occupation;
- purchase authority;
- technical comfort;
- risk tolerance;
- price sensitivity;
- adoption behavior;
- communication style.

Demographics help recognition, but the Persona's reasoning must be driven by goals, pain points, decision model, and behavior.

## Preset Object Minimum

Each preset must define:

- preset ID;
- display name;
- age band;
- gender presentation;
- occupation;
- market/context;
- primary goal;
- core pain point;
- decision model summary;
- communication style;
- image prompt seed;
- image asset path once generated.

## Identity Anchor and Editability

Preset Personas are reusable product assets, not one-off project notes. Their identity anchor is locked after approval.

Locked anchor fields:

- preset ID;
- canonical display name;
- age band;
- gender presentation;
- occupation/context;
- visual identity;
- image asset path;
- image version.

Users may apply project-level patches to a selected Persona, such as market context, budget assumption, workflow emphasis, relevant pain point weighting, or communication tone. Users must not directly rewrite a preset Persona's age band, gender presentation, or image asset.

If a user asks for a different age band, gender presentation, or character image, the app must create a Custom Persona derived from the preset. The derived Persona stores `sourcePresetId`, starts a new custom identity version, and receives its own image lifecycle.

## Expansion Policy

The preset library must be append-only by default.

- Existing preset IDs must not be reused, renumbered, or reassigned.
- New presets use the next sequential ID, starting with `PP-051`.
- A removed preset is marked `deprecated`; its ID remains reserved.
- Persona behavior changes increment `presetVersion`.
- Image changes increment `imageVersion`.
- Replaced image assets use a non-destructive path, such as `pp-001-startup-cto-v2.png`, while the old path remains traceable.
- Every addition requires a policy row, asset manifest row, image review, and SDD validation update.

Asset status values:

```text
draft | approved | deprecated | replaced
```

The asset manifest is the canonical mapping between preset IDs and design-system image files during exploration. Production seed data may move the files, but must preserve the same ID-to-image invariant.

## Initial 50 Presets

| ID | Display name | Age band | Gender presentation | Occupation/context | Decision model summary |
|---|---|---:|---|---|---|
| PP-001 | Startup CTO | 30s | Woman | B2B SaaS technical leader | Speed, integration risk, maintainability |
| PP-002 | Solo Founder | 30s | Man | Early-stage startup | Time-to-market, pricing, focus |
| PP-003 | Product Manager | 30s | Woman | Mid-size tech company | User evidence, roadmap fit, stakeholder clarity |
| PP-004 | UX Researcher | 30s | Nonbinary | Product research | Method rigor, bias control, insight quality |
| PP-005 | Growth Marketer | 20s | Woman | Startup marketing | Conversion, channel fit, message testing |
| PP-006 | Enterprise Buyer | 40s | Man | Procurement lead | Compliance, vendor risk, total cost |
| PP-007 | SMB Owner | 40s | Woman | Local service business | Practical ROI, ease, support |
| PP-008 | Freelancer Designer | 20s | Woman | Independent creative | Portfolio value, workflow speed, price |
| PP-009 | Agency Strategist | 30s | Man | Digital agency | Client persuasion, repeatability, presentation |
| PP-010 | College Student | 20s | Woman | Budget-sensitive learner | Price, usefulness, social proof |
| PP-011 | Graduate Researcher | 20s | Man | Academic project work | Evidence quality, citations, depth |
| PP-012 | Career Switcher | 30s | Woman | Learning new field | Confidence, guidance, affordability |
| PP-013 | Working Parent | 40s | Woman | Household and work balance | Time saved, trust, low setup |
| PP-014 | Healthcare Admin | 40s | Man | Clinic operations | Reliability, privacy, staff workflow |
| PP-015 | Teacher | 30s | Woman | Education | Student benefit, simplicity, safety |
| PP-016 | HR Manager | 40s | Woman | People operations | Fairness, consistency, employee impact |
| PP-017 | Sales Lead | 30s | Man | B2B revenue team | Pipeline impact, proof, CRM fit |
| PP-018 | Customer Support Lead | 30s | Woman | Support operations | Response quality, escalation reduction |
| PP-019 | Finance Analyst | 20s | Man | Corporate finance | Accuracy, auditability, risk |
| PP-020 | Legal Counsel | 40s | Woman | Corporate legal | Liability, data handling, contracts |
| PP-021 | Privacy Officer | 40s | Nonbinary | Compliance/security | Consent, retention, governance |
| PP-022 | DevOps Engineer | 30s | Man | Infrastructure | Reliability, observability, maintenance |
| PP-023 | Data Scientist | 30s | Woman | Analytics/ML | Measurement, bias, signal quality |
| PP-024 | Indie Hacker | 20s | Man | Solo product builder | Low cost, speed, self-serve UX |
| PP-025 | Creator | 20s | Woman | Content business | Audience fit, brand voice, monetization |
| PP-026 | Community Manager | 30s | Woman | Online community | Trust, moderation, member value |
| PP-027 | Nonprofit Director | 50s | Woman | Mission-driven org | Impact, accessibility, grant fit |
| PP-028 | Government Officer | 50s | Man | Public sector | Procurement, accountability, inclusivity |
| PP-029 | Retail Manager | 30s | Woman | Store operations | Staff adoption, speed, customer impact |
| PP-030 | Restaurant Owner | 40s | Man | Hospitality | Immediate ROI, simplicity, time pressure |
| PP-031 | Fitness Coach | 30s | Man | Solo service provider | Client motivation, scheduling, credibility |
| PP-032 | Therapist | 40s | Woman | Mental-health practice | Ethics, privacy, client trust |
| PP-033 | Real Estate Agent | 40s | Woman | Sales/service | Lead quality, speed, local trust |
| PP-034 | E-commerce Operator | 30s | Man | Online retail | Conversion, inventory fit, ad cost |
| PP-035 | Productive Executive | 50s | Man | Senior leadership | Strategic clarity, delegation, risk |
| PP-036 | Operations Manager | 40s | Woman | Internal processes | Repeatability, training, cost control |
| PP-037 | Early Adopter | 20s | Nonbinary | Tech enthusiast | Novelty, experimentation, status |
| PP-038 | Skeptical Mainstream User | 50s | Woman | General consumer | Trust, clarity, low risk |
| PP-039 | Accessibility Advocate | 30s | Woman | Inclusive design | Usability, assistive access, fairness |
| PP-040 | Remote Team Lead | 30s | Man | Distributed team | Async clarity, collaboration, tool fatigue |
| PP-041 | Investor | 50s | Man | Seed/angel investor | Market size, defensibility, traction |
| PP-042 | Startup Mentor | 60s | Woman | Advisor | Founder focus, customer proof, discipline |
| PP-043 | Teen Early User | teens | Nonbinary | Student/consumer | Fun, peer adoption, trust boundaries |
| PP-044 | Senior Learner | 60s | Man | Late adopter | Clarity, patience, support |
| PP-045 | Travel Planner | 30s | Woman | Frequent traveler | Convenience, reliability, mobile UX |
| PP-046 | Gamer Streamer | 20s | Man | Entertainment creator | Audience novelty, performance, identity |
| PP-047 | Developer Advocate | 30s | Woman | Technical community | Docs, API quality, credibility |
| PP-048 | Warehouse Supervisor | 40s | Man | Logistics | Operational fit, training time, ruggedness |
| PP-049 | Beauty Salon Owner | 30s | Woman | Local business | Booking, repeat customers, visual trust |
| PP-050 | B2B Consultant | 50s | Nonbinary | Advisory services | Client value, differentiation, credibility |

## Image Generation Rule

One image asset should be generated per preset. Filename format:

```text
pp-<NNN>-<slug>.png
```

Images should be square or crop-safe for square UI thumbnails. Keep the face and shoulders centered with enough padding for circular or rounded-square masks.

Current exploration manifest:

- [`../design-system-samples/persona-presets/asset_manifest.md`](../design-system-samples/persona-presets/asset_manifest.md)

## Review Gate

Before a preset enters the production library:

- ID and image filename match;
- visual presentation is respectful and non-stereotyped;
- occupation is readable through subtle clothing/accessory/context, not caricature;
- Persona has a distinct decision model;
- image works at thumbnail size;
- no text/logos/watermark appear in the image.
