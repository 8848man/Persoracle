# Persoracle Target Architecture Specification

## Status

This document defines the target architecture for Persoracle.

Every transformation phase MUST preserve the dependency rules and boundaries in this document. If a phase needs to change this architecture, the phase MUST update this document in the same commit and explain why the target changed.

See also:

- `00_master_plan.md` for mission and execution model.
- `02_phase_plan.md` for transformation order.
- `03_rules.md` for mandatory constraints.
- `05_definition_of_done.md` for final completion criteria.

## Architecture Principles

Persoracle MUST follow these principles:

- Architecture First: each phase MUST create or strengthen a boundary.
- Feature First: frontend code MUST be organized primarily by product feature.
- Layer Separation: backend code MUST be organized by runtime responsibility.
- Single Responsibility: each file MUST have one primary reason to change.
- Low Coupling: modules MUST depend on stable interfaces, not implementation details.
- High Cohesion: code that changes for the same reason SHOULD live together.
- Compatibility First: existing public behavior MUST remain stable during migration.

## Backend Architecture

Backend code MUST live under `MVP_v1/server/` except for the bootstrap file `MVP_v1/server.js`.

### Backend Layers

#### Bootstrap

Location:

```text
MVP_v1/server.js
```

Responsibilities:

- Create runtime config.
- Instantiate providers, services, controllers, routers, middleware, and static server.
- Create the HTTP server.
- Apply top-level error handling.
- Start listening on the configured host and port.

Restrictions:

- MUST NOT contain prompt text.
- MUST NOT contain route tables beyond router wiring.
- MUST NOT contain validation rules.
- MUST NOT contain provider HTTP calls.
- MUST NOT contain business logic.
- MUST remain under 100 lines unless a documented bootstrap boundary requires otherwise.

#### Routes

Location:

```text
MVP_v1/server/routes/
```

Responsibilities:

- Match HTTP method and path.
- Dispatch to a controller method.
- Return legacy API 404 responses for unknown `/api/*` paths.

Restrictions:

- MUST NOT read request bodies.
- MUST NOT construct service inputs.
- MUST NOT call providers.
- MUST NOT contain prompt text.
- MUST NOT contain business logic.

#### Controllers

Location:

```text
MVP_v1/server/controllers/
```

Responsibilities:

- Read HTTP request input.
- Call validation.
- Call services with validated input.
- Send HTTP responses.

Restrictions:

- MUST NOT contain prompt text.
- MUST NOT contain provider calls.
- MUST NOT implement business decisions.
- MUST NOT directly inspect AI provider response shapes.

#### Services

Location:

```text
MVP_v1/server/services/
```

Responsibilities:

- Orchestrate business use cases.
- Compose prompts from validated inputs.
- Call provider interfaces.
- Transform provider results only when the use case requires it.

Restrictions:

- MUST NOT read raw HTTP request objects.
- MUST NOT write HTTP responses.
- MUST NOT access environment variables directly.
- MUST NOT perform external network calls directly.

#### Providers

Location:

```text
MVP_v1/server/providers/
```

Responsibilities:

- Encapsulate external AI/provider communication.
- Own provider-specific request format.
- Own provider-specific response parsing.
- Convert provider failures into application errors with stable codes.

Restrictions:

- MUST NOT know HTTP route paths.
- MUST NOT know browser UI state.
- MUST NOT contain product workflow decisions.

Required provider boundary:

```text
service -> provider interface -> concrete provider
```

Gemini MUST remain behind the provider interface. Future OpenAI, Claude, or local model providers MUST be added as provider implementations, not as direct service HTTP calls.

#### Middleware

Location:

```text
MVP_v1/server/middleware/
```

Responsibilities:

- Cross-cutting HTTP concerns.
- CORS.
- Origin checks.
- Future request logging or security policy.

Restrictions:

- MUST NOT contain business logic.
- MUST NOT call services.
- MUST NOT call providers.

#### DTO

Location:

```text
MVP_v1/server/dto/
```

Responsibilities:

- Define transport shapes.
- Define AI response schemas.
- Define request and response DTO contracts when introduced.

Restrictions:

- MUST NOT validate runtime values.
- MUST NOT call services or providers.
- MUST NOT contain prompt text.

#### Validation

Location:

```text
MVP_v1/server/validation/
```

Responsibilities:

- Validate request payloads.
- Normalize input defaults.
- Return service-ready input objects.
- Throw application errors with stable codes and safe messages.

Restrictions:

- MUST NOT write HTTP responses.
- MUST NOT call providers.
- MUST NOT contain prompt text.

#### Config

Location:

```text
MVP_v1/server/config/
```

Responsibilities:

- Load environment variables.
- Resolve runtime host, port, model, API key accessors, body limits, and root paths.
- Provide immutable runtime config to bootstrap.

Restrictions:

- MUST NOT call services.
- MUST NOT call providers.
- MUST NOT know route paths.

#### Utils

Location:

```text
MVP_v1/server/utils/
```

Responsibilities:

- Low-level reusable helpers.
- HTTP JSON response utilities.
- Static file serving.
- Provider-independent parsing helpers when shared by multiple providers.

Restrictions:

- MUST NOT contain feature-specific business logic.
- MUST NOT own runtime policy unless no stronger layer exists.

## RESTful API Architecture

Persoracle MUST move toward resource-based RESTful APIs while preserving legacy compatibility.

Target resource examples:

```text
GET    /api/personas
GET    /api/personas/:id
GET    /api/projects/:id
PATCH  /api/projects/:id
POST   /api/projects/:id/summary
POST   /api/projects/:id/persona-recommendations
POST   /api/projects/:id/persona-validations
POST   /api/interviews
POST   /api/interviews/:id/messages
POST   /api/interviews/:id/summary
```

Legacy paths such as `/api/ai/project-summary` MUST remain compatible until a documented deprecation phase adds compatibility tests and migration routing.

RESTful migration rule:

- New RESTful routes MAY wrap the same controller/service use cases.
- Legacy routes MUST continue to call the same use cases.
- No route migration may change response shape without a compatibility plan.

## Frontend Architecture

Frontend code MUST move from `MVP_v1/app.js` into `MVP_v1/src/`.

### Entry Point

Location:

```text
MVP_v1/app.js
```

Final responsibility:

- Load/bootstrap the frontend application.
- Delegate initialization to `src/app/bootstrap.js`.

Restrictions:

- MUST NOT contain page rendering logic.
- MUST NOT contain feature state stores.
- MUST NOT contain I18N dictionaries.
- MUST NOT contain API calls.
- MUST NOT contain component templates.
- MUST remain under 150 lines when transformation is complete.

### App Layer

Location:

```text
MVP_v1/src/app/
```

Required modules:

```text
bootstrap.js
router.js
```

Responsibilities:

- Application initialization.
- Top-level event binding.
- Top-level route/screen selection.
- Feature module composition.

Restrictions:

- MUST NOT contain feature-specific business logic.
- MUST NOT contain reusable component internals.

### Feature Modules

Location:

```text
MVP_v1/src/features/
```

Required feature module pattern:

```text
features/<feature-name>/
  pages/
  components/
  services/
  state/
```

Feature modules MUST own code that changes because of that feature.

Initial target features:

- `project`
- `summary`
- `personas`
- `validation`
- `interview`
- `memo`
- `workspace`
- `settings`

### Pages

Location:

```text
MVP_v1/src/features/<feature>/pages/
```

Responsibilities:

- Compose feature components for one screen or major workflow section.
- Coordinate page-level rendering.
- Call feature services and state.

Restrictions:

- MUST NOT contain shared component internals.
- MUST NOT perform raw API fetch calls.

### Components

Location:

```text
MVP_v1/src/features/<feature>/components/
MVP_v1/src/shared/components/
```

Responsibilities:

- Render DOM for reusable UI units.
- Own local UI event handling for the component.
- Accept data and callbacks from pages or containers.

Required eventual components include:

- `PersonaCard`
- `PersonaChip`
- `PersonaSelector`
- `SummaryCard`
- `Toast`
- `Modal`
- `ProgressBar`
- `ProjectBriefForm`
- `InterviewDialog`
- `DecisionMemo`

### Frontend Services

Location:

```text
MVP_v1/src/features/<feature>/services/
MVP_v1/src/shared/services/
```

Responsibilities:

- API client usage.
- Feature business operations.
- Local deterministic fallback boundaries.

Restrictions:

- MUST NOT render DOM.
- MUST NOT own global UI state directly.

### State

Location:

```text
MVP_v1/src/features/<feature>/state/
MVP_v1/src/shared/state/
```

Responsibilities:

- Feature-specific state.
- State mutation functions.
- Persistence adapters where applicable.

Restrictions:

- MUST NOT render DOM.
- MUST NOT call provider-specific backend endpoints directly.

### Shared Layer

Location:

```text
MVP_v1/src/shared/
```

Allowed categories:

```text
components/
services/
utils/
constants/
i18n/
state/
```

Shared rule:

- Code MUST enter shared only after at least two features use it or after the target architecture explicitly requires it.
- Shared modules MUST NOT depend on feature modules.
- Shared modules MUST NOT become a dumping ground for unrelated code.

## Target Directory Structure

Target structure:

```text
MVP_v1/
  server.js
  server/
    routes/
    controllers/
    services/
    providers/
    middleware/
    validation/
    dto/
    config/
    utils/
  src/
    app/
      bootstrap.js
      router.js
    features/
      project/
        pages/
        components/
        services/
        state/
      summary/
        pages/
        components/
        services/
        state/
      personas/
        pages/
        components/
        services/
        state/
      validation/
        pages/
        components/
        services/
        state/
      interview/
        pages/
        components/
        services/
        state/
    shared/
      components/
      services/
      utils/
      constants/
      i18n/
      state/
```

Agents MAY add additional feature folders only when the feature boundary already exists in current behavior.

## Dependency Rules

Backend dependency rules:

- Routes MAY depend on controllers and HTTP utils.
- Controllers MAY depend on validation, DTO, services, and HTTP utils.
- Validation MAY depend on DTO and pure utils.
- Services MAY depend on DTO, providers, and pure utils.
- Providers MAY depend on config and provider-independent utils.
- Config MUST NOT depend on routes, controllers, services, or providers.

Frontend dependency rules:

- `src/app` MAY depend on features and shared.
- Features MAY depend on shared.
- Feature pages MAY depend on feature components, feature services, feature state, and shared.
- Feature components MAY depend on shared components and shared utils.
- Feature services MAY depend on shared services and shared utils.
- Shared MUST NOT depend on features.

Forbidden dependencies:

- Backend provider -> controller.
- Backend service -> raw HTTP request or response.
- Frontend shared -> feature.
- Frontend component -> raw fetch.
- Frontend state -> DOM element.

## Naming Conventions

General:

- File names MUST use kebab-case.
- Factory functions MUST use `create<Name>`.
- Modules MUST export named members using CommonJS until the project explicitly migrates module format.

Backend:

- Route modules: `<resource>-routes.js`.
- Controller modules: `<resource>-controller.js`.
- Service modules: `<feature>-service.js`.
- Provider modules: `<provider>-provider.js`.
- Validation modules: `<feature>-validation.js`.
- DTO modules: `<feature>-schemas.js` or `<feature>-dto.js`.

Frontend:

- Page modules: `<feature>-page.js`.
- Component modules: `<component-name>.js`.
- State modules: `<feature>-store.js`.
- Service modules: `<feature>-service.js`.
- API clients: `<resource>-api.js`.
- I18N modules: `<locale>.js` or `messages.js`.

## Architecture Boundary Test

Before committing any phase, the agent MUST answer:

- Which boundary did this phase create or strengthen?
- Which file got smaller because responsibility moved to the correct layer?
- Which layer now owns the moved responsibility?
- Which public behavior proves compatibility was preserved?

If the answer is unclear, the phase is not architecture work and MUST NOT be committed.
