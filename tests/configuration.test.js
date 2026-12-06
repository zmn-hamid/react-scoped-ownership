import { RuleTester } from "eslint";
import plugin, { scopedOwnershipRule } from "../index.js";

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
});

const customOptions = {
  sourceRoot: "client",
  aliases: { "~": ".", "#": "." },
  boundaries: ["bootstrap", "surface", "product", "domain"],
  supportBoundaries: ["common"],
  globalComponentsBoundary: "@global",
  globalComponentsLayer: "product",
};

ruleTester.run("scoped-ownership configuration", scopedOwnershipRule, {
  valid: [
    {
      filename: "client/bootstrap/main.js",
      code: 'import Surface from "~/surface/Main";',
      options: [customOptions],
    },
    {
      filename: "client/product/Todo/Todo.js",
      code: 'import { normalize } from "#/common/normalize";',
      options: [customOptions],
    },
    {
      filename: "client/product/Todo/Todo.js",
      code: 'import React from "react";',
      options: [customOptions],
    },
    {
      filename: "client/product/Todo/Todo.js",
      code: 'import { SharedWidget } from "~/@global/SharedWidget";',
      options: [customOptions],
    },
    {
      filename: "src/product/Todo/Todo.js",
      code: 'import { other } from "@/product/Other";',
    },
  ],
  invalid: [
    {
      filename: "client/domain/Todo/model.js",
      code: 'import { start } from "~/bootstrap/start";',
      options: [customOptions],
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "client/product/Todo/Todo.js",
      code: 'import { Other } from "#/product/Other";',
      options: [customOptions],
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "client/common/normalize.js",
      code: 'export * from "~/domain/Todo/model";',
      options: [customOptions],
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "client/product/Todo/Todo.js",
      code: 'const model = import("#/product/Other");',
      options: [customOptions],
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "client/domain/Todo/model.js",
      code: 'export { start } from "~/bootstrap/start";',
      options: [customOptions],
      errors: [{ messageId: "forbiddenDependency" }],
    },
  ],
});

ruleTester.run(
  "scoped-ownership default configuration",
  plugin.rules["scoped-ownership"],
  {
    valid: [
      {
        filename: "src/app/App.tsx",
        code: 'import { TodoPanel } from "@/components/TodoPanel";',
      },
      {
        filename: "src/components/TodoPanel/TodoPanel.tsx",
        code: 'import { Todo } from "@/entities/Todo";',
      },
    ],
    invalid: [
      {
        filename: "src/entities/Todo/model.ts",
        code: 'import { TodoPanel } from "@/components/TodoPanel";',
        errors: [{ messageId: "forbiddenDependency" }],
      },
      {
        filename: "src/shared/format.ts",
        code: 'import { Todo } from "@/entities/Todo";',
        errors: [{ messageId: "forbiddenDependency" }],
      },
    ],
  },
);
