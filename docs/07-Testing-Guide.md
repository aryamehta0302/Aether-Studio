# 07 - Testing Guide

## 1. Cover Page
**Project Name:** Aether Studio  
**Version:** 1.0.0 | **Date:** July 2, 2026  
**Author:** Principal Software Architect  

## 2. Testing Strategy
Aether Studio implements a multi-layered testing pyramid to guarantee platform reliability without significantly slowing down deployment velocity.

## 3. Unit Testing (Vitest)
- **Scope:** Pure functions, domain utilities, Zod schemas, and complex business logic (e.g., RBAC validation logic).
- **Execution:** Fast, in-memory tests running in milliseconds.
- **Command:** `npm run test:unit`

## 4. Integration Testing (Vitest + Prisma)
- **Scope:** Feature Repositories and Services.
- **Approach:** We test against a dedicated local test database (never mocking Prisma directly) to ensure complex SQL joins and upsert behaviors work exactly as expected.
- **Command:** `npm run test:integration`

## 5. End-to-End Testing (Playwright)
- **Scope:** Critical user journeys (Login -> Create Assistant -> Publish Prompt -> Evaluate).
- **Execution:** Runs in headless Chromium/WebKit/Firefox browsers against a fully running staging instance.
- **Command:** `npm run test:e2e`

## 6. Manual & Exploratory Testing
- AI Inference testing is inherently non-deterministic. Manual QA focuses on the "feel" and UX of the Playground, streaming latency, and visual rendering of markdown/code blocks returned by the LLM.

## 7. Security Testing
- Automated dependency scanning via GitHub Dependabot.
- RBAC tests specifically verify that users with `VIEWER` roles receive 403 Forbidden responses when attempting to execute mutations.

## 8. CI/CD Integration
The full test suite executes automatically via GitHub Actions on every Pull Request against the `main` branch. PRs cannot be merged unless coverage and test pass rates meet enterprise thresholds.
