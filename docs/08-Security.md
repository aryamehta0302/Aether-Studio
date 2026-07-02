# 08 - Security Documentation

## 1. Cover Page
**Project Name:** Aether Studio  
**Version:** 1.0.0 | **Date:** July 2, 2026  
**Author:** Principal Security Architect  

## 2. Core Security Posture
Aether Studio is built with a "Zero Trust" model at the application layer. No route or mutation is accessible without explicit, cryptographically verified authorization.

## 3. Authentication & Sessions
- **Provider:** Supabase GoTrue.
- **Mechanism:** Asymmetric JWTs stored in secure, `HttpOnly` cookies.
- **Edge Validation:** Next.js Edge Middleware intercepts every request. It parses and cryptographically verifies the JWT signature before passing the request to the App Router. Unauthenticated users are redirected to `/sign-in` instantly.

## 4. Authorization & RBAC
- **Workspace Isolation:** Every data entity has a `workspaceId`. Users can only ever query entities linked to a workspace where they hold an active `Membership`.
- **Role-Based Access Control:** Verified in the Server Action layer. Mutations require explicit roles (e.g., deleting an assistant requires `ADMIN`, testing a prompt requires `ENGINEER`).

## 5. Vulnerability Mitigations
- **SQL Injection:** 100% prevented via Prisma ORM parameterized queries.
- **XSS (Cross-Site Scripting):** Prevented natively by React's DOM rendering engine which escapes all string interpolations. Markdown rendering for AI outputs uses strict sanitization plugins.
- **CSRF (Cross-Site Request Forgery):** Prevented natively by Next.js Server Actions, which use encrypted action tokens and strictly validate the `Host` header.
- **Input Validation:** Zod enforces strict typing and length constraints on all inputs at the perimeter.

## 6. Secrets Management
- The `SUPABASE_SERVICE_ROLE_KEY` possesses root access to bypass RLS. It is strictly confined to Vercel's encrypted environment variables and only accessible via Node.js Server Components. It is *never* exposed to the client bundle (`NEXT_PUBLIC_`).

## 7. Rate Limiting (Future)
Future enterprise deployments will implement Vercel KV-based rate limiting on the AI Playground to prevent DDOS attacks and unauthorized API billing exhaustion.
