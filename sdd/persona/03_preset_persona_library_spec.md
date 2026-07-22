# Preset Persona Library Spec

## Policy Source

Canonical policy: [`../../policy-origin/09_preset_persona_library_policy.md`](../../policy-origin/09_preset_persona_library_policy.md)

## Purpose

The app ships with 50 preset Personas so users can start validation quickly. Presets are selected and project-patched; changing locked identity fields creates a Custom Persona derived from the preset.

## Asset Directory

Exploration/generated assets live at:

```text
design-system-samples/persona-presets/
```

Review helpers:

- [`../../design-system-samples/persona-presets/index.html`](../../design-system-samples/persona-presets/index.html) - browser gallery
- [`../../design-system-samples/persona-presets/asset_manifest.md`](../../design-system-samples/persona-presets/asset_manifest.md) - canonical exploration mapping
- [`../../design-system-samples/persona-presets/persona-presets-overview.png`](../../design-system-samples/persona-presets/persona-presets-overview.png) - all 50 avatars at a glance

Production apps should move final approved assets into the frontend public asset tree when implementation begins.

## Preset Data Contract

```json
{
  "id": "PP-001",
  "presetVersion": 1,
  "displayName": "",
  "ageBand": "",
  "genderPresentation": "",
  "occupationContext": "",
  "primaryGoal": "",
  "corePainPoint": "",
  "decisionModelSummary": "",
  "communicationStyle": "",
  "identityLocked": true,
  "imageAsset": "",
  "imageVersion": 1,
  "imageStatus": "draft | approved | deprecated | replaced"
}
```

## Matching Invariant

The preset ID is the durable join key between policy, seed data, UI cards, and character assets.

- `PP-NNN` in policy and seed data must match image filename prefix `pp-nnn-`.
- Each active preset has exactly one active image asset.
- Each active image asset maps to exactly one active preset.
- Deprecated or replaced assets remain traceable but are not selected by default.
- Runtime import must fail validation when an active preset lacks an image, an image lacks a preset, or two active rows share the same ID.

## User Edit Behavior

- Users may adjust project-specific context and decision weighting through a Project Persona patch.
- Users may not directly edit preset age band, gender presentation, visual identity, image asset, or image version.
- Requests to change locked identity fields create a Custom Persona with `sourcePresetId`.
- Custom Personas can define their own age band, gender presentation, and image lifecycle.

## Extension Flow

1. Assign the next unused ID, starting with `PP-051`.
2. Add the policy table row and structured seed data.
3. Generate or assign one image asset using the approved style.
4. Add an asset manifest row.
5. Run ID/image validation.
6. Review for respectful, non-stereotyped visual presentation.

## UI Rules

- Persona preset cards show image, display name, occupation/context, decision-model summary, and one key objection.
- Cards must not display hidden cognitive bias.
- Filter controls may use occupation/context, technical comfort, buyer type, and decision profile.
- Age/gender presentation may appear in details, but should not be the primary filter in v1.

## Image Style

Use polished Korean webtoon-inspired character art:

- bust-up centered portrait;
- clean line art;
- refined painterly shading;
- bright neutral background;
- professional, approachable expression;
- no text, logos, watermark, or exaggerated caricature.

## Validation

Library changes require:

- all 50 preset IDs are unique;
- every preset has a matching image asset or explicit placeholder state;
- the asset manifest matches the policy IDs and avatar filenames;
- visual set has reasonable diversity without stereotype dependence;
- each preset differs in decision model from nearby presets.
