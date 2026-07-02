# API Overview

Aether Studio APIs are expected to be route-handler driven, typed, predictable, and designed for enterprise client behavior. The product is not a public developer platform, so API design prioritizes consistency, safety, and maintainability over external flexibility.

## API Design Rules
- Use explicit request and response contracts.
- Return structured error payloads with stable codes.
- Favor server-side authorization checks on every mutating route.
- Keep route handlers thin and push business logic into feature services.
- Preserve idempotency where workflow semantics require it.

## Contract Shape
Typical responses should include:
- `data` for the successful payload.
- `error` for machine-readable failure details.
- `meta` for pagination, versioning, or trace context where required.

## Error Policy
- Validation errors should be field-specific.
- Authorization failures should be distinguishable from not-found failures.
- Infrastructure failures should be logged with correlation context.

## Mermaid: Request Flow
```mermaid
sequenceDiagram
  participant UI as App UI
  participant RH as Route Handler
  participant SVC as Feature Service
  participant CORE as Core Infrastructure
  participant DB as Database

  UI->>RH: request
  RH->>SVC: typed input
  SVC->>CORE: validate / authorize / prepare
  CORE->>DB: persistence query
  DB-->>CORE: result
  CORE-->>SVC: domain result
  SVC-->>RH: response model
  RH-->>UI: typed payload
```

## API Governance
Any new API must document:
- Purpose
- Owning feature
- Input schema
- Output schema
- Error cases
- Authorization requirements
- Audit and telemetry expectations

## Milestone 1 Foundation Notes
- No production business APIs exist yet.
- Future route handlers should remain thin and defer business decisions to feature services.
- This foundation milestone only prepares the contract surface and error policy.

## Milestone 2 Notes
- Auth route handlers are now present for NextAuth session flows.
- Protected workspace routes should return clear unauthorized redirects rather than ambiguous failures.
- API contracts for later milestones should remain explicit about role checks and session context.