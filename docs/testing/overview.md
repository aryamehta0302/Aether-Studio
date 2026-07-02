# Testing Overview

Aether Studio requires testing that matches an enterprise SaaS product, not a prototype. Testing should verify business behavior, data integrity, security boundaries, and critical workflows.

## Testing Goals
- Protect against regressions in enterprise workflows.
- Verify feature isolation and contract correctness.
- Ensure deployment paths are safe.
- Validate visible product behavior from the user perspective.

## Recommended Test Layers
- Unit tests for pure logic and utilities.
- Integration tests for services, repositories, and route contracts.
- End-to-end tests for critical user workflows.
- Validation checks for documentation and repository state where useful.

## Critical Workflow Coverage
- Create assistant.
- Version prompt.
- Run evaluation.
- Review a failed response.
- Deploy a prompt version.
- Observe health and analytics state.

## Quality Expectations
- Tests must be deterministic where possible.
- Tests should focus on enterprise business outcomes.
- Every critical milestone should define test evidence.

## Mermaid: Testing Pyramid
```mermaid
flowchart TD
  E2E[End-to-End Tests]
  INT[Integration Tests]
  UNIT[Unit Tests]
  UNIT --> INT --> E2E
```

## Testing Documentation Requirements
Each milestone should note:
- What was tested.
- What evidence was produced.
- Which workflows remain untested.
- Any known risks or follow-up verification needs.

## Milestone 1 Foundation Notes
- The foundation should be verified with type and boundary checks before feature development begins.
- Later milestones should add unit, integration, and end-to-end coverage for the enterprise workflows.
- Placeholder routes should remain intentionally thin and easy to replace with real feature tests.

## Milestone 2 Notes
- Authentication flows should be validated with sign-in, redirect, and unauthorized-route checks.
- Workspace shell controls should be verified for session-aware rendering and navigation consistency.
- Typecheck, lint, and build remain the baseline validation gates for the milestone.