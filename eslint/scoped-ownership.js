import fs from "node:fs";
import path from "node:path";

const DEFAULT_OPTIONS = {
  sourceRoot: "src",
  aliases: { "@": "." },
  boundaries: ["app", "compositions", "components", "entities"],
  supportBoundaries: ["assets", "lib", "shared"],
  globalComponentsBoundary: "@components",
  globalComponentsLayer: "components",
};
const SOURCE_EXTENSIONS = [".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"];

function getOptions(options, repositoryRoot) {
  const settings = {
    ...DEFAULT_OPTIONS,
    ...options,
    aliases: { ...DEFAULT_OPTIONS.aliases, ...options.aliases },
    repositoryRoot,
  };

  if (!settings.boundaries.includes(settings.globalComponentsLayer)) {
    throw new Error(
      `globalComponentsLayer must be one of the configured boundaries: ${settings.boundaries.join(", ")}`,
    );
  }

  settings.sourceDirectory = path.resolve(repositoryRoot, settings.sourceRoot);
  settings.sourceRootLabel =
    path.basename(settings.sourceRoot) || "source root";
  settings.layers = new Map(
    settings.boundaries.map((boundary, index) => [boundary, index]),
  );
  settings.layers.set(
    settings.globalComponentsBoundary,
    settings.layers.get(settings.globalComponentsLayer),
  );
  settings.supportBoundaries = new Set(settings.supportBoundaries);
  return settings;
}

function isRelativeImport(source) {
  return source.startsWith("./") || source.startsWith("../");
}

function resolveImportPath(source, importerPath, settings) {
  if (isRelativeImport(source)) {
    return path.resolve(path.dirname(importerPath), source);
  }

  const aliases = Object.entries(settings.aliases).sort(
    ([left], [right]) => right.length - left.length,
  );

  for (const [alias, target] of aliases) {
    if (source.startsWith(`${alias}/`)) {
      const suffix = source.slice(alias.length + 1);
      return path.resolve(settings.sourceDirectory, target, suffix);
    }
  }

  return null;
}

function resolveExistingModulePath(modulePath) {
  const candidates = [
    modulePath,
    ...SOURCE_EXTENSIONS.map((extension) => `${modulePath}${extension}`),
    ...SOURCE_EXTENSIONS.map((extension) =>
      path.join(modulePath, `index${extension}`),
    ),
  ];

  return candidates.find((candidate) => fs.existsSync(candidate)) ?? modulePath;
}

function getModuleInfo(modulePath, settings) {
  const relativePath = path.relative(settings.sourceDirectory, modulePath);

  if (
    !relativePath ||
    relativePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativePath)
  ) {
    return null;
  }

  const pathParts = relativePath.split(path.sep);
  const boundary = pathParts[0];
  const resolvedPath = resolveExistingModulePath(modulePath);
  const isFile =
    (fs.existsSync(resolvedPath) && fs.statSync(resolvedPath).isFile()) ||
    SOURCE_EXTENSIONS.some((extension) => resolvedPath.endsWith(extension));
  const directoryParts = isFile ? pathParts.slice(0, -1) : pathParts;
  const architectureIndex = directoryParts.findIndex((part) =>
    part.startsWith("_"),
  );
  const scopeParts =
    architectureIndex === -1
      ? directoryParts
      : directoryParts.slice(0, architectureIndex);
  let scopeGlobalIndex = -1;

  for (let index = scopeParts.length - 1; index > 0; index -= 1) {
    if (scopeParts[index].startsWith("@")) {
      scopeGlobalIndex = index;
      break;
    }
  }

  return {
    boundary,
    scope: scopeParts,
    architectureOwner:
      architectureIndex === -1
        ? null
        : directoryParts.slice(0, architectureIndex),
    scopeGlobal:
      scopeGlobalIndex === -1
        ? null
        : {
            owner: scopeParts.slice(0, scopeGlobalIndex),
            scope: scopeParts.slice(0, scopeGlobalIndex + 1),
          },
    path: relativePath,
  };
}

function isSameOrDescendant(scope, possibleParent) {
  return possibleParent.every((part, index) => scope[index] === part);
}

function formatScope(scope, settings) {
  return scope.length > 0 ? scope.join("/") : settings.sourceRootLabel;
}

function isGlobalComponents(moduleInfo, settings) {
  return moduleInfo?.boundary === settings.globalComponentsBoundary;
}

function isScopeGlobalRoot(moduleInfo, settings) {
  return (
    moduleInfo?.scopeGlobal &&
    formatScope(moduleInfo.scope, settings) ===
      formatScope(moduleInfo.scopeGlobal.scope, settings)
  );
}

function canImportScopeGlobal(importer, target, settings) {
  if (!isScopeGlobalRoot(target, settings)) {
    return false;
  }

  const owner = target.scopeGlobal.owner;

  return (
    isSameOrDescendant(importer.scope, owner) &&
    importer.scope.length <= owner.length + 1
  );
}

function isInsideScopeGlobal(importer, target) {
  return (
    target.scopeGlobal &&
    isSameOrDescendant(importer.scope, target.scopeGlobal.scope)
  );
}

function checkDependency(importer, target, settings) {
  if (!target || target.boundary === undefined) {
    return null;
  }

  if (isGlobalComponents(target, settings)) {
    return null;
  }

  if (
    target.architectureOwner &&
    (importer.boundary !== target.boundary ||
      formatScope(importer.scope, settings) !==
        formatScope(target.architectureOwner, settings))
  ) {
    return `architectural folders belong only to their owning scope; ${formatScope(target.architectureOwner, settings)} owns ${target.path}`;
  }

  if (canImportScopeGlobal(importer, target, settings)) {
    return null;
  }

  if (target.scopeGlobal && !isInsideScopeGlobal(importer, target)) {
    return `scope-global modules belong to ${formatScope(target.scopeGlobal.owner, settings)} and may only be imported at that scope level`;
  }

  if (settings.supportBoundaries.has(target.boundary)) {
    return null;
  }

  if (importer.scope.length === 0) {
    return null;
  }

  if (settings.supportBoundaries.has(importer.boundary)) {
    return `the ${importer.boundary} support boundary may not depend on ${target.boundary}`;
  }

  const importerLayer = settings.layers.get(importer.boundary);
  const targetLayer = settings.layers.get(target.boundary);

  if (importerLayer === undefined || targetLayer === undefined) {
    return null;
  }

  if (targetLayer < importerLayer) {
    return `${importer.boundary} may not depend on the higher-level ${target.boundary} boundary`;
  }

  if (targetLayer > importerLayer) {
    return null;
  }

  if (!isSameOrDescendant(target.scope, importer.scope)) {
    return `a scope may depend only on itself or descendant scopes; ${formatScope(importer.scope, settings)} cannot depend on ${formatScope(target.scope, settings)}`;
  }

  return null;
}

const scopedOwnershipRule = {
  meta: {
    type: "problem",
    docs: {
      description: "enforce scoped ownership dependency direction",
    },
    schema: [
      {
        type: "object",
        properties: {
          sourceRoot: { type: "string", minLength: 1 },
          aliases: {
            type: "object",
            additionalProperties: { type: "string" },
          },
          boundaries: {
            type: "array",
            items: { type: "string", minLength: 1 },
            minItems: 1,
          },
          supportBoundaries: {
            type: "array",
            items: { type: "string", minLength: 1 },
          },
          globalComponentsBoundary: { type: "string", minLength: 1 },
          globalComponentsLayer: { type: "string", minLength: 1 },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      forbiddenDependency: "Scoped ownership violation: {{reason}}.",
    },
  },

  create(context) {
    const repositoryRoot = context.cwd ?? process.cwd();
    const settings = getOptions(context.options[0] ?? {}, repositoryRoot);
    const importerPath = path.resolve(context.filename);
    const importer = getModuleInfo(importerPath, settings);

    if (!importer) {
      return {};
    }

    function checkSource(node) {
      const source = node.source?.value;

      if (typeof source !== "string") {
        return;
      }

      const targetPath = resolveImportPath(source, importerPath, settings);
      const target = targetPath
        ? getModuleInfo(resolveExistingModulePath(targetPath), settings)
        : null;
      const reason = checkDependency(importer, target, settings);

      if (reason) {
        context.report({
          node: node.source,
          messageId: "forbiddenDependency",
          data: { reason },
        });
      }
    }

    return {
      ExportAllDeclaration: checkSource,
      ExportNamedDeclaration: checkSource,
      ImportDeclaration: checkSource,
      ImportExpression: checkSource,
    };
  },
};

export default scopedOwnershipRule;
