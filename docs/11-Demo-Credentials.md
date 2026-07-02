# 11 - Demo Credentials

## 1. Cover Page
**Project Name:** Aether Studio  
**Version:** 1.0.0 | **Date:** July 2, 2026  
**Author:** Engineering Operations  

## 2. Environment Access
The application runs locally on `http://localhost:3000`. Email confirmation is bypassed in the local Supabase instance.

## 3. Seeded Accounts
The `npm run db:seed` script automatically provisions the following accounts with pre-populated enterprise data.

| Persona | Role | Email | Password | Allowed Actions |
|---|---|---|---|---|
| Platform Admin | **ADMIN** | `dev@acmecorp.com` | `AdminPassword@123` | Full CRUD across all modules, User Management, Final Deployment Approvals. |
| Prompt Engineer | **ENGINEER** | `prompt@acmecorp.com` | `PromptUser@123` | Create/Edit Assistants, Version Prompts, Run Playground Tests, Submit to Review Queue. Cannot Deploy. |
| Compliance Reviewer| **REVIEWER** | `compliance@acmecorp.com` | `Reviewer@123` | View drafts, Approve/Reject items in Review Queue. Read-only on other modules. |
| Executive Viewer | **VIEWER** | `exec@acmecorp.com` | `ExecView@123` | View Analytics Dashboard and active Assistant metrics. Cannot mutate any state. |

*(Note: If only the Admin account exists currently, the other roles can be registered via the UI and assigned roles in the database for demo purposes).*
