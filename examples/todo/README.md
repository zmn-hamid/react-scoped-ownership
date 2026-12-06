# Todo example

A multi-surface React + TypeScript app that uses the default scoped-ownership
model. Users can create tasks with notes, area, priority, and due date; search
and filter them; switch between list and board views; complete or remove them;
and review task insights. State persists in browser storage.

## Architecture in use

```text
src/
├── app/main.tsx
├── @components/SurfaceBrand/          # Cross-surface brand mark
├── compositions/TodoApp/
│   ├── TodoApp.tsx                    # Owns surface assembly and shared state
│   ├── _model/useTodoStore.ts         # Persistence and lifecycle
│   ├── _ui/SurfaceNavigation.tsx     # Private composition UI
│   ├── TodoSurface/
│   └── InsightsSurface/
├── components/
│   ├── TodoWorkspace/
│   │   ├── _model/                   # Workspace-local view state
│   │   ├── _ui/                      # Workspace-owned implementation
│   │   ├── @PriorityBadge/           # Owner-level reuse for list and board
│   │   ├── TodoComposer/
│   │   ├── TodoFilters/
│   │   ├── TodoList/_ui/TodoRow.tsx
│   │   └── TodoBoard/_ui/TodoCard.tsx
│   └── InsightsPanel/_ui/            # InsightsPanel-owned implementation
├── entities/Todo/model.ts            # Todo rules, actions, and selectors
└── shared/                           # IDs, date helpers, and styles
```

The `TodoApp` composition is the nearest common owner for task state shared by
the task and insights surfaces. It passes the same state and actions down;
neither surface imports its sibling. The nested `@PriorityBadge` is local to
`TodoWorkspace` and is shared by its direct child list and board scopes. Its
internals remain private. By contrast, top-level `@components/SurfaceBrand` is
used across the app surfaces. The composition's `_ui`, workspace `_model` and
`_ui`, and each child scope's `_ui` demonstrate nearest-scope implementation
folders.

## Run and validate

From the repository root, install once and then run:

```sh
npm install
npm run dev --workspace=scoped-ownership-todo-example
npm run lint:example
npm run build:example
npm run test:example
```

The dev server prints a local URL. `build` runs TypeScript checking followed by
a Vite production build. The architecture test feeds an intentionally invalid
entity-to-product-UI import to ESLint and asserts that the ownership rule
rejects it. The rule package is imported from this repository's `index.js` so
the example exercises the extracted plugin without requiring a published
package.
