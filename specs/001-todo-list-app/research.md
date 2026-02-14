# Technology Research: Todo List Application

**Date**: 2026-02-14
**Branch**: `001-todo-list-app`

---

## Platform & Framework

### React 19 + Next.js 15 (App Router)

**Decision**: React 19 with Next.js 15 using App Router, TypeScript 5

**Rationale**:
- Next.js 15 provides production-ready Turbopack with fast HMR
- App Router leverages React Server Components and Suspense
- TypeScript 5 provides compile-time type safety for complex
  todo logic (recurring tasks, filters, sorting)
- Automatic Static Optimization for client-side-first architecture
- Typed routes catch invalid navigation at compile time

**Alternatives considered**:
- **Vite + React**: Excellent for pure client-side but lacks
  built-in SSG/routing; would need extra configuration
- **Remix**: Strong contender but smaller ecosystem for
  client-first applications
- **Create React App**: Deprecated, no longer maintained

### Tailwind CSS 4

**Decision**: Tailwind CSS 4 for styling

**Rationale**:
- 5x faster full builds, 100x faster incremental builds
- Zero configuration (`@import "tailwindcss"` and start)
- Built on modern CSS features (cascade layers, @property)
- Container queries in core for responsive components
- Utility-first approach enables rapid UI iteration

**Alternatives considered**:
- **CSS Modules**: More boilerplate, slower development
- **Styled Components**: Runtime overhead, larger bundle
- **Tailwind CSS 3**: v4 offers significant improvements

---

## State Management

### Zustand

**Decision**: Zustand for global state management

**Rationale**:
- ~3KB bundle size, minimal boilerplate
- Single store approach fits todo app domain well
- No provider wrapper needed (unlike Context API)
- Excellent TypeScript support
- Works with Next.js App Router and Server Components
- Simple mental model for tasks, filters, and UI state

**Alternatives considered**:
- **Redux Toolkit**: Overly complex for this scope, more
  boilerplate despite improvements
- **Jotai**: Atomic model adds unnecessary complexity for
  a todo app use case
- **Context API**: Performance issues with frequent updates,
  causes unnecessary re-renders
- **Recoil**: Smaller community than Zustand

---

## Local Storage & Persistence

### Dexie.js

**Decision**: Dexie.js for IndexedDB abstraction

**Rationale**:
- Powerful query capabilities for filtering, searching, sorting
- Fluent API significantly easier than native IndexedDB
- Built-in versioning for schema migrations
- Supports compound indexes for complex queries
  (e.g., "pending tasks due today")
- Bulk operations for batch updates
- Transaction support for data integrity

**Alternatives considered**:
- **localForage**: Only key-value lookups, no query capabilities
- **idb**: Too low-level, minimal abstraction
- **Native IndexedDB**: Extremely verbose callback-based API
- **localStorage**: 5-10MB limit, synchronous, no queries

---

## Date Handling

### date-fns

**Decision**: date-fns for date manipulation with custom recurring
task logic

**Rationale**:
- Functional, tree-shakable design (import only what you use)
- Immutable by default, prevents state mutations
- Works with native Date objects
- Comprehensive utilities for recurring tasks (addDays,
  addWeeks, addMonths, startOfWeek, etc.)
- Strong TypeScript support

**Alternatives considered**:
- **Day.js**: Smaller but requires plugins for advanced features
- **Temporal API**: Superior design but still requires polyfill,
  not yet stable standard
- **Moment.js**: Deprecated, large bundle (67KB), mutable API

---

## UI Component Library

### shadcn/ui (Built on Radix UI)

**Decision**: shadcn/ui component system

**Rationale**:
- Built on Radix UI's WAI-ARIA accessible primitives
- Copy-paste approach: own the code, full customization
- Pre-styled with Tailwind CSS (matches stack)
- No runtime dependency (components in project)
- Handles focus management and ARIA attributes
- Includes date pickers, combobox, and dialog components

**Alternatives considered**:
- **Radix UI alone**: Requires styling everything from scratch
- **Headless UI**: Missing some needed components (date picker)
- **Material UI**: Heavy bundle (~300KB), hard to customize
- **Mantine**: Different styling approach than Tailwind

---

## Browser Notification API

### Native Notification API + Service Worker

**Decision**: Native Web Notifications API with Service Worker

**Rationale**:
- Zero dependencies, uses browser-native capabilities
- System-level notifications work when tab not focused
- Persistent notifications via Service Worker
- Permission API provides clear user consent flow
- Integrates with PWA architecture

**Limitations**:
- Requires HTTPS (standard for production)
- Mobile support varies; degrade to in-app reminders
- Permission must be requested after user gesture

---

## PWA Support

### Serwist (next-pwa successor)

**Decision**: Serwist for Progressive Web App implementation

**Rationale**:
- Built specifically for Next.js 15 App Router
- Built on Google's Workbox service worker library
- Automatic service worker generation during build
- Offline-first caching strategies
- Turbopack compatible (unlike next-pwa)

**Alternatives considered**:
- **next-pwa**: Webpack-based, compatibility issues with
  Next.js 15 Turbopack
- **Custom service worker**: High development friction
- **Workbox directly**: More low-level configuration needed

---

## Testing Strategy

### Vitest + React Testing Library + Playwright

**Decision**: Three-tier testing strategy

**Rationale**:
- **Vitest**: 10-20x faster than Jest, native ESM/TypeScript,
  built-in coverage, excellent watch mode for TDD
- **React Testing Library**: User-centric testing, queries by
  role/label encourage accessible components
- **Playwright**: Cross-browser E2E testing, reliable
  auto-waiting, parallel execution

**TDD Workflow**:
1. Unit tests (Vitest) for business logic
2. Component tests (RTL) for UI components
3. E2E suite (Playwright) for critical user journeys

**Alternatives considered**:
- **Jest**: Slower, ESM support requires workarounds
- **Cypress**: Playwright has better cross-browser support
- **Enzyme**: Outdated, poor modern React support

---

## Form Handling

### React Hook Form

**Decision**: React Hook Form for task creation/editing

**Rationale**:
- Uncontrolled components minimize re-renders
- 12KB gzipped (vs Formik's 44KB)
- Zero dependencies
- Schema validation with Zod integration
- useFieldArray for dynamic tag management
- Excellent TypeScript inference

**Alternatives considered**:
- **Formik**: 3.6x larger bundle, more re-renders
- **Native forms**: Complex validation becomes messy
- **React Final Form**: Smaller ecosystem

---

## Final Technology Stack Summary

| Category          | Choice                          |
|-------------------|---------------------------------|
| Framework         | Next.js 15 (App Router)         |
| Language          | TypeScript 5                    |
| UI Library        | React 19                        |
| Styling           | Tailwind CSS 4                  |
| Components        | shadcn/ui (Radix UI primitives) |
| State Management  | Zustand                         |
| Storage           | IndexedDB via Dexie.js          |
| Date Handling     | date-fns                        |
| Forms             | React Hook Form + Zod           |
| Unit/Integration  | Vitest + React Testing Library  |
| E2E Testing       | Playwright                      |
| PWA               | Serwist                         |
| Notifications     | Native Notification API         |
