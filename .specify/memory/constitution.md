<!--
  Sync Impact Report
  ==================
  Version change: N/A (initial) → 1.0.0
  Modified principles: N/A (first ratification)
  Added sections:
    - 8 Core Principles (I through VIII)
    - Performance & Quality Standards (Section 2)
    - Development Workflow (Section 3)
    - Governance
  Removed sections: None
  Templates requiring updates:
    - .specify/templates/plan-template.md ✅ no changes needed (Constitution Check section is dynamic)
    - .specify/templates/spec-template.md ✅ no changes needed (user stories + requirements align)
    - .specify/templates/tasks-template.md ✅ no changes needed (TDD + commit checkpoints align)
    - .specify/templates/agent-file-template.md ✅ no changes needed (auto-generated)
  Follow-up TODOs: None
-->

# TodoList_ClaudeAI Constitution

## Core Principles

### I. Code Quality First

- All code MUST pass linting and formatting checks before commit.
- Functions and modules MUST follow the single responsibility principle.
- Code MUST be readable without excessive comments; naming MUST
  be self-documenting (clear variable, function, and file names).
- Dead code, unused imports, and commented-out code MUST be removed
  before merging.
- Every pull request MUST be reviewed against this constitution
  before approval.

### II. Test-Driven Development (NON-NEGOTIABLE)

- TDD is mandatory for all feature work: write tests FIRST,
  verify they FAIL, then implement until they pass.
- The Red-Green-Refactor cycle MUST be strictly followed:
  1. **Red**: Write a failing test that defines the expected behavior.
  2. **Green**: Write the minimum code to make the test pass.
  3. **Refactor**: Clean up while keeping all tests green.
- Test coverage MUST include unit tests, integration tests,
  and contract tests where applicable.
- No implementation code may be written without a corresponding
  failing test already in place.
- Tests MUST be independent and deterministic; no shared mutable
  state between test cases.

### III. User Experience Consistency

- UI components MUST follow a unified design system (consistent
  colors, spacing, typography, and interaction patterns).
- All user-facing interactions MUST provide immediate visual
  feedback (loading states, success/error indicators, transitions).
- Error messages MUST be human-readable, actionable, and
  consistent in tone across the application.
- Navigation patterns and layout conventions MUST remain uniform
  across all screens and features.
- Accessibility standards (WCAG 2.1 AA minimum) MUST be met
  for all user-facing components.

### IV. Performance Requirements

- Initial page load MUST complete within 2 seconds on standard
  broadband connections.
- UI interactions (clicks, form submissions) MUST respond within
  100ms perceived latency.
- Bundle size MUST be monitored; no single dependency may increase
  the bundle by more than 50KB without justification.
- Database queries MUST be optimized; N+1 queries are prohibited.
- Memory leaks MUST be prevented; components MUST clean up
  subscriptions, timers, and event listeners on unmount.

### V. Commit Discipline

- Developers MUST commit after every completed task or logical
  unit of work to prevent loss of progress.
- Each commit MUST be atomic: one logical change per commit with
  a clear, descriptive message.
- Commits MUST NOT introduce broken tests or linting errors;
  pre-commit hooks MUST enforce this.
- Work-in-progress code MUST be committed to a feature branch
  at minimum before ending any session.
- Commit messages MUST follow the conventional format:
  `type(scope): description` (e.g., `feat(todo): add filter`).

### VI. Reusable Components and Functions

- Before writing new code, developers MUST search for existing
  components or utilities that can be reused or extended.
- Shared UI components MUST be placed in a dedicated components
  directory and designed for reuse across features.
- Utility functions MUST be extracted into a shared utilities
  module when used in two or more locations.
- Reusable code MUST be parameterized via props, arguments, or
  configuration rather than duplicated with modifications.
- DRY (Don't Repeat Yourself) is mandatory; code duplication
  across files MUST trigger extraction into a shared module.

### VII. Centralized Business Logic

- All business rules and domain logic MUST reside in dedicated
  service or domain layers, never in UI components or API handlers.
- UI components MUST only handle presentation and user interaction;
  data transformation and validation belong in services.
- A single source of truth MUST exist for each business rule;
  no logic duplication across layers.
- State management MUST be centralized; components MUST NOT
  maintain independent copies of shared application state.
- Changes to business rules MUST require modification in exactly
  one location; if a rule change requires edits in multiple files,
  the architecture MUST be refactored.

### VIII. Leverage Available Tools and Skills

- Developers MUST use available CLI skills and automation tools
  (e.g., `/speckit.plan`, `/speckit.tasks`, `/speckit.specify`,
  `/feature-dev`, `/code-review`) to maintain quality and velocity.
- Code reviews MUST use the `/code-review` skill before merging.
- Feature development MUST follow the speckit workflow: specify,
  plan, generate tasks, then implement.
- Deployment MUST use available deployment skills (e.g., Vercel)
  rather than manual processes.
- When a tool or skill exists for a task, it MUST be used instead
  of manual, error-prone alternatives.

## Performance & Quality Standards

- **Response time**: API endpoints MUST respond within 200ms at
  p95 under normal load.
- **Test coverage**: Critical business logic MUST maintain at least
  80% line coverage; UI components MUST have snapshot or render tests.
- **Build time**: CI/CD pipeline MUST complete within 5 minutes
  for standard changes.
- **Error rate**: Production error rate MUST remain below 1% of
  total requests.
- **Lighthouse score**: All pages MUST score 90+ on Performance,
  Accessibility, Best Practices, and SEO in Lighthouse audits.

## Development Workflow

- **Feature branches**: All work MUST be done on feature branches
  following the naming convention `###-feature-name`.
- **Specification first**: Features MUST have a spec.md approved
  before implementation begins.
- **Plan before code**: An implementation plan (plan.md) MUST be
  created and reviewed before writing production code.
- **Task tracking**: Tasks MUST be generated from the plan and
  tracked; each task MUST be committed upon completion.
- **Review gate**: All code MUST pass automated tests, linting,
  and code review before merging to main.
- **Continuous commit**: Commit after every task completion;
  never accumulate uncommitted changes across multiple tasks.

## Governance

- This constitution supersedes all other development practices
  and conventions for this project.
- Amendments MUST be documented with a version bump, rationale,
  and migration plan for any breaking changes.
- All pull requests and code reviews MUST verify compliance with
  these principles before approval.
- Complexity beyond what is required MUST be justified against
  the Simplicity and Reusability principles.
- Version increments follow semantic versioning:
  - MAJOR: Principle removal or incompatible redefinition.
  - MINOR: New principle or materially expanded guidance.
  - PATCH: Clarifications, wording, or non-semantic refinements.
- Compliance review MUST occur at each sprint retrospective or
  at minimum every two weeks.
- Use CLAUDE.md for runtime development guidance that supplements
  this constitution.

**Version**: 1.0.0 | **Ratified**: 2026-02-14 | **Last Amended**: 2026-02-14
