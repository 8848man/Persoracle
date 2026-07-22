# Loading and Interaction Policy

## Design Sample

Exploration artifact: [`../../design-system-samples/index.html`](../../design-system-samples/index.html)

## Loading Policy

| Situation | Required pattern |
|---|---|
| Static async container waiting for content | Skeleton matching the final layout footprint |
| User-triggered active work | Progress indicator with accessible progress value when determinate |
| Long AI job | Queued/running/completed/failed states; do not block the whole page |
| Button action in progress | Stable-size disabled button with inline progress meter |
| Background refresh | Keep existing content visible and mark refresh state locally |
| Empty Project Summary | Keep the summary component structure visible in a dimmed preview state with a centered Generate Summary CTA |
| Project Summary generation | Replace the summary preview with skeleton content only while generation is actively running |
| Persona recommendation refresh | Replace the recommended Persona cards with skeleton cards until the refreshed panel is ready |
| Feedback triggered inside a modal dialog | Show feedback inside the active dialog or otherwise above the dialog backdrop |

## Skeleton Rules

- Skeletons must reserve the same approximate space as final content.
- Skeletons are allowed for cards, tables, and panels that will be filled by API or AI output.
- Skeletons should not be used for active user-triggered work when progress can be shown.
- Skeleton motion must respect reduced-motion preferences.

## Progress Rules

- Use determinate progress when the backend exposes stages or percentage.
- Use visible queued/running state when true progress is unknown.
- Validation runs and insight extraction should show local progress in their panel, not a full-page loader.
- Progress events must not expose hidden Persona bias, provider traces, or hidden model reasoning.

## Dialog Rules

- Dialogs are for decisions, confirmations, source inspection, and focused editing.
- Non-blocking AI work stays in the page flow.
- Dialogs must have a close control, labelled title, and keyboard focus behavior.
- Long scrolling dialogs must keep the close control reachable while content scrolls.
- Toasts or limits triggered from dialog content must remain visible despite the modal backdrop.
- Do not hide critical validation progress behind a modal.
- Persona interview dialogs should keep the initial message area compact while only the opening message is present, then expand as the conversation grows.
- Persona interview pending copy must name the active Persona so the user can tell who is answering.

## Animation Rules

- Animation may clarify Persona networks, validation progress, or evidence mapping.
- Animation must not be required to understand or operate the UI.
- Provide a motion toggle in exploratory/demo surfaces.
- Production implementation must respect `prefers-reduced-motion`.

## Design Concept Samples

| Concept | Direction | Best fit |
|---|---|---|
| Signal Lab | Precise research-console style | B2B users, evidence review, validation credibility |
| Persona Theatre | Vivid staged-feedback style | Persona differentiation, memorable early product identity |
| Decision Atlas | Dense product-analysis workspace | Power users, insight management, repeated project work |
