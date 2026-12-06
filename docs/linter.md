# ESLint plugin

`eslint-plugin-scoped-ownership` is a flat-config ESLint plugin for JavaScript
and TypeScript repositories. It requires ESLint 9 or later. For TypeScript,
configure a TypeScript-capable parser (for example, `typescript-eslint`) in the
same flat config. The rule itself uses Node.js built-ins only and has no React
runtime dependency.

## Install

```sh
npm install --save-dev eslint eslint-plugin-scoped-ownership
```

The published package name remains `eslint-plugin-scoped-ownership`; choose a
flat-config plugin key for your config. This repo has no published registry
package yet, so local development can import `./index.js` instead.

## Flat config

```js
import scopedOwnership from "eslint-plugin-scoped-ownership";

export default [
  {
    files: ["src/**/*.{js,jsx,ts,tsx,mjs,cjs}"],
    plugins: {
      "scoped-ownership": scopedOwnership,
    },
    rules: {
      "scoped-ownership/scoped-ownership": "error",
    },
  },
];
```

The rule can also be configured with one options object:

```js
"scoped-ownership/scoped-ownership": ["error", {
  sourceRoot: "src",
  aliases: { "@": "." },
  boundaries: ["app", "compositions", "components", "entities"],
  supportBoundaries: ["assets", "lib", "shared"],
  globalComponentsBoundary: "@components",
  globalComponentsLayer: "components",
}],
```

## Options and defaults

All fields are optional. Defaults reproduce the extracted source project:

| Option                     | Default                                             | Meaning                                                                                                                                                   |
| -------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sourceRoot`               | `"src"`                                             | Source tree, relative to ESLint's working directory.                                                                                                      |
| `aliases`                  | `{ "@": "." }`                                      | Import alias prefixes mapped to paths relative to `sourceRoot`. Alias keys omit a trailing slash; e.g. `"@": "src"` points at `src/src`.                  |
| `boundaries`               | `["app", "compositions", "components", "entities"]` | Ordered highest to lowest. Importers may depend on later/lower boundaries in this list, not earlier/higher ones.                                          |
| `supportBoundaries`        | `["assets", "lib", "shared"]`                       | Context-free roots. Product boundaries may use them; they cannot depend on ordered product boundaries. Support roots are not ordered against one another. |
| `globalComponentsBoundary` | `"@components"`                                     | Name of the distinct top-level cross-surface boundary.                                                                                                    |
| `globalComponentsLayer`    | `"components"`                                      | Ordered boundary whose layer position the cross-surface boundary shares. Must name an entry in `boundaries`.                                              |

For an alias `{ "@": "." }`, `@/components/Card` resolves from the configured
source root. Aliases supplied in configuration are merged over the default
alias, so a custom key can be added or `@` can be remapped. Configure every
alias the rule should understand. The rule does not read `tsconfig.json`,
Vite/Webpack configuration, or resolver plugin settings.

The boundary array is the sole ordered layer model. `supportBoundaries` and
`globalComponentsBoundary` are separate categories. Project-specific names
such as `src`, `@/`, `shared`, or `components` are not otherwise required when
you configure those options.

## Checks performed

The rule retains the source behavior:

- Relative imports and configured alias imports are checked.
- `import`, named/all `export ... from`, and statically written dynamic imports
  are checked.
- Ordered boundary direction and same-boundary scope ownership are enforced.
- `_`-prefixed architectural folders belong to their nearest scope; another
  scope cannot import their contents.
- Nested `@Name` scopes have limited owner-level visibility; their internals
  remain private.
- The configured top-level cross-surface boundary is distinct and exempt as
  in the source implementation.
- Support boundaries do not acquire dependencies on ordered product
  boundaries.
- Imports from unrelated external packages are ignored.

## Resolution behavior and limitations

This rule performs lightweight filesystem-based resolution; it is not a
replacement for a language-service module resolver. Relative paths resolve
from the importing file. Configured aliases resolve from `sourceRoot`. For
both, it checks the exact path, then `.ts`, `.tsx`, `.js`, `.jsx`, `.mjs`, and
`.cjs`, then `index` files with those extensions. It does not resolve package
exports, TypeScript `paths` automatically, custom extension rules, or arbitrary
resolver plugins. Keep `sourceRoot`, aliases, and ESLint's working directory
aligned with the project. Non-relative imports that do not match a configured
alias are treated as external and ignored.

As in the source implementation, unresolved relative/alias paths are still
classified from their lexical path, and the rule only considers the import
forms listed above. It does not validate whether an import resolves or whether
a scope's public API is represented by an index file.
