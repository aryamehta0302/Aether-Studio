# Enterprise Architecture Documentation

## 1. Cover Page

**Project Name:** Aether Studio  
**Architecture Version:** 1.0  
**Document Version:** 1.0.0  
**Date:** July 2, 2026  
**Author:** Principal Software Architect  
**Architecture Status:** Approved for Production Deployment  

**Revision History:**
| Date | Version | Author | Description |
|---|---|---|---|
| 2026-07-02 | 1.0.0 | Principal Architect | Initial Release - Core Architecture, Flows, and ADRs |

---

## 2. Architecture Principles

Our architecture is guided by stringent enterprise principles to ensure maintainability, security, and extreme scalability.

- **Separation of Concerns:** Distinct boundaries between UI components, business logic (services), and data access (repositories). *Why:* Prevents monolithic spaghetti code and allows independent scaling and testing.
- **Feature-First Architecture:** Code is grouped by domain (e.g., `/features/evaluations`) rather than technical type (e.g., `/hooks`). *Why:* Enforces high cohesion. A feature can be deleted or refactored without touching 5 different root folders.
- **Server-First Rendering:** Next.js Server Components are the default. Client components (`'use client'`) are strictly leaf nodes. *Why:* Drastically reduces JavaScript bundle size and executes database queries directly within the data center, eliminating client-side network waterfalls.
- **Secure by Default:** Every Server Action requires explicit RBAC validation before execution. *Why:* Prevents Broken Object Level Authorization (BOLA/IDOR), the most common SaaS vulnerability.
- **Least Privilege:** Supabase Service Role keys are restricted to Edge/Node environments. The browser only receives anonymous publishable keys. *Why:* Mitigates impact if the frontend is compromised via XSS.
- **Stateless Compute:** The Next.js application holds zero memory state. All session state is in JWTs; all application state is in Postgres. *Why:* Allows infinite horizontal scaling across serverless edge nodes without sticky sessions.
- **Type Safety:** Strict TypeScript everywhere. Database schema maps exactly to Zod validation which maps exactly to TS interfaces. *Why:* Catches 80% of runtime errors during compilation.

---

## 3. High-Level Architecture

The Aether Studio platform consists of a React/Next.js frontend tightly coupled to a Node.js backend running on Vercel's serverless infrastructure, backed by a managed Supabase PostgreSQL database. 

**Main Subsystems:**
1. **Web Tier:** Next.js App Router (Server Components + Client interactivity).
2. **Compute Tier:** Next.js Server Actions handling business logic and authorization.
3. **Identity Tier:** Supabase Auth handling JWT issuance and verification.
4. **Data Tier:** Supabase PostgreSQL with PgBouncer connection pooling.
5. **AI Tier:** Pluggable Provider Factory bridging to external LLMs (OpenAI, Gemini, local Ollama).

### Large System Architecture Diagram

```mermaid
graph TD
    %% Users
    Client[Web Browser]

    %% Next.js Application
    subgraph "Aether Studio Application (Vercel)"
        Middleware[Edge Middleware (Auth & Routing)]
        AppRouter[Next.js App Router]
        
        subgraph "Compute Tier (Server Actions)"
            AuthContext[Workspace & Auth Context]
            FeatureServices[Feature Services (Biz Logic)]
            ProviderFactory[AI Provider Factory]
        end
    end

    %% Managed Infrastructure
    subgraph "Supabase Managed Infrastructure"
        SupabaseAuth[Supabase Auth (GoTrue)]
        PgBouncer[PgBouncer Pooler]
        Postgres[(PostgreSQL)]
    end

    %% External Services
    subgraph "External AI Providers"
        OpenAI[OpenAI API]
        Gemini[Google Gemini API]
        Ollama[Ollama Local]
    end

    %% Connections
    Client -->|HTTPS| Middleware
    Middleware <-->|Verify JWT| SupabaseAuth
    Middleware -->|Pass Route| AppRouter
    AppRouter --> AuthContext
    AuthContext --> FeatureServices
    FeatureServices --> ProviderFactory
    FeatureServices -->|Prisma| PgBouncer
    PgBouncer --> Postgres
    ProviderFactory --> OpenAI
    ProviderFactory --> Gemini
    ProviderFactory --> Ollama
```

---

## 4. System Context Diagram

This diagram illustrates how Aether Studio fits into the broader enterprise ecosystem.

```mermaid
C4Context
    title System Context for Aether Studio

    Person(operator, "AI Operator", "Prompt engineers, product managers, and reviewers.")
    
    System(aether, "Aether Studio", "Enterprise AI Operations Platform for managing the AI lifecycle.")
    
    System_Ext(supabase, "Supabase", "Provides PostgreSQL, PgBouncer, and Identity Management (JWT).")
    System_Ext(vercel, "Vercel", "Provides Edge caching, Serverless compute, and CDN.")
    System_Ext(llm, "External LLMs", "Executes AI inference (OpenAI, Gemini, Anthropic).")
    System_Ext(knowledge, "Enterprise Data Sources", "Notion, S3, Git repos used for RAG.")

    Rel(operator, aether, "Manages prompts, reviews deployments, tests models", "HTTPS")
    Rel(aether, supabase, "Reads/writes state, authenticates users", "TCP/HTTPS")
    Rel(aether, vercel, "Logs telemetry, serves static assets", "Internal")
    Rel(aether, llm, "Sends prompts, receives traces", "HTTPS")
    Rel(aether, knowledge, "Ingests contextual data", "HTTPS")
```

---

## 5. Component Architecture

The codebase is strictly modularized to enforce separation of concerns.

- **Frontend (UI Components):** Located in `shared/components` and feature-specific `components/`. Uses Radix UI for accessibility and Tailwind CSS for styling. Strictly handles presentation.
- **Backend (Server Actions):** Located in `features/[feature]/actions/`. Acts as the controller layer. Never directly queries the DB.
- **Feature Services:** Located in `features/[feature]/services/`. Contains core business logic (e.g., evaluation scoring, deployment validations).
- **Repositories:** Located in `features/[feature]/repositories/`. The only layer authorized to import and execute `prisma` database queries.
- **Provider Factory:** Located in `core/ai/`. Abstracts vendor-specific SDKs into a standard Aether Studio `CompletionResponse` interface.

---

## 6. Feature Architecture

Aether Studio is decomposed into 14 domain modules. Example architecture for key modules:

### Assistant Management
- **Purpose:** Manages core agent definitions.
- **Flow:** User saves form -> Server Action validates via Zod -> Checks RBAC (Admin/Engineer) -> Repository executes Prisma UPSERT.
- **Dependencies:** Platform Database. Data is globally available but strictly partitioned by `workspaceId`.

### Playground
- **Purpose:** Interactive LLM testing and trace inspection.
- **Flow:** Client opens WebSocket/HTTP stream -> Server Action parses config -> AI Factory routes to Gemini/Ollama -> Streams chunks back to client.
- **Dependencies:** AI Provider Factory, Assistant Management.

### Review Queue
- **Purpose:** Governance and approval gates.
- **Flow:** Entity transition triggers Review Service -> Locks entity state -> Reviewer approves -> State unlocks and transitions.
- **Data Ownership:** Strictly owns `Review` and `Comment` tables; references `Release` tables.

---

## 7. Folder Structure Architecture

Our folder structure is an architectural boundary, not just a file organization system.

- `app/`: **Routing Boundary.** Only contains Next.js specific files (`page.tsx`, `layout.tsx`, `middleware.ts`). Drives the request lifecycle.
- `features/`: **Domain Boundary.** The core of the application. Dependencies can only flow *downward* into `core/` or `shared/`, or *laterally* via strict dependency injection. `features/assistants` should never directly import from `features/evaluations/components`.
- `core/`: **Infrastructure Boundary.** Platform-level concerns (Database connections, AI factory, RBAC engine, Observability). Agnóstic to business features.
- `shared/`: **Presentation Boundary.** Pure, stateless UI primitives, global configuration, and design tokens. Cannot import from `features/`.

---

## 8. Request Lifecycle

Every request follows a deterministic, secure path from the browser to the database.

```mermaid
sequenceDiagram
    participant Browser
    participant Edge as Edge Middleware
    participant SC as Server Component
    participant Action as Server Action
    participant Service as Business Service
    participant Prisma as Repository (Prisma)
    participant DB as Supabase PG

    Browser->>Edge: GET /workspace/prompts
    Edge->>Edge: Verify JWT Token
    alt Invalid Token
        Edge-->>Browser: 302 Redirect /sign-in
    end
    Edge->>SC: Forward Request
    SC->>SC: getActiveWorkspace() (React Cache)
    SC-->>Browser: Render HTML / Hydrate UI
    
    Browser->>Action: POST createPrompt() (User action)
    Action->>Action: Zod Schema Validation
    Action->>Service: handleCreate()
    Service->>Service: Verify RBAC (Editor Role)
    alt Unauthorized
        Service-->>Browser: 403 Forbidden
    end
    Service->>Prisma: insert()
    Prisma->>DB: INSERT INTO Prompts
    DB-->>Prisma: Result
    Prisma-->>Service: DTO
    Service-->>Action: Success
    Action->>Action: revalidatePath()
    Action-->>Browser: Updated UI State
```

*(End of Part 1. Awaiting approval to generate Part 2: Authentication, Authorization, Database, and Deployment Architecture).*
