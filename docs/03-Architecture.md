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
