# Quickstart - Todo List Application

## Prerequisites

- Node.js 20+ (LTS recommended)
- npm 10+ or pnpm 9+

## Setup

```bash
# Clone and enter the project
git clone <repository-url>
cd TodoList_ClaudeAI

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Dashboard / Today view
│   ├── upcoming/page.tsx   # Upcoming tasks view
│   ├── history/page.tsx    # Completed tasks history
│   └── settings/page.tsx   # Settings screen
├── components/             # Reusable UI components
│   ├── ui/                 # shadcn/ui base components
│   ├── task/               # Task-specific components
│   ├── category/           # Category components
│   └── layout/             # Layout components (nav, sidebar)
├── services/               # Business logic layer
│   ├── task.service.ts
│   ├── category.service.ts
│   ├── tag.service.ts
│   ├── focus.service.ts
│   ├── statistics.service.ts
│   ├── notification.service.ts
│   └── validation.service.ts
├── stores/                 # Zustand state stores
│   ├── task.store.ts
│   ├── category.store.ts
│   ├── tag.store.ts
│   └── ui.store.ts
├── db/                     # Dexie.js database layer
│   ├── database.ts         # DB schema & initialization
│   ├── seed.ts             # Seed data
│   └── migrations.ts       # Schema migrations
├── lib/                    # Shared utilities
│   ├── utils.ts            # General helpers
│   ├── date.ts             # date-fns wrappers
│   ├── recurrence.ts       # Recurring task logic
│   └── constants.ts        # App constants
├── types/                  # TypeScript type definitions
│   └── index.ts            # Shared types & interfaces
└── hooks/                  # Custom React hooks
    ├── use-tasks.ts
    ├── use-categories.ts
    └── use-notifications.ts

tests/
├── unit/                   # Vitest unit tests
│   ├── services/
│   └── lib/
├── integration/            # Component integration tests
│   └── components/
└── e2e/                    # Playwright E2E tests
    └── flows/
```

## Key Commands

```bash
# Development
npm run dev              # Start dev server (Turbopack)
npm run build            # Production build
npm run start            # Start production server

# Testing (TDD workflow)
npm run test             # Run Vitest in watch mode
npm run test:run         # Run all tests once
npm run test:coverage    # Run with coverage report
npm run test:e2e         # Run Playwright E2E tests

# Code Quality
npm run lint             # ESLint check
npm run lint:fix         # ESLint auto-fix
npm run format           # Prettier format
npm run typecheck        # TypeScript type check
```

## Core Workflow (Verify MVP)

1. **Open app** — Dashboard/Today view loads
2. **Create task** — Click "+" or "Add Task", enter title, set
   priority, optionally set due date and category
3. **View tasks** — See task in list with priority badge
4. **Complete task** — Click checkbox; task shows completed state
5. **Filter tasks** — Use category/tag/priority filters
6. **Check history** — Navigate to History; see completed tasks

## Architecture Notes

- **No backend**: All data persists in IndexedDB (Dexie.js)
- **Business logic**: Centralized in `src/services/` (never in
  components)
- **State**: Zustand stores bridge services and UI
- **Components**: shadcn/ui + Tailwind CSS for consistent UX
- **Offline-first**: PWA with Serwist service worker
