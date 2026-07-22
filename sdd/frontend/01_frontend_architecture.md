# Frontend Architecture

## Technology Decision

The frontend uses Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui-style owned components, and TanStack Query where client-side server-state is needed. See [`03_technology_and_responsive_ui.md`](./03_technology_and_responsive_ui.md) and [`../architecture/decisions/ADR-0001-web-first-nextjs-nestjs-stack.md`](../architecture/decisions/ADR-0001-web-first-nextjs-nestjs-stack.md).

## Initial Route Layout

```text
app/
  (marketing)/
    page.tsx
  (app)/
    projects/
      new/
        page.tsx
      [projectId]/
        page.tsx
        personas/
          page.tsx
        validation/
          page.tsx
        interviews/
          [sessionId]/
            page.tsx
        insights/
          page.tsx
```

Public routes may exist for landing or sign-in later, but the product's primary first screen is project creation.

## State Ownership

| State | Owner |
|---|---|
| Project draft input | Project creation screen |
| Project Summary | Project detail data store |
| Persona selection/edit | Persona selection flow |
| Validation status/results | Validation view |
| Interview messages/state | Interview view |
| Insights | Insights view |

## UI Rules

- The first screen should let the user create a project, not read marketing copy.
- Persona recommendation should emphasize decision diversity.
- Hidden Cognitive Bias must not be displayed as an editable field.
- Interview UI should show the Persona and the originating validation opinion.
- Insights should be actionable and tied to source Persona(s).
- Every primary flow must be responsive from 360px mobile width upward.
- Mobile layouts are stacked; desktop layouts may use side-by-side comparison views.
- Use Server Components by default for read-only project/insight shells.
- Use Client Components for Persona editing, validation polling/progress, interview composer, and local form interactions.
