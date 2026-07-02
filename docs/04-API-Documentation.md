# 04 - API Documentation

## 1. Cover Page
**Project Name:** Aether Studio  
**Version:** 1.0.0 | **Date:** July 2, 2026  
**Author:** Principal Software Architect  

## 2. API Strategy: Server Actions over REST
Aether Studio does not expose traditional REST endpoints (`/api/*`). Instead, it leverages **Next.js Server Actions** for all internal mutations. This provides end-to-end type safety, eliminates network serialization boilerplate, and integrates natively with React's `useTransition` for optimistic UI updates.

## 3. Request Lifecycle & Validation
Every internal API call (Server Action) follows a strict pipeline:
1. **Edge Auth Validation:** The Edge Middleware intercepts the HTTP POST, verifying the Supabase JWT.
2. **Schema Validation:** Zod parses the incoming payload. If invalid, it returns `HTTP 400 Bad Request` equivalent.
3. **RBAC Validation:** The action invokes `requirePermission(user, 'action:name')`.
4. **Execution:** The Prisma repository executes the mutation.
5. **Revalidation:** The action calls `revalidatePath()` to purge the Next.js router cache.

## 4. Documented Server Actions

### `createAssistantAction`
**Purpose:** Creates a new AI Assistant.
**Input (Zod Schema):**
```typescript
{
  workspaceId: string;
  name: string;
  systemPrompt?: string;
  model: string;
}
```
**Output:** `{ success: true, data: Assistant }` or `{ error: string }`
**Security:** Requires `editor` role.

### `submitForReviewAction`
**Purpose:** Submits a draft prompt version for governance approval.
**Input (Zod Schema):**
```typescript
{
  promptId: string;
  assigneeId: string;
  notes: string;
}
```
**Output:** `{ success: true, data: Review }`
**Security:** Requires `contributor` role.

## 5. External APIs
Aether Studio integrates with the following external APIs:
- **Supabase GoTrue:** Used for JWT issuance, magic links, and OAuth.
- **LLM Providers:** OpenAI API, Google Gemini API, Ollama (Local/Internal).

## 6. Error Handling
All Server Actions wrap executions in a generic `try/catch` block that normalizes errors into standard `ActionError` payloads, preventing raw database errors or stack traces from leaking to the client.
