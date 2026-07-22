# Screen Flow

## 1. Project Creation

User inputs an idea, landing copy, MVP description, or project summary. App generates Project Summary.

## 2. Project Summary Review

User reviews compact summary and unknowns. Material edits update the Project Summary used by downstream AI calls.

## 3. Persona Recommendation

App recommends 3-5 Personas. User can select, remove, or edit allowed fields.

Recommendation refresh should visibly enter a loading state. In MVP v1, the recommended Persona card area should swap to skeleton cards with the same approximate footprint while the refresh is running.

Selecting a Persona from the full library dialog must register that Persona back into the recommended Persona page so the selected panel remains visible after the dialog closes or the page rerenders.

The full library dialog must keep its close control reachable while the user scrolls through long Persona lists.

Custom Personas should enter the flow with an anonymous visual identity by default unless the user later assigns a custom image.

## 4. Persona Validation

App shows each Persona's verdict, adoption reasons, objections, unanswered question, and recommendation.

## 5. Persona Interview

User opens a follow-up interview from a specific Persona Feedback item. The interface should preserve the fact that this is not general chat.

## 6. Insights

App shows extracted insights, source Personas, confidence, impact, and recommended actions.
