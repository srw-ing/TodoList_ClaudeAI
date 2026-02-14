# Tasks: Todo List Application

**Input**: Design documents from `/specs/001-todo-list-app/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/service-interfaces.ts

**Tests**: Included per Constitution Principle II (TDD is NON-NEGOTIABLE). Tests MUST be written FIRST, verified to FAIL, then implementation proceeds.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization, tooling, and base configuration

- [x] T001 Initialize Next.js 15 project with TypeScript 5, React 19, and App Router in project root
- [x] T002 [P] Configure Tailwind CSS 4 with base theme (colors, spacing, typography) in src/app/globals.css
- [x] T003 [P] Install and initialize shadcn/ui with base components (button, input, dialog, checkbox, badge, select, popover, calendar, dropdown-menu, toast) in src/components/ui/
- [x] T004 [P] Configure ESLint + Prettier with strict TypeScript rules in eslint.config.mjs and .prettierrc
- [x] T005 [P] Configure Vitest with React Testing Library and jsdom environment in vitest.config.ts
- [x] T006 [P] Configure Playwright for E2E testing with Chromium in playwright.config.ts

**Checkpoint**: Project builds, lints, and test runner executes with zero errors

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T007 Define all TypeScript types and interfaces (Task, Category, Tag, RecurrenceRule, DailyStatistics, DTOs, filter/sort types) in src/types/index.ts per contracts/service-interfaces.ts
- [x] T008 Create Dexie.js database schema with all 5 stores (tasks, categories, tags, recurrenceRules, dailyStatistics) and compound indexes in src/db/database.ts per data-model.md
- [x] T009 [P] Create seed data with default "Uncategorized" category and database initialization logic in src/db/seed.ts
- [x] T010 [P] Create shared utility functions (cn, generateId via uuid) in src/lib/utils.ts
- [x] T011 [P] Create date utility wrappers using date-fns (formatDate, isToday, isOverdue, isFuture, formatRelative) in src/lib/date.ts
- [x] T012 [P] Define app-wide constants (PRIORITY_OPTIONS, STATUS_OPTIONS, MAX_TOP_THREE, DEFAULT_CATEGORY_ID, RECURRENCE_OPTIONS) in src/lib/constants.ts
- [x] T013 Implement validation service with Zod schemas for task, category, and tag validation in src/services/validation.service.ts
- [x] T014 Create UI store (Zustand) for sidebar state, active view, modal state, and toast notifications in src/stores/ui.store.ts
- [x] T015 Create root layout with responsive sidebar navigation and mobile bottom nav in src/app/layout.tsx, src/components/layout/nav-sidebar.tsx, src/components/layout/header.tsx, and src/components/layout/mobile-nav.tsx

**Checkpoint**: Foundation ready — database initializes, types compile, layout renders, navigation works

---

## Phase 3: User Story 1 - Core Task Management (Priority: P1) MVP

**Goal**: Users can create, view, edit, delete, and complete tasks with title, description, and priority

**Independent Test**: Create a task with title and priority, edit it, mark complete, delete it — all operations work end-to-end

### Tests for User Story 1

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T016 [P] [US1] Unit test for task service CRUD operations (create, get, update, delete, complete, revert) in tests/unit/services/task.service.test.ts
- [x] T017 [P] [US1] Unit test for validation service (valid task, empty title rejection, priority enum validation) in tests/unit/services/validation.service.test.ts
- [x] T018 [P] [US1] Integration test for task-form component (render form, submit valid task, show validation errors) in tests/integration/components/task-form.test.tsx
- [x] T019 [P] [US1] Integration test for task-list component (render tasks, click complete, click delete with confirmation) in tests/integration/components/task-list.test.tsx

### Implementation for User Story 1

- [x] T020 [US1] Implement task service with CRUD, complete/revert, getTasks with filter/sort in src/services/task.service.ts
- [x] T021 [US1] Create task Zustand store bridging task service to UI (tasks array, loading state, CRUD actions) in src/stores/task.store.ts
- [x] T022 [US1] Create use-tasks hook exposing store actions and derived state (pendingTasks, completedTasks) in src/hooks/use-tasks.ts
- [x] T023 [US1] Create task-form component with React Hook Form + Zod (title input, priority select, description textarea, submit/cancel) in src/components/task/task-form.tsx
- [x] T024 [US1] Create task-item component (checkbox, title, priority badge, edit/delete actions, completed strikethrough) in src/components/task/task-item.tsx
- [x] T025 [US1] Create task-list component rendering task-item array with empty state message in src/components/task/task-list.tsx
- [x] T026 [US1] Create task-detail dialog/sheet showing full task info with inline editing in src/components/task/task-detail.tsx
- [x] T027 [US1] Build Dashboard page with task-list, floating add-task button, and task-form dialog in src/app/page.tsx
- [x] T028 [US1] E2E test for full task CRUD flow (create → view → edit → complete → revert → delete) in tests/e2e/flows/task-crud.spec.ts

**Checkpoint**: User Story 1 fully functional — create, edit, complete, delete tasks with priority. MVP is usable.

---

## Phase 4: User Story 2 - Daily Planning & Views (Priority: P2)

**Goal**: Users see Today dashboard, Upcoming view, and overdue indicators

**Independent Test**: Create tasks with past/today/future due dates, verify correct view assignment and overdue badges

### Tests for User Story 2

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T029 [P] [US2] Unit test for daily planning service (getTodayTasks, getUpcomingTasks, getOverdueTasks, getDashboardSummary) in tests/unit/services/daily-planning.service.test.ts
- [x] T030 [P] [US2] Unit test for date utility functions (isToday, isOverdue, isFuture) in tests/unit/lib/date.test.ts

### Implementation for User Story 2

- [x] T031 [US2] Implement daily planning service with today/upcoming/overdue queries using [status+dueDate] compound index in src/services/daily-planning.service.ts
- [x] T032 [US2] Create daily-summary component showing today count, overdue count, and upcoming count in src/components/stats/daily-summary.tsx
- [x] T033 [US2] Add overdue visual indicator (red badge/color) to task-item component in src/components/task/task-item.tsx
- [x] T034 [US2] Update Dashboard page to filter by Today tasks and show daily-summary widget in src/app/page.tsx
- [x] T035 [US2] Build Upcoming page with chronologically sorted future tasks in src/app/upcoming/page.tsx
- [x] T036 [US2] E2E test for daily planning flow (create tasks with various dates → verify Today/Upcoming views → check overdue indicator) in tests/e2e/flows/daily-planning.spec.ts

**Checkpoint**: Today dashboard shows correct tasks, Upcoming view works, overdue tasks have visual indicators

---

## Phase 5: User Story 3 - Categories & Organization (Priority: P3)

**Goal**: Users can create categories with colors, assign to tasks, add tags, and filter by category/tag

**Independent Test**: Create categories, assign to tasks, add tags, filter task list by category and tag

### Tests for User Story 3

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T037 [P] [US3] Unit test for category service (create, getAll, update, delete with task reassignment, getDefault) in tests/unit/services/category.service.test.ts
- [x] T038 [P] [US3] Unit test for tag service (create, getAll, delete with cleanup from tasks) in tests/unit/services/tag.service.test.ts
- [x] T039 [P] [US3] Integration test for task-filters component (filter by category, filter by tag, clear filters) in tests/integration/components/task-filters.test.tsx
- [x] T040 [P] [US3] Integration test for category-manager component (create category, edit color, delete with confirmation) in tests/integration/components/category-manager.test.tsx

### Implementation for User Story 3

- [x] T041 [US3] Implement category service with CRUD, default protection, and task reassignment on delete in src/services/category.service.ts
- [x] T042 [US3] Implement tag service with CRUD and tagId cleanup from tasks on delete in src/services/tag.service.ts
- [x] T043 [P] [US3] Create category Zustand store (categories array, CRUD actions) in src/stores/category.store.ts
- [x] T044 [P] [US3] Create tag Zustand store (tags array, CRUD actions) in src/stores/tag.store.ts
- [x] T045 [P] [US3] Create use-categories hook in src/hooks/use-categories.ts
- [x] T046 [P] [US3] Create use-tags hook in src/hooks/use-tags.ts
- [x] T047 [P] [US3] Create category-badge component (colored pill with category name) in src/components/category/category-badge.tsx
- [x] T048 [P] [US3] Create category-picker dropdown component in src/components/category/category-picker.tsx
- [x] T049 [P] [US3] Create tag-badge component (small label chip) in src/components/tag/tag-badge.tsx
- [x] T050 [P] [US3] Create tag-picker combobox with create-new-tag option in src/components/tag/tag-picker.tsx
- [x] T051 [P] [US3] Create tag-input component for inline tag entry in src/components/tag/tag-input.tsx
- [x] T052 [US3] Create category-manager component (list, add, edit color, delete) in src/components/category/category-manager.tsx
- [x] T053 [US3] Create task-filters component (category dropdown, tag dropdown, priority dropdown, status toggle, clear all) in src/components/task/task-filters.tsx
- [x] T054 [US3] Update task-form to include category-picker and tag-picker in src/components/task/task-form.tsx
- [x] T055 [US3] Update task-item to display category-badge and tag-badges in src/components/task/task-item.tsx
- [x] T056 [US3] Build Settings page with category-manager and tag list management in src/app/settings/page.tsx
- [x] T057 [US3] Add task-filters to Dashboard and Upcoming pages in src/app/page.tsx and src/app/upcoming/page.tsx
- [x] T058 [US3] E2E test for categories and tags flow (create category → assign to task → add tags → filter by category → filter by tag) in tests/e2e/flows/categories-tags.spec.ts

**Checkpoint**: Categories and tags fully functional. Tasks filterable by category, tag, priority, and status.

---

## Phase 6: User Story 4 - Scheduling & Deadlines (Priority: P4)

**Goal**: Users can set due date/time, configure reminders, and create recurring tasks

**Independent Test**: Set due date/time on a task, create a daily recurring task, complete it and verify new instance is created

### Tests for User Story 4

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T059 [P] [US4] Unit test for recurrence utility (calculateNextDueDate for daily/weekly/monthly, endDate boundary) in tests/unit/lib/recurrence.test.ts
- [x] T060 [P] [US4] Unit test for notification service (scheduleReminder, cancelReminder, permission handling) in tests/unit/services/notification.service.test.ts

### Implementation for User Story 4

- [x] T061 [US4] Implement recurrence utility with calculateNextDueDate and shouldCreateNextInstance logic in src/lib/recurrence.ts
- [x] T062 [US4] Implement notification service using browser Notification API with permission flow and scheduling in src/services/notification.service.ts
- [x] T063 [US4] Create use-notifications hook in src/hooks/use-notifications.ts
- [x] T064 [US4] Update task-form with date picker (shadcn/ui calendar), time input, and recurrence selector (daily/weekly/monthly + end date) in src/components/task/task-form.tsx
- [x] T065 [US4] Update task service completeTask to check recurrence and create next instance via recurrence utility in src/services/task.service.ts
- [x] T066 [US4] Add notification/reminder toggle and time-before selector to task-detail in src/components/task/task-detail.tsx
- [x] T067 [US4] Add notification preferences to Settings page in src/app/settings/page.tsx

**Checkpoint**: Due dates, times, reminders, and recurring tasks work. Completing a recurring task creates the next instance.

---

## Phase 7: User Story 5 - Priority & Focus Tools (Priority: P5)

**Goal**: Users can highlight Top 3 tasks for the day and sort tasks by priority, deadline, or creation date

**Independent Test**: Select 3 tasks as Top 3, verify highlight and pinning. Sort by each criterion and verify order.

### Tests for User Story 5

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T068 [P] [US5] Unit test for focus service (setTopThree, removeTopThree, max 3 enforcement, daily reset) in tests/unit/services/focus.service.test.ts

### Implementation for User Story 5

- [x] T069 [US5] Implement focus service with Top 3 management, daily reset, and max-3 enforcement in src/services/focus.service.ts
- [x] T070 [US5] Create use-focus hook exposing Top 3 state and actions in src/hooks/use-focus.ts
- [x] T071 [US5] Create task-sort dropdown component (sort by priority, deadline, created date, direction toggle) in src/components/task/task-sort.tsx
- [x] T072 [US5] Add Top 3 star/pin toggle to task-item with visual highlight in src/components/task/task-item.tsx
- [x] T073 [US5] Add Top 3 section (pinned at top) and task-sort controls to Dashboard in src/app/page.tsx
- [x] T074 [US5] Implement sort logic in task-list with tiebreaker (createdAt oldest first) in src/components/task/task-list.tsx

**Checkpoint**: Top 3 tasks highlighted and pinned. Sorting works by all criteria with correct tiebreaker.

---

## Phase 8: User Story 6 - Progress Tracking (Priority: P6)

**Goal**: Users can view completed tasks history and daily completion statistics

**Independent Test**: Complete several tasks, navigate to History, verify completion list and daily statistics display

### Tests for User Story 6

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T075 [P] [US6] Unit test for statistics service (getDailyStatistics, getStatisticsRange, recalculate on task change) in tests/unit/services/statistics.service.test.ts

### Implementation for User Story 6

- [x] T076 [US6] Implement statistics service with on-demand calculation, caching in dailyStatistics store, and invalidation on task changes in src/services/statistics.service.ts
- [x] T077 [US6] Create use-statistics hook exposing daily stats and history data in src/hooks/use-statistics.ts
- [x] T078 [US6] Create completion-chart component showing daily completion counts (bar or line visualization) in src/components/stats/completion-chart.tsx
- [x] T079 [US6] Build History page with completed tasks list (sorted by completedAt desc) and date range picker in src/app/history/page.tsx
- [x] T080 [US6] Add daily statistics widget (tasks completed today, completion rate) to Dashboard in src/app/page.tsx

**Checkpoint**: History shows all completed tasks. Daily statistics calculated and displayed accurately.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: PWA support, performance, accessibility, and final polish

- [x] T081 [P] Configure Serwist for PWA/offline-first support with service worker and caching strategies in next.config.ts and src/app/manifest.ts
- [x] T082 [P] Create PWA manifest with app name, theme color, and icons (192x192, 512x512) in public/manifest.json and public/icons/
- [x] T083 [P] Add toast notifications (shadcn/ui toast) for all user actions (task created, deleted, completed, errors) across all pages
- [x] T084 Performance audit — verify Lighthouse 90+ on all metrics, optimize bundle size, lazy-load heavy components
- [x] T085 Accessibility audit — verify WCAG 2.1 AA compliance (keyboard navigation, screen reader labels, focus management, color contrast)
- [x] T086 Run quickstart.md validation — follow setup guide on clean environment and verify all steps work

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational — no other story dependencies
- **User Story 2 (Phase 4)**: Depends on Foundational — uses task-item from US1
- **User Story 3 (Phase 5)**: Depends on Foundational — integrates with task-form/task-item from US1
- **User Story 4 (Phase 6)**: Depends on Foundational — extends task-form and task service from US1
- **User Story 5 (Phase 7)**: Depends on Foundational — extends task-item and Dashboard from US1
- **User Story 6 (Phase 8)**: Depends on Foundational — reads completed tasks from US1
- **Polish (Phase 9)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (P1)**: Foundation only — standalone MVP
- **US2 (P2)**: Foundation only — adds views, can start in parallel with US1
- **US3 (P3)**: Foundation + US1 task-form/task-item — extends existing components
- **US4 (P4)**: Foundation + US1 task-form/task-service — extends with scheduling
- **US5 (P5)**: Foundation + US1 task-item/Dashboard — extends with focus tools
- **US6 (P6)**: Foundation + US1 task service — reads completion data

### Within Each User Story

- Tests MUST be written and FAIL before implementation (TDD)
- Services before stores
- Stores before hooks
- Hooks before components
- Components before pages
- Commit after each task

### Parallel Opportunities

- Setup: T002, T003, T004, T005, T006 all parallel (after T001)
- Foundational: T009, T010, T011, T012 parallel; T007, T008 first
- US1 Tests: T016, T017, T018, T019 all parallel
- US3: T043-T051 many parallel component tasks
- US stories 1-2 can run in parallel after Foundation
- US stories 3-6 can begin as soon as US1 components exist

---

## Parallel Example: User Story 1

```bash
# Launch all tests together (TDD - write failing tests first):
Task: "T016 Unit test for task service in tests/unit/services/task.service.test.ts"
Task: "T017 Unit test for validation service in tests/unit/services/validation.service.test.ts"
Task: "T018 Integration test for task-form in tests/integration/components/task-form.test.tsx"
Task: "T019 Integration test for task-list in tests/integration/components/task-list.test.tsx"

# After tests written and failing, implement service + store + hook:
Task: "T020 Implement task service in src/services/task.service.ts"
Task: "T021 Create task Zustand store in src/stores/task.store.ts"
Task: "T022 Create use-tasks hook in src/hooks/use-tasks.ts"

# Then build components in parallel:
Task: "T023 Create task-form in src/components/task/task-form.tsx"
Task: "T024 Create task-item in src/components/task/task-item.tsx"
Task: "T025 Create task-list in src/components/task/task-list.tsx"
Task: "T026 Create task-detail in src/components/task/task-detail.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1 (TDD: tests → implementation)
4. **STOP and VALIDATE**: Create task, edit, complete, delete — all work
5. Deploy/demo if ready

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. User Story 1 → Test independently → Deploy (MVP!)
3. User Story 2 → Today/Upcoming views → Deploy
4. User Story 3 → Categories/tags/filters → Deploy
5. User Story 4 → Scheduling/recurring → Deploy
6. User Story 5 → Top 3/sorting → Deploy
7. User Story 6 → History/statistics → Deploy
8. Polish → PWA, performance, accessibility → Final Deploy

### Sequential (Recommended for Solo Developer)

P1 → P2 → P3 → P4 → P5 → P6 → Polish

Each story builds on previous and adds incremental value.

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- TDD: Verify tests FAIL before implementing (Constitution Principle II)
- Commit after each task (Constitution Principle V)
- All business logic in services only (Constitution Principle VII)
- Reuse components from src/components/ui/ (Constitution Principle VI)
- Stop at any checkpoint to validate story independently
