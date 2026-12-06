# Scoped ownership architecture

Scoped ownership organizes code by the smallest scope that owns its UI,
behavior, state, or data needs. A small set of explicit application boundaries
explains how owned scopes are assembled into the final application. Boundary
names are conventions, not a mandatory taxonomy; the extracted linter defaults
are one usable model and can be configured for a project.

A typical layout is:

```text
src/
├── app/                 # Bootstrap, providers, and application mount
├── compositions/        # Routes and concrete surface assembly
├── components/          # Product-owned renderable scopes
├── entities/            # Domain-owned scopes
├── shared/              # Context-free reusable support
└── @components/         # Exceptional cross-surface components
```

These root directories have distinct responsibilities. Normal folders within
a boundary are ownership scopes. A scope may contain nested scopes and
architectural folders for its internal implementation:

```text
Checkout/
├── _ui/
├── _model/
├── PaymentForm/
└── OrderSummary/
```

## Ownership scopes and internal folders

A scope may depend on its own implementation and on descendant scopes. It may
not depend on an unrelated sibling scope. When sibling scopes need shared
state or behavior, move it to their nearest common owner and pass it through
an explicit interface, such as composition, props, context, or dependency
injection.

Folders prefixed with `_`, such as `_ui` and `_model`, are architectural
folders belonging to their nearest scope. The prefix distinguishes internal
organization from nested ownership scopes. Other scopes cannot reach into
those internal folders, including descendants of the owning scope. Keep
cross-scope interfaces at the owning scope's public surface rather than
importing its implementation details.

## Nested `@Name` scopes

A nested scope whose name starts with `@`, for example `@Summary`, is a
scope-global escape within its owning level. It is not a generally global
module:

```text
Order/
├── @Summary/
│   ├── Summary.tsx
│   └── index.ts
├── History/
│   └── History.tsx
└── Details/
```

The parent scope and its direct child scopes can use the public root of
`@Summary`. A deeper descendant cannot reach upward to it. Its `_ui`, `_model`,
and child-scope internals remain private; consumers should use its public
entry point and avoid deep imports. This limited visibility does not override
application boundary direction. The `@Summary` scope must not import its
consumers; coordination belongs in their nearest common owner.

## Ordered boundaries and dependency direction

An application orders its product boundaries from higher-level assembly to
lower-level ownership. The defaults used by this plugin are:

```text
app
 ↓
compositions
 ↓
components
 ↓
entities
```

An importer may depend on a lower boundary, not a higher one. Within the same
boundary, it may depend only on itself or descendant scopes. `app` is the
composition root for bootstrap and may assemble the application's surfaces.
A composition owns a concrete route or surface and its presentation assembly.
Product components own named renderable UI. Entities own domain concepts and
their behavior. Adapt the names and responsibilities to the actual project;
do not add layers just to fit a taxonomy.

### `app/`

Owns startup, providers, router setup, and the final mount. The application
entry assembles surfaces rather than accumulating all product UI.

### `compositions/`

Owns concrete routes and surface assemblies. A composition can connect
product-owned scopes with a shell, route-specific state, access/loading
boundaries, and other application-level wiring. Sibling route scopes should
not import one another merely to share a shell; compose them at their common
surface owner.

### `components/`

Owns named product-specific renderable scopes. A scope can be small or large;
size does not determine ownership. Surface selection and final-render assembly
belong in compositions.

### `entities/`

Owns domain concepts and their product-specific UI or behavior. Entity scopes
do not depend on application compositions or product components in the default
model.

### `shared/`

Owns support with no product-surface owner. Shared modules are context-free
and do not depend on product/application boundaries. Share code only when it
has no smaller, more accurate owner.

## Cross-surface `@components`

The top-level `src/@components/` directory is a separate, exceptional
cross-surface boundary. It is not a nested `@Name` scope and is not a default
shared layer. Use it only for components genuinely shared by otherwise
unrelated ownership scopes when no smaller common owner exists. Its modules
may depend on one another, but it should not become a product-specific
network.

Treat this escape hatch with extra caution: because it is available across
surfaces, it can easily become an architectural anti-pattern. If it turns into
a catch-all for code with unclear ownership, cross-surface dependencies can
accumulate into code spaghetti and make changes difficult to reason about.
Before placing something here, look for a nearest common owner; keep the
boundary small, its interfaces deliberate, and its dependencies free of
product-specific coordination. Revisit the placement if consumers or
cross-dependencies begin to grow.

## Applying the model

Place code where all of its consumers have a clear owner. If ownership grows,
promote the scope only when that broader ownership is real. Keep dependencies
flowing toward lower-level, more stable responsibilities, and let the nearest
common owner coordinate siblings. The linter enforces dependency boundaries;
meaningful names and deliberate public interfaces remain design decisions for
the project.
