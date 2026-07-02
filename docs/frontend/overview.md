# Frontend Overview

The frontend is the enterprise operator surface for Aether Studio. It should feel calm, dense, and intentional, with clear hierarchy and minimal visual noise.

## Frontend Goals
- Reduce cognitive load for users managing many AI assets.
- Make operational state obvious at a glance.
- Support fast scanning of tables, metrics, timelines, and version histories.
- Keep interaction patterns predictable.

## Implementation Principles
- Prefer server components for static or data-heavy surfaces.
- Keep client components narrow and interaction-specific.
- Reuse shared UI primitives instead of duplicating presentation logic.
- Use accessible color contrast and keyboard-friendly controls.
- Maintain responsive layouts for executive and operator workflows.

## UI Tone
The interface should feel like enterprise software from Stripe, Linear, Vercel, GitHub Enterprise, Notion, Retool, or Atlassian: premium, quiet, legible, and reliable.

## Mermaid: User Journey
```mermaid
flowchart LR
  L[Login] --> D[Dashboard]
  D --> A[Assistants]
  D --> K[Knowledge]
  D --> P[Prompt Studio]
  D --> E[Evaluations]
  D --> R[Release Center]
  D --> N[Analytics]
```

## Frontend Quality Bar
- No placeholder screens.
- No decorative clutter without function.
- No ambiguous interaction states.
- Every screen must support the platform's operational narrative.

## Milestone 1 Foundation Notes
- The application shell, theme tokens, and provider stack are in place.
- Workspace routes are placeholder-only and exist to establish navigation boundaries.
- Shared shell components are the primary reusable frontend primitives for later features.

## Milestone 2 Notes
- The shell now exposes session-aware profile and workspace controls.
- Sign-in and unauthorized screens are branded entry points rather than empty placeholders.
- Command palette and notification affordances are embedded in the workspace chrome.