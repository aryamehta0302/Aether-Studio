# Architecture Overview

Aether Studio follows a feature-first architecture designed for enterprise AI operations. The application shell is intentionally thin: it composes routes, layouts, and shared presentation surfaces, while domain behavior remains inside feature folders and platform behavior remains in core.

## Structural Intent
- `app/` orchestrates routes and shells.
- `core/` owns infrastructure and platform capabilities.
- `features/` owns isolated business capabilities.
- `shared/` should only contain reusable UI and utility primitives.
- `docs/` records system knowledge and product intent.
- `brain/` stores project memory and milestone state.
- `.ai/` defines how future AI contributors should work.

## Mermaid: Architecture Diagram
```mermaid
flowchart TD
  U[Enterprise User] --> A[Next.js App Shell]
  A --> F1[Assistants Feature]
  A --> F2[Knowledge Feature]
  A --> F3[Prompt Studio Feature]
  A --> F4[Evaluations Feature]
  A --> F5[Replay / Review / Analytics]
  A --> C[Core Infrastructure]
  C --> DB[(Supabase PostgreSQL)]
  C --> AUTH[NextAuth]
  C --> AI[Gemini / Llama / Phi]
  C --> OBS[Logging / Telemetry / Events]
```

## Module Boundaries
- Features must not import another feature's business logic.
- Core can expose infrastructure abstractions but not feature rules.
- Shared code cannot encode domain behavior.
- All feature-specific contracts should live with the feature that owns them.

## Operating Principle
Any engineer should be able to understand the product by reading the product docs, the brain state, and the owning feature folder without tracing hidden cross-cutting logic.

## Milestone 1 Foundation Notes
- The application shell is now configured at the app layer.
- Shared shell components and UI primitives are centralized for reuse.
- Core infrastructure remains architecture-only and contains no business features.

## Milestone 2 Notes
- Authentication is now routed through NextAuth with Prisma-backed sessions.
- Workspace routes are protected by the proxy layer and RBAC helpers in core.
- The workspace shell now carries profile, workspace switching, command palette, and notification controls.