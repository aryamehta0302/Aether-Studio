# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-07-02

### Added
- **Core:** Fully stateless Next.js App Router architecture.
- **Core:** Enterprise Supabase PostgreSQL schema with PgBouncer support.
- **Security:** Edge-middleware route protection and RBAC in Server Actions.
- **Assistants Module:** Complete CRUD for managing AI Agents.
- **Prompt Studio:** Version-controlled prompt authoring with UI testing.
- **Playground:** Real-time streaming interface for testing prompts against OpenAI, Gemini, and Ollama.
- **Governance:** RBAC-enforced Review Queue and semantic Release Center.
- **Analytics:** Operational dashboard for tracking system metrics and assistant state.
- **Documentation:** Complete 14-part enterprise documentation suite covering Architecture, Security, API, and Deployment.

### Fixed
- Fixed ESLint React hook warnings on state mutations inside `useEffect` (command-palette).
- Resolved Next.js auto-generated type caching issues in `.next/dev/types`.
