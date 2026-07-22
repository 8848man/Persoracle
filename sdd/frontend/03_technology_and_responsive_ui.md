# Frontend Technology and Responsive UI

## ADR

Canonical technology decision: [`../architecture/decisions/ADR-0001-web-first-nextjs-nestjs-stack.md`](../architecture/decisions/ADR-0001-web-first-nextjs-nestjs-stack.md)

## Frontend Stack

| Concern | Choice | Rule |
|---|---|---|
| Framework | Next.js App Router | Use for web app routing, layouts, server rendering, and route-level organization |
| Language | TypeScript | All app code and API client types must be typed |
| UI runtime | React | Use Server Components by default where no browser state is needed; use Client Components for interaction |
| Styling | Tailwind CSS | Use mobile-first responsive utilities and project design tokens |
| Component base | shadcn/ui-style owned components | Copy/adapt components into the repo; do not treat visual components as opaque package internals |
| Server state | TanStack Query | Use in interactive client views that call backend APIs |

## Web-First, Mobile-Usable Rule

Persoracle is a web product first. Mobile support means responsive browser UI, not native app implementation.

Every primary workflow must work at:

- mobile width: 360px and up;
- tablet width: 768px and up;
- desktop width: 1024px and up.

## Responsive Layout Rules

- Build mobile layout first, then enhance at larger breakpoints.
- Avoid desktop-only hover requirements for core actions.
- Keep Persona cards scannable on mobile by collapsing secondary detail.
- Interview view must keep the message composer visible and usable on mobile.
- Validation results must support stacked mobile cards and desktop comparison tables.
- Insight views must preserve source Persona and evidence on small screens.

## Route Groups

```text
app/
  (marketing)/
  (app)/
    projects/
      new/
      [projectId]/
        personas/
        validation/
        interviews/[sessionId]/
        insights/
```

## Component Boundaries

| Component group | Responsibility |
|---|---|
| project-summary | Project Summary review and unknowns |
| persona-card | Persona identity, decision model summary, edit entry |
| persona-editor | Allowed Persona patch fields |
| validation-result | Persona verdict, objections, adoption reasons |
| interview-thread | Messages, Persona State, composer |
| insight-list | Insight ranking, source, status |

## State Rules

- Use URL state for selected project and major tabs.
- Use TanStack Query for server state from backend APIs.
- Use local component state for transient form inputs.
- Do not store hidden Persona bias in frontend state.
- Do not store full interview transcripts beyond the active session window unless the backend exposes transcript retention.

## Accessibility Rules

- All primary actions must be keyboard reachable.
- Validation verdicts cannot rely on color alone.
- Persona cards must expose readable labels for intent, confidence, and objections.
- Interview composer must have a real label and submit behavior.

## Validation

Frontend changes must pass:

- L1: TypeScript/lint/build.
- L4: API consumer compatibility when backend contracts change.
- L5: responsive checks for project creation, Persona selection, validation result, interview, and insight flows.
