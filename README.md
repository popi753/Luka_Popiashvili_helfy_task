# Luka_Popiashvili_helfy_task — Task Manager App

Full-stack task management application with a Node.js/Express REST API backend and a React/TypeScript/Vite frontend using TanStack React Query and React Router.

## Tech Stack

- **Backend**: Node.js, Express 5, CORS, Morgan (in-memory store seeded with 50 tasks)
- **Frontend**: React 19, TypeScript, Vite (with React Compiler), React Router 7, TanStack React Query 5

## Project Structure

```text
helfy-task/
├── backend/
│   ├── middleware/
│   │   └── task.middleware.js   # Request body validation (validateTask)
│   ├── routes/
│   │   └── taskRoute.js         # /api/tasks CRUD, toggle, filtering & pagination
│   ├── package.json
│   └── server.js                # Express app setup on port 4000
└── frontend/
    ├── src/
    │   ├── components/          # FilterButton, FilterTab, Modal, PrimaryButton, PriorityBadge, TaskCard
    │   ├── hooks/               # useModal, useTaskList, useTaskPage
    │   ├── routes/              # TaskList (/), TaskPage (/task/:id)
    │   ├── services/            # Fetch wrapper & task API functions (http://localhost:4000/api)
    │   ├── styles/              # Component & page CSS stylesheets
    │   ├── types/               # TypeScript definitions (Task, TaskPriority, TaskFilter)
    │   ├── App.tsx
    │   └── main.tsx
    ├── package.json
    └── vite.config.ts           # Dev server on port 3000
```

## Setup & Running Locally

Start the backend and frontend in two separate terminals from the project root (`helfy-task/`).

### 1. Backend

```bash
cd backend
npm install
npm run start
```

- Runs `node --watch server.js` on `http://localhost:4000`.
- CORS allows requests from `http://localhost:3000`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

- Runs Vite dev server on `http://localhost:3000`.
- Other available scripts in `frontend/`:
  - `npm run build` — Type-checks (`tsc -b`) and builds for production (`vite build`).
  - `npm run lint` — Runs ESLint across the frontend codebase.

## Features

- **Infinite-Scroll Task Carousel (`/`)**: Fetches tasks in pages of 10 with React Query `useInfiniteQuery` and automatically loads the next page via `IntersectionObserver` as you scroll horizontally (plus left/right navigation buttons and retry handling on errors).
- **Status Filtering**: Switch between `All`, `Completed`, and `Pending` tabs with server-backed counts.
- **Create & Edit Task Modal**: Native `<dialog>` modal reused for creating tasks (`TaskList`) and editing existing tasks (`TaskPage`), with validation matching the backend rules.
- **Task Details (`/task/:id`)**: View full description and metadata, edit task details, toggle completion status, or delete a task with confirmation.

## API Documentation

Base URL: `http://localhost:4000/api` (plus `GET /` returning `{ "success": true }`).

### Task Schema

```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread, and vegetables",
  "completed": false,
  "createdAt": "2026-12-14T18:30:00.000Z",
  "priority": "high"
}
```

### Validation Rules (`POST` & `PUT`)

Enforced by `validateTask` in `backend/middleware/task.middleware.js`:

- `title`: required string, minimum length `3`
- `description`: required string, length between `10` and `100`
- `completed`: required `boolean`
- `priority`: required, one of `"low"`, `"medium"`, `"high"`

Validation failures return `400 Bad Request` with `{ "error": { "<field>": "<message>" } }`.

### Endpoints

| Method | Endpoint | Description | Query / Body | Response |
| --- | --- | --- | --- | --- |
| `GET` | `/api/tasks` | List tasks (paginated or full) | Optional `?page=1&limit=10&filter=all\|completed\|pending` (`limit` clamped `1..100`) | `200` `{ tasks, counts }` (unpaginated) or `{ tasks, page, limit, total, hasMore, nextPage, counts }` |
| `GET` | `/api/tasks/:id` | Get a single task by ID | Path param `id` (numeric) | `200` `{ task }` or `400` `{ error: { message: "Invalid task ID" } }` |
| `POST` | `/api/tasks` | Create a new task | JSON body (`title`, `description`, `completed`, `priority`) | `201` `{ data: newTask }` or `400` validation errors |
| `PUT` | `/api/tasks/:id` | Update an existing task | JSON body (`title`, `description`, `completed`, `priority`) | `200` `{ data: updatedTask }`, `400`, or `404` |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID | Path param `id` | `200` `{ data: { message: "Task deleted successfully" } }` or `404` |
| `PATCH` | `/api/tasks/:id/toggle` | Toggle `completed` status | Path param `id` | `200` `{ data: updatedTask }` or `404` |

## Assumptions & Design Decisions

- **Backward-compatible pagination**: `GET /api/tasks` paginates only when `page` or `limit` is provided, and always returns `counts` (`all`, `completed`, `pending`) so filter badges remain accurate before all pages are loaded.
- **Shared modal form**: A single `<dialog>` component (`Modal.tsx` + `useModal.ts`) handles both task creation (`mode="create"`) and editing (`mode="edit"`) to avoid duplicated form markup and validation logic.
- **react-query**: All data fetching and mutations are handled with TanStack React Query 5, including infinite scrolling, caching, and error handling.
- **Cache invalidation**: Mutations (`createTask`, `updateTask`, `deleteTask`, `toggleTaskCompletion`) invalidate React Query caches (`["taskList"]` and `["task", id]`) so list counts and detail views stay synchronized.


## Time Spent on Each Part

- **Backend API**: 60 minutes
- **Frontend Core Features**: 120 minutes
- **Styling Polish**: 60 minutes
- **Testing & Debugging**: 30 minutes
- **Writing Clean Code, Refactoring & Commits**: ∞ minutes

