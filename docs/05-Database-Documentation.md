# 05 - Database Documentation

## 1. Cover Page
**Project Name:** Aether Studio  
**Version:** 1.0.0 | **Date:** July 2, 2026  
**Author:** Principal Software Architect  

## 2. Database Overview
Aether Studio utilizes a managed **PostgreSQL** database hosted on **Supabase**. The schema is managed exclusively via **Prisma ORM**, ensuring type safety between the database and application logic. Connection pooling is handled natively by Supabase PgBouncer (Port 6543) for runtime efficiency, while schema migrations run against the session pooler (Port 5432).

## 3. ER Diagram (Core Entities)
```mermaid
erDiagram
    Workspace ||--o{ Membership : contains
    Profile ||--o{ Membership : has
    Workspace ||--o{ Assistant : owns
    Assistant ||--o{ PromptVersion : contains
    PromptVersion ||--o{ Review : undergoes
    PromptVersion ||--o{ Release : deployed_in
```

## 4. Key Tables & Descriptions
- **Profile:** Contains user identity data linked 1:1 with Supabase Auth users.
- **Workspace:** Multi-tenant isolation boundary. All operational data belongs to a single Workspace.
- **Membership:** Associates a Profile with a Workspace and defines their RBAC Role (e.g., ADMIN, EDITOR).
- **Assistant:** The core AI agent configuration (Model, Hyperparameters).
- **PromptVersion:** An immutable snapshot of instructions and configuration for an Assistant.
- **Review:** Governance records tracking the approval lifecycle of a PromptVersion.
- **Release:** Semantic versions mapping to deployment environments (e.g., Staging, Production).

## 5. Indexes and Performance
- All foreign keys (e.g., `workspaceId`, `profileId`) are indexed to ensure sub-millisecond JOINs.
- `slug` fields (on Workspace and Assistant) have `UNIQUE` indexes to guarantee clean URLs and rapid routing lookups.

## 6. Migration Strategy
All schema changes are tracked in source control inside `prisma/migrations/`. 
Deployments run `prisma migrate deploy` in the CI/CD pipeline before building the Next.js application, ensuring the database is always forward-compatible with the incoming codebase.

## 7. Data Retention & Backups
Supabase handles daily automated backups with Point-In-Time-Recovery (PITR) enabled. No hard deletions occur for core operational data (Assistants, Prompts); instead, records are soft-deleted by setting `status = 'ARCHIVED'` to preserve immutable audit trails.
