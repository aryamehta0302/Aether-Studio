# 09 - Assumptions and Trade-offs

## 1. Cover Page
**Project Name:** Aether Studio  
**Version:** 1.0.0 | **Date:** July 2, 2026  
**Author:** Principal Solutions Architect  

## 2. Business Assumptions
- **SaaS Adoption:** Enterprises will accept a managed SaaS control plane for AI metadata rather than requiring an entirely on-premise air-gapped system.
- **Workflow Maturity:** Teams want structured semantic releases for AI prompts (similar to code) rather than loose editing in production.

## 3. Technical Assumptions
- **Serverless Limits:** Vercel's Edge and Node execution timeouts (15s to 60s) are sufficient for most immediate LLM tasks. Massive dataset evaluations will be processed asynchronously in a future iteration.
- **Database Scale:** The initial user base will not exceed Supabase's transaction pool limits.

## 4. Engineering Trade-offs
- **Decision:** Managed Supabase Auth & Postgres vs. Custom AWS ECS Microservices.
  - **Reason:** Accelerated time to market.
  - **Trade-off:** We are tightly coupled to Supabase's JWT structure and PgBouncer configuration, sacrificing bare-metal infrastructure tuning.
- **Decision:** Next.js Server Actions vs. REST API.
  - **Reason:** End-to-end type safety and rapid frontend integration.
  - **Trade-off:** We lack an external-facing public API layer. If we need to support a CLI or third-party integrations, we will need to build a parallel REST/GraphQL layer.
- **Decision:** Prisma ORM vs. Raw SQL.
  - **Reason:** Enforces domain schema rules easily.
  - **Trade-off:** Heavier memory usage in serverless lambdas.
