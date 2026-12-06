# Scoped ownership

**A frontend architecture that actually makes sense.**

Scoped ownership answers two questions: who owns this code, and what may it
depend on? The directory structure shows ownership. The ESLint rule checks the
dependency direction.

## Start with an example

```text
src/
├── app/
├── compositions/
│   └── CheckoutSurface/
│       └── CheckoutSurface.tsx
├── components/
│   └── Checkout/
│       ├── Checkout.tsx
│       ├── _ui/
│       ├── _model/
│       ├── @OrderSummary/
│       └── PaymentForm/
├── entities/
│   └── Order/model.ts
└── shared/
```

- `CheckoutSurface` assembles the checkout surface.
- `Checkout` owns the checkout UI and behavior. `PaymentForm` is a child scope.
  It can be separated into it's own shared scope if it repeats in the other
  components.
- `_ui` and `_model` are private implementation folders owned by `Checkout`.
  Child scopes such as `PaymentForm` cannot import them, but they can import
  each other.
- `@OrderSummary` is a nested shared scope. `Checkout` and its direct child
  scopes may use its public root. Its internals stay private.
- `Order` owns domain behavior. `shared` contains context-free support and
  does not depend on product code.

The owner composes its children. A child does not reach into its parent's
implementation or import a sibling. Put shared state or coordination in the
nearest common owner.

## Boundaries

The default dependency direction is:

```text
app → compositions → components → entities
```

A boundary may depend on boundaries to its right, not to its left. Within one
boundary, a scope may depend on itself and descendant scopes, not sibling
scopes. These names are defaults; configure the boundaries to match your
application.

The top-level `@components` boundary is separate from nested `@Name` scopes.
It is an exception for reuse across otherwise unrelated scopes. Use it
catiously as it can become a catch-all, create broad coupling, and lead to
code spaghetti.

## Why scoped ownership instead of FSD?

Feature Sliced Design classifies product code with terms such as *feature* and
*widget*. That asks what category a piece of code fits before answering who owns
it. This architecture starts with ownership: the folder identifies the owner,
and the rule enforces which scopes it may depend on.

That is a simpler and more precise basis for architecture. It avoids debates
over product categories and makes violations concrete: an import crosses an
owner, reaches into a private folder, or points in the wrong boundary
direction. `compositions` names one responsibility—assembling routes and
surfaces—instead of adding another product-object category.

## ESLint rule

The plugin requires ESLint 9 or later. TypeScript projects must configure a
TypeScript parser. The plugin does not require React.

Defaults: source root `src`, alias `@/`, ordered boundaries
`app`, `compositions`, `components`, `entities`, support boundaries `assets`,
`lib`, `shared`, and cross-surface boundary `@components` at the `components`
level. The rule checks relative and configured-alias imports, re-exports, and
literal dynamic imports. It ignores unconfigured bare package imports and does
not read TypeScript or bundler aliases automatically.

The package is not published yet. After publication, install it with ESLint:

```sh
npm install --save-dev eslint eslint-plugin-scoped-ownership
```

```js
import scopedOwnership from "eslint-plugin-scoped-ownership";

export default [
  {
    files: ["src/**/*.{js,jsx,ts,tsx}"],
    plugins: { "scoped-ownership": scopedOwnership },
    rules: { "scoped-ownership/scoped-ownership": "error" },
  },
];
```

See the [linter guide](docs/linter.md) for options and resolution limits.

## Todo example

`examples/todo/` applies the architecture to a React TS app. It has
task and insights surfaces, shared task state, list and board views, filters,
and persistence. Its README explains the ownership decisions.

From the repository root:

```sh
npm install
npm run dev --workspace=scoped-ownership-todo-example
npm run lint:example
npm run build:example
```

## Further reading

- [Architecture guide](docs/architecture.md): full rules and examples.
- [Linter guide](docs/linter.md): installation, configuration, and limitations.
- [Todo example](examples/todo/README.md): app structure and commands.

Run `npm test` for rule and architecture tests. Run `npm run format:check` for
formatting validation.

## License

[MIT license](LICENSE)
