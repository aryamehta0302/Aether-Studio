# Enterprise Solution Design Document

## 1. Cover Page

**Project Name:** Aether Studio  
**Version:** 1.0  
**Author:** Principal Solution Architect  
**Date:** July 2, 2026  
**Document Version:** 1.0.0  
**Confidentiality Statement:** CONFIDENTIAL. This document contains proprietary architecture and product design information for Aether Studio. Distribution is restricted to authorized engineering and management personnel.  

**Revision History:**
| Date | Version | Author | Description |
|---|---|---|---|
| 2026-07-02 | 1.0.0 | Principal Architect | Initial Release - Complete SDD |

---

## 2. Executive Summary

**What problem this product solves:** 
As enterprises transition LLM applications from prototype to production, they encounter a critical tooling gap. Operations teams lack a unified control plane to manage the AI lifecycle. Prompt versions, knowledge sources, and model configurations are fragmented across developer environments. Crucially, changes to production AI systems are frequently deployed without peer review, governance, or staging pipelines, leading to compliance risks, unpredictable costs, and vendor lock-in.

**Why it matters:** 
Unregulated AI deployments expose enterprises to severe risks, including hallucinated responses to customers, data leakage, and untracked API spend. Without an auditable release pipeline for AI artifacts (prompts, RAG sources, agent configurations), businesses cannot guarantee the reliability or safety of their intelligent systems at scale.

**Who benefits:** 
- **AI/Prompt Engineers:** Gain version control, playground testing, and automated evaluation pipelines.
- **Product Managers & Compliance Reviewers:** Gain a governance queue to approve changes before they hit production.
- **Engineering Ops / Infrastructure Teams:** Gain vendor abstraction, deployment rollbacks, and centralized analytics.

**High-level solution:** 
Aether Studio is a multi-tenant, enterprise SaaS platform designed to centralize AI operations. Built on a scalable Next.js and Supabase architecture, it provides an end-to-end pipeline for AI governance. The platform abstracts the underlying LLM provider (supporting Ollama, Gemini, OpenAI, etc.) and introduces strict environment promotion pipelines (Draft → QA → Staging → Production). By tightly coupling interactive playgrounds with quantitative evaluation engines and RBAC-enforced review queues, Aether Studio transforms AI application management from a fragmented developer task into a secure, auditable enterprise operation.

---

## 3. Business Context

**Current Industry Problems:** 
The rapid adoption of Generative AI has outpaced the development of operational tooling. Companies are building AI features using fragmented, developer-centric tools that lack enterprise-grade governance.

**Business Pain Points:**
- Changes to AI behavior (prompts, hyperparameters) are deployed directly to production without staging or approval.
- High vendor dependency; switching from OpenAI to Anthropic requires significant application code refactoring.
- No historical audit trails of who changed an AI model's instructions and why.

**Operational Challenges:**
- Evaluating a new prompt version against historical datasets is a highly manual, error-prone process.
- Tracking token costs and latency per business unit is nearly impossible when API keys are scattered across microservices.

**Why existing approaches fail:**
Current solutions like Jupyter Notebooks or raw OpenAI API dashboards lack multi-tenancy, Role-Based Access Control (RBAC), and semantic versioning. They are designed for data scientists, not cross-functional enterprise product teams.

**Business Objectives:**
- Reduce time-to-production for AI features from weeks to hours.
- Achieve 100% auditability for all changes to production AI models.
- Standardize the LLM deployment pipeline across the organization.

**Success Metrics:**
- **Time to Release:** Decrease time spent evaluating and deploying new prompt versions by 80%.
- **Governance Coverage:** Ensure 100% of production deployments pass through RBAC-enforced review queues.
- **Platform Uptime:** Maintain 99.9% availability for the control plane.

**Expected Business Impact:**
Accelerated innovation velocity, reduced compliance risk, optimized API spend, and a significantly lower Total Cost of Ownership (TCO) for enterprise AI infrastructure.

---

## 4. Product Vision

**Mission:** 
To provide the definitive control plane for enterprise AI operations, enabling teams to build, govern, and scale AI assistants with absolute confidence.

**Goals:**
- Deliver a consumer-grade UI for complex enterprise workflows.
- Provide seamless abstraction over the rapidly evolving LLM provider ecosystem.
- Enforce strict governance without bottlenecking engineering velocity.

**Scope:**
- Centralized Assistant and Prompt Management.
- Interactive Playground and Tracing.
- Automated Evaluation Engine.
- Multi-environment Release pipelines (Release Center).
- RBAC and Governance (Review Queue).

**Out of Scope:**
- Foundational model training or fine-tuning infrastructure.
- Raw data labeling services.
- Customer-facing chatbot UI generation (we provide the operations layer, not the end-user interface).

**Target Users & Personas:**
- **AI Engineer:** Focuses on model configuration, RAG integrations, and API performance.
- **Prompt Engineer:** Focuses on iterating instructions to optimize model output and quality.
- **Product Manager / Compliance:** Focuses on reviewing behavior changes and approving deployments.
- **Platform Engineer:** Focuses on system scalability, vendor API key rotation, and cost analytics.

**Primary Stakeholders:**
CTO/VP of Engineering, Chief Information Security Officer (CISO), Head of AI/ML, and Enterprise Architecture teams.

---

## 5. Functional Requirements

### 1. Assistant Management
- **Purpose:** Centralize the configuration of AI agents (Models, Hyperparameters, System Prompts).
- **Business Value:** Prevents configuration drift and establishes a single source of truth.
- **Dependencies:** Platform Database, RBAC.
- **Priority:** P0

### 2. Prompt Studio
- **Purpose:** Provide version-controlled authoring of AI instructions with diff tracking.
- **Business Value:** Treats prompts as software artifacts, enabling regression testing and version rollbacks.
- **Dependencies:** Assistant Management, Playground.
- **Priority:** P0

### 3. Knowledge Hub (RAG Management)
- **Purpose:** Manage integrations with 16+ external data sources (Notion, S3, Git).
- **Business Value:** Empowers non-engineers to connect enterprise knowledge to AI assistants.
- **Dependencies:** Vector Database (Planned), External Auth flows.
- **Priority:** P1

### 4. Interactive Playground & Tracing
- **Purpose:** Real-time testing of prompts against specific models with execution trace logging.
- **Business Value:** Rapid prototyping and debugging before creating a formal Release.
- **Dependencies:** AI Provider Factory, Prompt Studio.
- **Priority:** P0

### 5. Evaluation Engine
- **Purpose:** Run dataset-driven evaluations using LLM-as-a-judge for metrics like Faithfulness and Groundedness.
- **Business Value:** Quantifies AI quality, preventing regressions from reaching production.
- **Dependencies:** AI Provider Factory, Playground.
- **Priority:** P1

### 6. Review Queue & Release Center
- **Purpose:** Multi-stage approval workflows and multi-environment (Dev → Prod) semantic releases.
- **Business Value:** Guarantees compliance and auditability; protects production from untested changes.
- **Dependencies:** RBAC, Assistant Management.
- **Priority:** P0

### 7. Analytics Dashboard
- **Purpose:** Aggregate latency, cost, and usage metrics across all deployed assistants.
- **Business Value:** Drives financial accountability and infrastructure optimization.
- **Dependencies:** Telemetry system, Database.
- **Priority:** P2

---

## 6. Non-Functional Requirements

- **Performance:** Sub-200ms page transitions via Next.js React Cache and Server Components. API execution overhead for AI routing must not exceed 50ms.
- **Scalability:** Stateless Edge middleware handling authentication. Prisma connection pooling via PgBouncer (Port 6543) to support high concurrency.
- **Availability:** 99.9% uptime target. Achieved via multi-AZ serverless deployments (Vercel) and managed databases (Supabase).
- **Reliability:** Built-in retry mechanisms for external LLM provider calls. TanStack Query caching for resilient client state.
- **Maintainability:** "Feature-first" architecture encapsulates domain logic (e.g., `features/assistants`), preventing monolithic codebase coupling.
- **Security:** Strict Supabase Row Level Security (RLS) and API-level RBAC. JWT session verification at the Edge.
- **Accessibility:** Radix UI primitives ensuring WCAG 2.1 AA compliance for keyboard navigation and screen readers.
- **Auditability:** Immutable logging of all state mutations (Prompts, Releases, Reviews) linked to authenticated user UUIDs.
- **Monitoring & Logging:** Pino for structured JSON logging, integrated with Vercel observability.
- **Disaster Recovery:** Managed Supabase Point-in-Time Recovery (PITR) with automated daily backups.

---

## 7. Architecture Overview

**Frontend:** React 19 and Tailwind CSS rendered via Next.js 16 App Router. Heavy use of Server Components for fast initial loads and Zero-JS data fetching.
**Backend:** Next.js Server Actions encapsulate all mutations. No separate REST API layer is maintained for internal operations, vastly reducing serialization overhead.
**Database:** PostgreSQL hosted on Supabase, acting as the primary transactional store.
**Authentication:** Supabase Auth (JWT) integrated with Next.js Edge Middleware for sub-millisecond route protection.
**Authorization:** Application-level RBAC enforcing 6 distinct roles, validated securely inside every Server Action.
**Deployment:** CI/CD pipeline integrated directly with Vercel for immutable, serverless edge deployments.

```mermaid
graph TD
    Client[Browser / Client] -->|HTTPS| Edge[Next.js Edge Middleware]
    Edge -->|Auth Token| Auth[Supabase Auth]
    Edge -->|Valid Session| App[Next.js App Router]
    
    subgraph "Application Layer (Server)"
        App --> ServerComponents[Server Components]
        App --> ServerActions[Server Actions]
        ServerActions --> Features[Feature Modules]
        ServerActions --> AI[AI Provider Factory]
    end
    
    Features --> Prisma[Prisma ORM]
    Prisma --> Pooler[PgBouncer Pooler]
    Pooler --> DB[(PostgreSQL)]
    
    AI --> External[External LLMs: OpenAI / Gemini / Ollama]
```

---

## 8. Technology Selection

### Next.js 16 (App Router)
- **Why Chosen:** Unified full-stack framework with built-in optimizations.
- **Advantages:** Server Components reduce bundle size; Edge middleware enables fast auth checks.
- **Trade-offs:** Steeper learning curve for developers accustomed to SPA React; complex caching model.
- **Alternatives:** Vite + Express (rejected due to split codebase overhead), Remix (rejected due to weaker enterprise ecosystem).

### Supabase (PostgreSQL & Auth)
- **Why Chosen:** Enterprise-grade PostgreSQL with integrated auth and connection pooling.
- **Advantages:** Zero-ops database scaling, powerful Admin API, out-of-the-box OAuth.
- **Trade-offs:** Vendor tie-in for Auth (though standard JWT makes migration feasible).
- **Alternatives:** Firebase (rejected due to NoSQL limitations for complex relational governance data), AWS Cognito + RDS (rejected due to extreme infrastructure overhead for current stage).

### Prisma 6
- **Why Chosen:** Type-safe database access bridging TypeScript and PostgreSQL.
- **Advantages:** Excellent developer experience, auto-generated types, robust migration system.
- **Trade-offs:** Heavier memory footprint in serverless environments compared to raw SQL query builders.
- **Alternatives:** Drizzle ORM (rejected due to less mature migration tooling at project inception), TypeORM.

### Tailwind CSS & Radix UI
- **Why Chosen:** Headless accessible components styled via utility classes.
- **Advantages:** Rapid UI iteration, guaranteed WCAG accessibility, zero CSS specificity wars.
- **Trade-offs:** Cluttered JSX markup.
- **Alternatives:** Material UI (rejected due to heavy bundle size and rigid aesthetics), Styled Components.

---

## 9. Engineering Decisions

- **Server Actions over REST:** 
  - *Decision:* Replaced traditional `/api/*` endpoints with Next.js Server Actions.
  - *Reason:* Eliminates network boilerplate, provides end-to-end type safety, and natively integrates with React's `useTransition` for optimistic UI.
  - *Trade-off:* Actions cannot be easily consumed by external third-party clients (requires dedicated REST/GraphQL layer later).
- **Feature-First Architecture:**
  - *Decision:* Organized codebase by domain (e.g., `features/evaluations/`) rather than technical role (`/components`, `/hooks`).
  - *Reason:* Ensures high cohesion and low coupling. When deleting or refactoring the "Evaluations" module, all related code is contained in one directory.
- **PgBouncer Connection Pooling:**
  - *Decision:* Configured Prisma to use Supabase's transaction pooler (port 6543) for runtime and session pooler (port 5432) for migrations.
  - *Reason:* Prevents serverless connection exhaustion during traffic spikes.
- **AI Provider Abstraction Factory:**
  - *Decision:* Built a `core/ai` module that abstracts Gemini, Ollama, and OpenAI behind a single standard interface.
  - *Reason:* Protects the core application logic from external SDK changes and prevents vendor lock-in.

---

## 10. Security Design

- **Authentication:** JWT-based sessions managed by Supabase. Tokens are refreshed securely via Next.js Edge Middleware on every request.
- **Authorization & RBAC:** Enforced in the data access layer. Every Server Action calls a `verifyPermissions(user, requiredRole)` utility before interacting with Prisma.
- **Input Validation:** Zod schemas validate 100% of incoming data from the client, preventing NoSQL/SQL injection and malformed payloads.
- **Environment Separation:** Secrets (e.g., `SUPABASE_SERVICE_ROLE_KEY`) are exclusively exposed to the Node.js runtime and physically impossible to leak to the browser.
- **XSS/CSRF Protection:** Next.js Server Actions natively protect against CSRF via encrypted action IDs and host header validation. React's DOM rendering automatically sanitizes inputs to prevent XSS.
- **Rate Limiting:** Future implementation planned at the Edge layer via Vercel KV to protect public-facing AI endpoints from DDOS and billing exhaustion.

---

## 11. Scalability Strategy

- **Stateless Backend:** The Next.js application holds zero state. All session data is in JWTs; all application data is in Postgres. This allows the application to horizontally scale to infinite instances.
- **Database Scaling:** Vertically scale the Supabase instance (RAM/CPU) up to handle thousands of concurrent transactions. Connection pooling via PgBouncer ensures the database connections do not exceed limits during serverless scaling spikes.
- **Caching:** Expensive queries (e.g., `getActiveWorkspace()`) are wrapped in `React.cache()` to deduplicate identical database hits within the same render lifecycle, converting N+1 query problems into a single execution.
- **Future Microservices:** If the Evaluation Engine requires heavy background processing (e.g., running 10,000 model tests), it will be decoupled into a dedicated asynchronous worker fleet consuming from an SQS/Redis queue, preventing timeouts on the main Vercel web tier.

---

## 12. Performance Strategy

- **Server-Side Rendering (SSR):** Initial HTML is generated on the server, drastically reducing Time-to-Interactive (TTI) for workspace pages compared to a standard SPA.
- **Data Fetching:** Moving data fetches from `useEffect` to Server Components eliminates network waterfalls, as the server queries the database locally in the same data center.
- **Bundle Optimization:** Code splitting is handled natively by the App Router. Third-party heavy libraries (like Markdown renderers or Syntax Highlighters) are dynamically imported (`next/dynamic`) to keep the main bundle lightweight.
- **Database Indexes:** B-Tree indexes applied to highly queried foreign keys (e.g., `workspaceId`, `profileId`) inside `schema.prisma` to guarantee sub-10ms query execution times as tables grow.

---

## 13. Reliability & Resilience

- **Graceful Degradation:** If an external LLM provider experiences an outage, the Provider Factory throws a specific `ProviderUnavailableError`. The UI catches this via React Error Boundaries (`error.tsx`), allowing the user to switch to a fallback model (e.g., local Ollama) without crashing the platform.
- **Health Checks:** A dedicated `scripts/health-check.ts` utility verifies database connectivity, auth status, and configuration integrity during deployment.
- **State Resilience:** TanStack Query is configured with smart retries. If a network blip occurs during a client-side mutation, it silently retries before showing an error toast.
- **Recovery Strategy:** In the event of catastrophic data corruption, Supabase Point-in-Time Recovery allows restoring the database to any specific second within the last 7 days.

---

## 14. Trade-offs

- **Supabase vs Custom Microservices:** 
  - *Decision:* Delegated Auth and Database to Supabase.
  - *Trade-off:* We lose fine-grained control over the exact underlying infrastructure tuning, but we gain months of engineering velocity by not building an auth/session microservice from scratch.
- **Server Actions vs REST API:**
  - *Decision:* Next.js Server Actions.
  - *Trade-off:* Rapid frontend-backend integration at the cost of interoperability. If we launch a mobile app next year, we will need to build a standard REST/GraphQL API layer from scratch, as Server Actions are heavily coupled to React.
- **Prisma vs Raw SQL:**
  - *Decision:* Prisma ORM.
  - *Trade-off:* Excellent developer velocity and type safety, but complex aggregations or massive bulk inserts might perform slower than raw SQL. We accepted this risk as our workload is highly transactional (OLTP) rather than analytical (OLAP).

---

## 15. Assumptions

- **Business:** Enterprises are willing to adopt a SaaS control plane rather than demanding an entirely on-premise air-gapped solution immediately.
- **Technical:** Vercel serverless execution limits (10-15 seconds for Hobby/Pro) are sufficient for most synchronous AI operations. Long-running evaluations will eventually require background jobs.
- **Infrastructure:** IPv4 connection support is handled by the Supabase pooler; raw IPv6 connections to the direct database are stable from local dev environments.
- **User:** Users have basic familiarity with AI concepts (Prompts, System Instructions, Temperatures).

---

## 16. Risks & Mitigation

| Risk | Impact | Probability | Mitigation Strategy |
|---|---|---|---|
| **LLM Provider API Changes** | High | Medium | Decouple provider SDKs using the internal AI Provider Factory. Implement integration tests targeting mock endpoints. |
| **Serverless Cold Starts** | Medium | High | Utilize Edge middleware where possible. Keep the Prisma client footprint optimized. Monitor P99 latency. |
| **Database Connection Exhaustion** | High | Low | Enforce all application traffic through the PgBouncer Transaction Pooler (Port 6543). |
| **Vercel Timeout on Evals** | High | Medium | For v1, limit dataset sizes for synchronous evaluations. For v2, transition evaluation engine to async queues. |

---

## 17. Future Roadmap

- **P0: Multi-Workspace Context Switching:** Implement HTTP-only cookies to persist workspace selection across sessions, allowing users to jump between environments (e.g., Staging vs Production workspaces). *Reasoning: Essential for true enterprise usage.*
- **P1: Supabase Storage Integration:** Implement the file upload pipeline for the Knowledge Hub, chunking documents for RAG. *Reasoning: Core requirement for advanced assistant capabilities.*
- **P2: Async Evaluation Workers:** Move the Evaluation Engine off Vercel serverless functions onto a background queue system (e.g., Inngest or Redis/BullMQ). *Reasoning: Prevents HTTP timeouts on large dataset evaluations.*
- **P3: Audit Log Export Pipeline:** Build automated weekly exports of the Review Queue and Release Center to S3/GCS. *Reasoning: Required for enterprise SOC2/ISO compliance.*

---

## 18. Customer Journey

**Workflow Diagram:**
1. **Login:** Authenticates via Supabase (SSO/Email).
2. **Workspace:** Selects an isolated tenant environment.
3. **Operations (Prompt Studio):** Engineer authors a new prompt version and tests it in the Playground.
4. **Governance (Review Queue):** Engineer submits the prompt for Review. Product Manager approves it.
5. **Deployment (Release Center):** Approved prompt is packaged into a semantic Release (v1.2.0) and promoted to the Staging environment.
6. **Analytics:** Post-deployment, the team monitors the Analytics dashboard to ensure the new release maintains latency and cost targets.

---

## 19. Lessons Learned

- **Architectural Insight:** Centralizing database connection management early (separating direct vs pooled connections) saved days of debugging cryptic timeout errors.
- **Architectural Insight:** Next.js Server Components fundamentally shift how we handle React state. Moving data fetching to the layout/page level and passing initial data to client providers eliminated painful "loading spinner waterfalls."
- **Version 2 Changes:** In a future iteration, we would implement a dedicated async background job processor from day one, rather than attempting to execute long-running AI evaluations synchronously via HTTP requests.

---

## 20. Conclusion

The Aether Studio architecture represents a modern, highly pragmatic approach to enterprise software design. By leveraging Next.js App Router, Supabase, and a strict Feature-First domain structure, the platform achieves the rare combination of rapid iteration speed and rigorous enterprise governance. 

The system is **secure by design** (Edge middleware auth, strict RBAC, Zod validation), **scalable** (stateless architecture, connection pooling), and **maintainable** (decoupled AI providers, domain encapsulation). It is fully equipped to graduate from a local prototype to a highly available, production-grade SaaS platform.


# 03 - Enterprise Architecture Documentation

## 1. Cover Page
**Project Name:** Aether Studio  
**Architecture Version:** 1.0 | **Document Version:** 1.0.0 | **Date:** July 2, 2026  
**Author:** Principal Software Architect  
**Architecture Status:** Approved for Production Deployment  
**Revision History:** 1.0.0 - Initial Enterprise Release  

---

## 2. Architecture Principles
- **Separation of Concerns:** Strict boundaries between UI (Client), Compute (Server Actions), and Data (Prisma). *Why:* Prevents monolithic spaghetti code; enables independent scaling.
- **Feature-first Architecture:** Code grouped by domain (e.g., `/features/evaluations`). *Why:* Enforces high cohesion. A feature can be deleted/refactored locally.
- **Server-first Rendering:** Next.js Server Components are default. *Why:* Drastically reduces JS bundle size; executes DB queries in the same data center.
- **Secure by Default:** Every mutation requires RBAC validation. *Why:* Prevents Broken Object Level Authorization (BOLA).
- **Stateless Compute:** Zero memory state in the Next.js app. *Why:* Allows infinite horizontal scaling without sticky sessions.
- **Type Safety:** Strict TypeScript. Database schema = Zod validation = TS interfaces. *Why:* Catches 80% of runtime errors.

---

## 3. High-Level Architecture
Aether Studio is a Next.js frontend coupled to a Node.js backend on Vercel's serverless infrastructure, backed by Supabase PostgreSQL.

**Main Subsystems:**
1. **Web Tier:** Next.js App Router.
2. **Compute Tier:** Next.js Server Actions.
3. **Identity Tier:** Supabase Auth (JWT).
4. **Data Tier:** Supabase Postgres + PgBouncer.
5. **AI Tier:** Pluggable Provider Factory.

```mermaid
graph TD
    Client[Web Browser] -->|HTTPS| Middleware[Edge Middleware]
    Middleware <-->|Verify JWT| Auth[Supabase Auth]
    Middleware --> App[Next.js App Router]
    App --> SC[Server Components]
    App --> SA[Server Actions]
    SA --> AI[AI Provider Factory]
    SA --> DB[(PostgreSQL via PgBouncer)]
    AI --> External[OpenAI / Gemini / Ollama]
```

---

## 4. System Context Diagram
```mermaid
C4Context
    title System Context for Aether Studio
    Person(op, "AI Operator", "Prompt engineers, product managers")
    System(aether, "Aether Studio", "Enterprise AI Operations Platform")
    System_Ext(supabase, "Supabase", "Identity & Database")
    System_Ext(llm, "External LLMs", "Inference execution")
    
    Rel(op, aether, "Manages AI Lifecycle")
    Rel(aether, supabase, "Reads/writes state")
    Rel(aether, llm, "Sends prompts, receives traces")
```

---

## 5. Component Architecture
- **Frontend (`shared/components`):** Radix UI + Tailwind CSS. Strictly presentation.
- **Backend (`features/*/actions`):** Controller layer. Never queries DB directly.
- **Feature Services (`features/*/services`):** Business logic (e.g., evaluation scoring).
- **Repositories (`features/*/repositories`):** Data access layer (Prisma).
- **Provider Factory (`core/ai`):** Abstracts vendor SDKs.

---

## 6. Feature Architecture
- **Authentication:** Supabase OAuth + Email -> JWT -> Edge Middleware validation.
- **Assistant Management:** Form -> Server Action (Zod) -> RBAC -> Prisma UPSERT.
- **Playground:** Real-time stream -> AI Factory -> UI.
- **Review Queue:** Governance state machine. Owns `Review` tables.
- **Analytics:** Read-only aggregations via Prisma `groupBy`.

---

## 7. Folder Structure Architecture
- `app/`: Routing Boundary. Drives the request lifecycle.
- `features/`: Domain Boundary. Dependencies flow downward or laterally via DI.
- `core/`: Infrastructure Boundary. (DB, Auth, AI, RBAC). Agnostic to features.
- `shared/`: Presentation Boundary. Pure UI.

---

## 8. Request Lifecycle
```mermaid
sequenceDiagram
    participant Browser
    participant Edge as Edge Middleware
    participant Action as Server Action
    participant Service as Business Service
    participant Prisma
    participant DB as Postgres

    Browser->>Edge: POST /action
    Edge->>Edge: Verify JWT
    Edge->>Action: Forward Request
    Action->>Action: Zod Validation
    Action->>Service: handle()
    Service->>Service: Verify RBAC
    Service->>Prisma: execute()
    Prisma->>DB: Query
    DB-->>Browser: Updated UI Stream
```

---

## 9. Authentication Architecture
- **JWT:** Issued by Supabase GoTrue. Stored in HTTP-only cookies.
- **Middleware:** Next.js Edge Middleware intercepts every request to decode the JWT and enforce route protection without hitting the Node server.
- **Session Refresh:** Handled automatically by `@supabase/ssr` on page load.
- **Role Resolution:** Handled internally via the `Membership` table upon verified authentication.

```mermaid
graph LR
    Login[User Login] --> Supabase[Supabase GoTrue]
    Supabase -->|Issues JWT| Cookie[HTTP-Only Cookie]
    Cookie --> Request[Next Request]
    Request --> Edge[Edge Middleware]
    Edge -->|Valid| Route[Protected Route]
    Edge -->|Invalid| Redirect[Sign In]
```

---

## 10. Authorization Architecture
- **RBAC:** 6 roles (Admin, AI Engineer, Prompt Engineer, Knowledge Manager, Reviewer, Viewer).
- **Permission Verification:** Centralized in `core/permissions/rbac.ts`. Evaluated natively in Server Actions prior to repository calls.
- **Workspace Isolation:** Every DB query implicitly filters by `workspaceId`.

---

## 11. Database Architecture
- **Supabase Postgres:** Central source of truth.
- **Prisma:** Schema management and query generation.
- **Connection Pooling:** PgBouncer (Port 6543) prevents serverless connection exhaustion.
- **Migrations:** Executed against Session Pooler (Port 5432).

```mermaid
erDiagram
    Workspace ||--o{ Membership : has
    Workspace ||--o{ Assistant : owns
    Assistant ||--o{ PromptVersion : has
    PromptVersion ||--o{ Review : requires
```

---

## 12. AI Provider Architecture
- **Provider Factory:** Normalizes inputs/outputs across vendors.
- **Vendor Lock-in Avoidance:** The core application only knows about the `AetherCompletionProvider` interface. If OpenAI deprecates an API, only the OpenAI adapter in `core/ai` changes.

```mermaid
graph TD
    Action[Server Action] --> Factory[core/ai/registry]
    Factory --> Adapter1[Gemini Adapter]
    Factory --> Adapter2[Ollama Adapter]
    Adapter1 --> Network[External API]
```

---

## 13. Deployment Architecture
- **Vercel:** Hosts the Next.js application (Serverless Node + Edge Middleware).
- **Supabase:** Hosts the Database and Auth service.
- **Secrets:** Injected securely via Vercel Environment Variables at build and runtime.

```mermaid
graph TD
    GitHub[GitHub Main] --> VercelBuild[Vercel Build Pipeline]
    VercelBuild --> VercelEdge[Edge Network]
    VercelBuild --> VercelNode[Serverless Functions]
    VercelNode --> Supabase[Supabase DB]
```

---

## 14. Data Flow Architecture (Evaluation Pipeline)
```mermaid
graph LR
    Dataset[Dataset] --> Engine[Evaluation Engine]
    Model[LLM Provider] --> Engine
    Engine -->|LLM-as-a-judge| Grader[Scoring Model]
    Grader --> Result[Evaluation Metrics]
```

---

## 15. State Management
- **Server State:** TanStack Query handles caching and invalidation of async data.
- **Client State:** React `useState` / Context exclusively for UI ephemera (modals, active tabs).
- **React Cache:** `React.cache()` deduplicates repetitive server-side DB queries (e.g., `getActiveWorkspace()`).

---

## 16. Security Architecture
- **CSRF:** Next.js Server Actions securely encrypt action payload IDs and validate host headers natively.
- **XSS:** React auto-escapes all text nodes.
- **SQL Injection:** Prisma ORM fully parameterizes all queries.
- **Secrets:** `SUPABASE_SERVICE_ROLE_KEY` is strictly confined to the Node environment.

---

## 17. Scalability Architecture
- **Horizontal Scaling:** Vercel automatically spans serverless instances globally based on traffic.
- **Vertical Scaling:** Supabase Postgres instances can be vertically scaled to higher tiers.
- **Future:** Move long-running evaluations to an async Worker Queue (e.g., Inngest).

---

## 18. Performance Architecture
- **SSR/Streaming:** Instant First Paint using Next.js `loading.tsx` suspense boundaries.
- **Caching:** TanStack Query prevents duplicate network requests.
- **Bundle Splitting:** Vercel/Turbopack dynamically split code by route.

---

## 19. Reliability Architecture
- **Error Boundaries:** `error.tsx` catches UI crashes preventing blank screens.
- **Graceful Degradation:** If OpenAI fails, the AI Factory falls back or safely alerts the user.

---

## 20. Observability
- **Logging:** Structured logging for internal events.
- **Audit Logs:** All state-changing Server Actions write an immutable record to the DB.

---

## 21. Architecture Decision Records (ADR)
- **ADR 001: Next.js Server Actions over REST** -> *Reason:* Zero boilerplate, E2E type safety. *Trade-off:* React ecosystem lock-in.
- **ADR 002: Supabase over AWS RDS** -> *Reason:* Integrated auth and PgBouncer. *Trade-off:* Vendor specific JWT implementation.
- **ADR 003: Feature-first structure** -> *Reason:* High cohesion for rapid feature shipping.

---

## 22. Future Evolution
- **Monolith (Current) -> Modular Monolith (Next) -> Distributed Services (Future).**
- *Phase 2:* Extract Evaluation Engine into a Python-based asynchronous microservice using RabbitMQ to handle large-scale dataset processing without blocking the Node event loop.

---

## 23. Architecture Summary
This architecture is **Maintainable** (domain boundaries), **Scalable** (stateless serverless compute), **Secure** (Edge auth + strictly typed inputs), and **Enterprise Ready** (PgBouncer, strict RBAC, auditability). It is engineered to support mission-critical AI operations out of the box.

