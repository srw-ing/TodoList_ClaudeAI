# Data Model - Todo List Application

**Version**: 1.0
**Last Updated**: 2026-02-14
**Storage**: IndexedDB (via Dexie.js)
**Architecture**: Client-side only, no backend

---

## Entity Relationship Diagram

```
┌─────────────────────────────────────────────────────────┐
│                         TASK                            │
├─────────────────────────────────────────────────────────┤
│ PK  id: string (UUID)                                   │
│     title: string (required, non-empty)                 │
│     description: string (optional)                      │
│     priority: "High" | "Medium" | "Low"                 │
│     status: "pending" | "completed"                     │
│     dueDate: string | null (ISO 8601)                   │
│     dueTime: string | null (HH:mm)                      │
│ FK  categoryId: string → Category.id                    │
│     tagIds: string[] → Tag.id[]                         │
│     isTopThree: boolean                                 │
│     topThreeDate: string | null (YYYY-MM-DD)            │
│ FK  recurrenceId: string | null → RecurrenceRule.id     │
│     createdAt: number (timestamp ms)                    │
│     updatedAt: number (timestamp ms)                    │
│     completedAt: number | null (timestamp ms)           │
└─────────────────────────────────────────────────────────┘
           │ M:1                  │ M:N          │ 1:1
           ▼                      ▼              ▼
┌──────────────────┐  ┌───────────────┐  ┌──────────────────┐
│    CATEGORY      │  │     TAG       │  │ RECURRENCE_RULE  │
├──────────────────┤  ├───────────────┤  ├──────────────────┤
│ PK id: string    │  │ PK id: string │  │ PK id: string    │
│    name: string  │  │    name: str  │  │    frequency:    │
│    color: string │  │    createdAt  │  │      enum        │
│    isDefault: bool│  └───────────────┘  │    endDate: str? │
│    createdAt     │                      │    createdAt     │
└──────────────────┘                      └──────────────────┘

┌──────────────────────────────────────────┐
│           DAILY_STATISTICS               │
├──────────────────────────────────────────┤
│ PK  date: string (YYYY-MM-DD)            │
│     totalTasks: number                   │
│     completedTasks: number               │
│     completionRate: number (0-100)       │
│     lastUpdated: number (timestamp ms)   │
└──────────────────────────────────────────┘
```

**Relationships**:
- Task M:1 Category (each task belongs to one category)
- Task M:N Tag (via tagIds array)
- Task 1:1 RecurrenceRule (optional)
- DailyStatistics: computed aggregate, no FK relationships

---

## Entity Definitions

### 1. Task

| Field          | Type                           | Required | Default        | Constraints                  |
|----------------|--------------------------------|----------|----------------|------------------------------|
| `id`           | `string`                       | Yes      | Auto (UUID v4) | Primary key, unique          |
| `title`        | `string`                       | Yes      | -              | Non-empty, max 500 chars     |
| `description`  | `string`                       | No       | `""`           | Max 5000 chars               |
| `priority`     | `"High"\|"Medium"\|"Low"`      | Yes      | `"Medium"`     | Enum                         |
| `status`       | `"pending"\|"completed"`       | Yes      | `"pending"`    | Enum                         |
| `dueDate`      | `string \| null`               | No       | `null`         | ISO 8601 (YYYY-MM-DD)        |
| `dueTime`      | `string \| null`               | No       | `null`         | HH:mm format, requires dueDate |
| `categoryId`   | `string`                       | Yes      | Default cat ID | FK to Category.id            |
| `tagIds`       | `string[]`                     | No       | `[]`           | FK array to Tag.id           |
| `isTopThree`   | `boolean`                      | Yes      | `false`        | Max 3 per day                |
| `topThreeDate` | `string \| null`               | No       | `null`         | YYYY-MM-DD, set with isTopThree |
| `recurrenceId` | `string \| null`               | No       | `null`         | FK to RecurrenceRule.id      |
| `createdAt`    | `number`                       | Yes      | `Date.now()`   | Set once, never modified     |
| `updatedAt`    | `number`                       | Yes      | `Date.now()`   | Updated on every change      |
| `completedAt`  | `number \| null`               | No       | `null`         | Set on completion            |

### 2. Category

| Field       | Type      | Required | Default      | Constraints                     |
|-------------|-----------|----------|--------------|---------------------------------|
| `id`        | `string`  | Yes      | Auto (UUID)  | Primary key, unique             |
| `name`      | `string`  | Yes      | -            | Unique (case-insensitive), max 100 |
| `color`     | `string`  | Yes      | `"#6B7280"`  | Hex color (#RRGGBB)             |
| `isDefault` | `boolean` | Yes      | `false`      | Only one may be `true`          |
| `createdAt` | `number`  | Yes      | `Date.now()` | Set once                        |

**Rules**: Default category ("Uncategorized") cannot be deleted.
When a non-default category is deleted, its tasks move to default.

### 3. Tag

| Field       | Type     | Required | Default      | Constraints                        |
|-------------|----------|----------|--------------|------------------------------------|
| `id`        | `string` | Yes      | Auto (UUID)  | Primary key, unique                |
| `name`      | `string` | Yes      | -            | Unique (case-insensitive), max 50  |
| `createdAt` | `number` | Yes      | `Date.now()` | Set once                           |

**Rules**: When deleted, tag ID is removed from all Task.tagIds.

### 4. RecurrenceRule

| Field       | Type                              | Required | Default      | Constraints              |
|-------------|-----------------------------------|----------|--------------|--------------------------|
| `id`        | `string`                          | Yes      | Auto (UUID)  | Primary key, unique      |
| `frequency` | `"daily"\|"weekly"\|"monthly"`    | Yes      | -            | Enum                     |
| `endDate`   | `string \| null`                  | No       | `null`       | ISO 8601, must be after task dueDate |
| `createdAt` | `number`                          | Yes      | `Date.now()` | Set once                 |

**Rules**: If endDate is null, recurrence continues indefinitely.

### 5. DailyStatistics (Computed/Cached)

| Field            | Type     | Required | Default      | Constraints          |
|------------------|----------|----------|--------------|----------------------|
| `date`           | `string` | Yes      | -            | PK, YYYY-MM-DD       |
| `totalTasks`     | `number` | Yes      | `0`          | Non-negative         |
| `completedTasks` | `number` | Yes      | `0`          | Non-negative         |
| `completionRate` | `number` | Yes      | `0`          | 0-100, 2 decimals    |
| `lastUpdated`    | `number` | Yes      | `Date.now()` | Cache invalidation   |

---

## IndexedDB Schema (Dexie.js)

```typescript
import Dexie, { Table } from 'dexie';

export class TodoDatabase extends Dexie {
  tasks!: Table<Task>;
  categories!: Table<Category>;
  tags!: Table<Tag>;
  recurrenceRules!: Table<RecurrenceRule>;
  dailyStatistics!: Table<DailyStatistics>;

  constructor() {
    super('TodoDatabase');

    this.version(1).stores({
      tasks:
        'id, priority, status, dueDate, categoryId, ' +
        'isTopThree, topThreeDate, recurrenceId, ' +
        'createdAt, updatedAt, completedAt, ' +
        '[status+dueDate], [categoryId+status], ' +
        '[isTopThree+topThreeDate]',
      categories: 'id, name, isDefault',
      tags: 'id, name',
      recurrenceRules: 'id, frequency',
      dailyStatistics: 'date'
    });
  }
}
```

**Key Compound Indexes**:
- `[status+dueDate]` — Today view: pending tasks due today
- `[categoryId+status]` — Category filter: active tasks by category
- `[isTopThree+topThreeDate]` — Top 3 tasks for current day

---

## State Transitions

### Task Status Lifecycle

```
CREATE → PENDING ⇄ COMPLETED → DELETE (hard)
```

| From        | To          | Trigger         | Side Effects                                    |
|-------------|-------------|-----------------|------------------------------------------------|
| -           | `pending`   | Task creation   | Set createdAt, updatedAt, assign category      |
| `pending`   | `completed` | Mark complete   | Set completedAt; if recurring, create next     |
| `completed` | `pending`   | Revert          | Clear completedAt                              |
| any         | (deleted)   | Hard delete     | Remove from DB; clean up recurrence if orphaned |

### Recurring Task: On Completion

1. Get the task's RecurrenceRule
2. Calculate next due date based on frequency
3. If endDate is set and next date exceeds it, stop
4. Otherwise, create new Task with same fields but:
   - New UUID, status=pending, completedAt=null
   - isTopThree=false, new createdAt/updatedAt
   - dueDate set to calculated next date

### Top 3 Daily Reset

- `topThreeDate` tracks which day the selection applies to
- On app load, clear isTopThree for tasks where topThreeDate
  does not match today

---

## Seed Data

### Default Category (always present)

```typescript
{
  id: '00000000-0000-0000-0000-000000000001',
  name: 'Uncategorized',
  color: '#6B7280',
  isDefault: true,
  createdAt: Date.now()
}
```

### Sample Categories

| Name     | Color   |
|----------|---------|
| Work     | #3B82F6 |
| Personal | #10B981 |
| Study    | #8B5CF6 |
| Health   | #EF4444 |

### Sample Tags

`urgent`, `meeting`, `email`, `call`, `review`

---

## Data Integrity Rules

1. **Category deletion**: Reassign tasks to "Uncategorized" first
2. **Tag deletion**: Remove tagId from all Task.tagIds arrays
3. **Recurrence deletion**: Nullify recurrenceId on linked tasks
4. **Top 3 limit**: Max 3 tasks with isTopThree=true per date
5. **Timestamp management**: createdAt immutable, updatedAt on
   every change, completedAt set/cleared with status transitions
6. **Uniqueness**: Category names and tag names enforced
   case-insensitively at the application layer
