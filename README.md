<p align="center">
  <h1 align="center">⚡ Aether Studio</h1>
  <p align="center">
    Enterprise AI Operations Platform — Build, Evaluate, Govern, and Deploy AI Assistants at Scale
  </p>
</p>

---

**Team Name:** SOLO WOLF (Solo Participant)  
**Participant:** Arya Mehta  
**College:** CHARUSAT University (Charotar University of Science & Technology)

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript" />
  <img src="https://img.shields.io/badge/Prisma-6-2D3748?style=flat-square&logo=prisma" />
  <img src="https://img.shields.io/badge/Supabase-Auth%20%2B%20Postgres-3ECF8E?style=flat-square&logo=supabase" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" />
</p>

---

## Overview

Aether Studio is a full-stack enterprise platform that gives AI operations teams a single pane of glass for the entire assistant lifecycle: prompt engineering, knowledge management, playground testing, automated evaluation, conversation replay, governance reviews, release management, and operational analytics.

Most AI tooling today is either developer-oriented (notebooks, CLI wrappers) or vendor-locked (OpenAI Assistants API, Bedrock). Neither serves the enterprise operator who needs auditability, multi-model support, approval workflows, and environment-aware deployments. Aether Studio fills that gap.

## Problem Statement

Organizations deploying LLM-powered assistants into production face compounding operational challenges:

1. **No unified control plane** — Prompt versions, model configurations, and knowledge sources are scattered across notebooks, Slack threads, and version control.
2. **Zero governance** — Changes to production-facing AI systems ship without peer review, approval gates, or audit trails.
3. **Blind deployments** — There is no staging → production promotion pipeline for AI artifacts the way there is for application code.
4. **Fragmented observability** — Token usage, latency, cost, and quality metrics require stitching together multiple vendor dashboards.
5. **Vendor lock-in** — Switching from OpenAI to Anthropic to a local Ollama model requires re-architecting the application.

## Business Goal

Reduce the time-to-production for enterprise AI assistants from weeks to hours while maintaining full governance, auditability, and cost control — regardless of the underlying LLM provider.

---

## Features

### Core Operations
| Module | Description |
|---|---|
| **Assistant Management** | Full CRUD lifecycle with status tracking (Draft → Active → Paused → Archived), visibility controls, and slug-based routing |
| **Prompt Studio** | Version-controlled prompt authoring with diff tracking, variable injection, token estimation, and multi-stage publishing (Draft → Review → Approved → Published) |
| **Knowledge Hub** | Connect 16+ source types (files, websites, Git repos, Notion, Confluence, S3, databases) with sync status tracking and chunk-level metrics |
| **Playground** | Interactive testing environment supporting Chat, Completion, Agent, Batch, and Tool Call execution modes with real-time trace inspection |
| **Evaluation Engine** | Dataset-driven automated, human, and hybrid evaluation pipelines with 8 metric types (Accuracy, Faithfulness, Groundedness, Relevance, Latency, Cost, and Custom) |

### Governance & Compliance
| Module | Description |
|---|---|
| **Review Queue** | Multi-stage approval workflows with configurable stages, assignee requirements, escalation policies, priority levels, and full audit trails |
| **Release Center** | Semantic versioned releases with multi-environment deployment (Dev → QA → Staging → Production → Sandbox), rollback support, and approval gates |
| **Conversation Replay** | Immutable conversation logs with message-level traces, step-by-step execution inspection, artifact tracking, and user feedback capture |

### Intelligence & Analytics
| Module | Description |
|---|---|
| **Analytics Dashboard** | Configurable dashboards with 9 widget types, scheduled reports, data exports (CSV/JSON/PDF), and snapshot history |
| **Workspace Overview** | Aggregated operational metrics across all modules — active assistants, pending reviews, deployment status, knowledge sync health |

### Platform
| Capability | Description |
|---|---|
| **Multi-Tenancy** | Workspace-scoped isolation with organization boundaries |
| **RBAC** | 6 roles (Admin, AI Engineer, Prompt Engineer, Knowledge Manager, Reviewer, Viewer) with granular permission matrix |
| **Auth** | Supabase Auth with session refresh middleware, OAuth-ready architecture |
| **AI Provider Abstraction** | Factory pattern supporting Gemini, Llama, Phi (Ollama-based), with pluggable interface for any provider |

---

## Tech Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | Server Components reduce client JS, Server Actions eliminate API boilerplate, streaming-ready |
| **Language** | TypeScript 5.9 | Strict type safety across the full stack |
| **UI** | React 19, Radix UI, Tailwind CSS 3 | Accessible primitives + utility-first styling + design token system via CSS variables |
| **State** | TanStack Query v5 | Server-state synchronization with automatic cache invalidation via `revalidatePath` |
| **ORM** | Prisma 6 | Type-safe database access, migration management, connection pooling via PgBouncer |
| **Database** | PostgreSQL (Supabase) | Transaction pooler (port 6543) for runtime, session pooler (port 5432) for migrations |
| **Auth** | Supabase Auth (@supabase/ssr) | JWT-based sessions, middleware-level token refresh, SSR-compatible |
| **Validation** | Zod 4 | Runtime schema validation for server actions and form inputs |
| **Icons** | Lucide React | Consistent, tree-shakeable icon system |
| **Testing** | Vitest + Playwright | Unit/integration via Vitest (jsdom), E2E via Playwright (Chromium, Firefox, WebKit) |
| **AI Runtime** | Ollama (default) | Local-first AI execution; Gemini, OpenAI, and Anthropic configurable via environment |

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                     │
│  React 19 · Radix UI · TanStack Query · next-themes        │
└──────────────────┬──────────────────────────────────────────┘
                   │ HTTPS
┌──────────────────▼──────────────────────────────────────────┐
│                    NEXT.JS 16 EDGE MIDDLEWARE                │
│  Session refresh · Route protection · Auth redirects         │
└──────────────────┬──────────────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────────────┐
│                    APP ROUTER (Server)                       │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────────┐  │
│  │Route Groups │  │Server Actions│  │ API Routes        │  │
│  │(auth)       │  │(features/*)  │  │ (api/auth/callback)│  │
│  │(workspace)  │  │              │  │                   │  │
│  │(dashboard)  │  │              │  │                   │  │
│  └─────────────┘  └──────┬───────┘  └───────────────────┘  │
│                          │                                   │
│  ┌───────────────────────▼──────────────────────────────┐   │
│  │              FEATURE MODULES (14 domains)             │   │
│  │  actions/ → schemas/ → services/ → repositories/      │   │
│  │  components/ → hooks/ → state/ → types/               │   │
│  └───────────────────────┬──────────────────────────────┘   │
│                          │                                   │
│  ┌───────────────────────▼──────────────────────────────┐   │
│  │                 CORE INFRASTRUCTURE                    │   │
│  │  auth · security · permissions · database · cache     │   │
│  │  observability · ai · errors · validation · events    │   │
│  └───────────────────────┬──────────────────────────────┘   │
└──────────────────────────┼──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│               SUPABASE (Managed Infrastructure)              │
│  ┌──────────────┐  ┌────────────┐  ┌────────────────────┐  │
│  │ PostgreSQL   │  │  Auth      │  │  Storage (planned) │  │
│  │ + PgBouncer  │  │  (JWT)     │  │                    │  │
│  └──────────────┘  └────────────┘  └────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## Folder Structure

```
aether-studio/
├── app/                          # Next.js App Router (Routing & Layouts)
├── features/                     # Feature-first domain modules (Business Logic)
├── core/                         # Platform infrastructure (DB, Auth, AI, Security)
├── shared/                       # Shared UI layer (Components, Config, Providers)
├── prisma/                       # Database schema and seed scripts
├── tests/                        # Unit, Integration, and E2E tests
├── scripts/                      # Operational and deployment scripts
├── docs/                         # Engineering documentation
└── styles/                       # Global styles and design tokens
```

---

## Installation

### Prerequisites

- **Node.js** ≥ 20.x
- **npm** ≥ 10.x
- **PostgreSQL** 15+ (or Supabase project)
- **Ollama** (optional, for local AI execution)

### 1. Clone and Install

```bash
git clone https://github.com/your-org/aether-studio.git
cd aether-studio
npm install
```

---

## Environment Variables

Copy the example environment file and fill in your credentials:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_APP_NAME` | Yes | Application display name |
| `NEXT_PUBLIC_APP_URL` | Yes | Application base URL (e.g., http://localhost:3000) |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anonymous (publishable) key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase service role key (server-side only) |
| `DATABASE_URL` | Yes | PostgreSQL connection via transaction pooler (port 6543) |
| `DIRECT_URL` | Yes | PostgreSQL connection via session pooler (port 5432) |
| `AI_PROVIDER` | No | Default AI provider (`ollama`, `gemini`) |
| `OLLAMA_BASE_URL` | No | Ollama API base URL (default: `http://localhost:11434`) |

> **Architecture Note:** Supabase uses PgBouncer. `DATABASE_URL` handles runtime queries efficiently. `DIRECT_URL` provides a direct connection needed for schema migrations (`prisma db push`).

---

## Database Setup

```bash
# Push the schema to your database
npm run db:push

# Generate the Prisma client
npm run db:generate

# Seed development data (creates auth user + workspace)
npm run db:seed

# Or run all three in sequence:
npm run db:setup
```

---

## Running Frontend & Backend

Aether Studio is a full-stack Next.js application, meaning the frontend and backend run in a single integrated process.

### Running the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000). The server handles both React client rendering and server-side API execution (Server Actions).

---

## Building Production

To compile the application for production, building optimized static pages and server-rendered routes:

```bash
npm run build
npm run start
```

---

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel.
2. Set all environment variables in the Vercel dashboard.
3. Vercel automatically detects Next.js, configures the build, and deploys the Edge Middleware.

### Docker (Self-Hosted)
Docker support is available for self-hosted enterprise deployments. Use the provided Dockerfile to containerize the Next.js application.

---

## Test Accounts

The `npm run db:seed` command automatically provisions the following test account (email confirmation is bypassed for local development):

| Role | Email | Password | Permissions |
|---|---|---|---|
| **Admin** | `dev@acmecorp.com` | `AdminPassword@123` | Full platform access — all modules, settings, user management |

---

## API Overview

Aether Studio intentionally avoids traditional REST APIs for internal communications, opting for **Next.js Server Actions**. This architectural decision eliminates API boilerplate, provides end-to-end type safety, and leverages React's optimistic updates.

### Server Action Domains
- **Assistants**: `createAssistantAction`, `updateAssistantAction`, `archiveAssistantAction`
- **Prompts**: Version-controlled prompt management
- **Playground**: Execution context and trace logging
- **Reviews & Releases**: Governance workflows and semantic versioned deployments

### Public API Routes
- `/api/auth/callback`: Supabase OAuth callback handler

---

## Screenshots

Screenshots are available in the `/screenshots` directory. Key views include:
- Workspace Overview Dashboard
- Assistant Management & Configuration
- Prompt Studio with Version History
- Interactive AI Playground
- Governance Review Queue
- Semantic Release Center

---

## Known Limitations

| Area | Limitation | Mitigation |
|---|---|---|
| **Workspace Context** | First workspace is auto-selected | Multi-workspace UI switcher is planned for Milestone 2. |
| **File Upload** | UI exists but storage backend is pending | Supabase Storage integration is modeled in the schema and pending implementation. |
| **Email Confirmation** | Supabase free tier rate limits emails | Disabled in local dev via the seed script and Admin API. |

---

## Future Improvements

| Priority | Feature | Engineering Impact |
|---|---|---|
| **P0** | Multi-workspace Switching | Requires context persistence via HTTP-only cookies. |
| **P1** | Supabase Storage | File upload pipeline for Knowledge Hub with chunking and vector preparation. |
| **P2** | Audit Log Export | Export pipeline for compliance reporting (SOC 2, ISO 27001). |

---

## AI Tools Used

| Tool | Where It Helped |
|---|---|
| **GitHub Copilot** | Code completion for repetitive patterns (Prisma schema relations, Zod schemas, UI boilerplate). |
| **Claude** | Architecture review, domain modeling for the Review Queue and Release Center. |
| **Gemini** | Feature-first folder structure design, RBAC permission matrix validation. |
| **Cursor** | Rapid iteration on UI components, refactoring service layer patterns. |

> **Disclosure**: AI tools accelerated development velocity across boilerplate generation, documentation, and pattern validation. **All architectural decisions, database schema design, security boundaries, business logic, debugging, integration testing, and final implementations were reviewed and verified manually by the engineer.**

---

## License

MIT License — see [LICENSE](./LICENSE) for details.
