# Database Overview

The database layer supports operational records for assistants, prompts, knowledge sources, evaluations, feedback, deployments, and platform users. It must preserve traceability between a user action, a versioned artifact, and the resulting operational outcome.

## Data Modeling Principles
- Model versioned business artifacts explicitly.
- Keep auditability first-class.
- Prefer stable identifiers and time-based history over destructive updates.
- Separate operational entities from analytics aggregates.
- Normalize core records before optimizing read models.

## Conceptual Entities
- Workspaces and tenants.
- Users and memberships.
- Assistants.
- Prompt versions.
- Knowledge sources and ingestion runs.
- Evaluation runs and result rows.
- Conversation replays and feedback items.
- Release/deployment records.
- Audit events.

## Mermaid: Conceptual Data Model
```mermaid
erDiagram
  WORKSPACE ||--o{ ASSISTANT : owns
  WORKSPACE ||--o{ USER_MEMBERSHIP : contains
  ASSISTANT ||--o{ PROMPT_VERSION : versioned_by
  ASSISTANT ||--o{ KNOWLEDGE_SOURCE : uses
  ASSISTANT ||--o{ EVALUATION_RUN : measured_by
  ASSISTANT ||--o{ CONVERSATION_REPLAY : inspected_by
  PROMPT_VERSION ||--o{ RELEASE : deployed_as
  EVALUATION_RUN ||--o{ EVALUATION_RESULT : produces
  WORKSPACE ||--o{ AUDIT_EVENT : records
```

## Migration Strategy
- Treat schema changes as product changes.
- Document every migration intent.
- Prefer backward-compatible transitions when possible.
- Preserve historical data for operational review and compliance.

## Milestone 1 Foundation Notes
- Prisma is configured with datasource and generator scaffolding only.
- No application models have been introduced yet.
- Seed and migration entrypoints are prepared for later milestones.

## Milestone 2 Notes
- Auth now expects Prisma-backed NextAuth tables for users, accounts, sessions, and verification tokens.
- Workspace membership and role data should remain explicit and auditable.
- Schema changes for auth should be treated as release changes.