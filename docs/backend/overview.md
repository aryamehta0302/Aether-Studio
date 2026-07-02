# Backend Overview

The backend is responsible for enforcing the operating rules of Aether Studio. It must validate data, authorize actions, orchestrate domain services, and persist state while remaining thin enough to stay maintainable.

## Backend Responsibilities
- Authentication and authorization enforcement.
- Feature service orchestration.
- Repository access and transactional persistence.
- AI provider integration and normalization.
- Event emission, logging, and telemetry.
- Error translation into stable API contracts.

## Service Layer Approach
- Route handlers call feature services.
- Services own business decisions.
- Repositories only speak persistence.
- Core utilities provide infrastructure support.

## Operational Expectations
- Errors should be actionable and logged.
- Mutations should be auditable.
- Provider-specific behavior should be isolated behind adapters.
- Background work should be observable and recoverable.

## Milestone 1 Foundation Notes
- Backend infrastructure primitives are configured without feature business logic.
- HTTP, logging, validation, telemetry, caching, events, and permissions are all scaffolded for later feature integration.
- Core code is ready to host the service layer without leaking domain rules into infrastructure.

## Milestone 2 Notes
- Authentication is now represented by NextAuth handlers and session-aware route protection.
- Permission helpers in core now reflect enterprise workspace roles.
- Route handlers should continue to stay thin while delegating policy decisions to core and feature services.

## Mermaid: Backend Flow
```mermaid
flowchart TD
  RH[Route Handler] --> SVC[Feature Service]
  SVC --> AUTH[Authorization / Validation]
  SVC --> REPO[Repository]
  REPO --> DB[(PostgreSQL)]
  SVC --> AI[AI Provider Adapter]
  SVC --> EVT[Event Bus]
  SVC --> LOG[Logger / Telemetry]
```