import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { ESLint } from "eslint";

const repositoryRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const exampleRoot = path.join(repositoryRoot, "examples", "todo");

test("the Todo example rejects an entity importing product UI", async () => {
  const eslint = new ESLint({ cwd: exampleRoot });
  const [result] = await eslint.lintText(
    'import { TodoWorkspace } from "@/components/TodoWorkspace/TodoWorkspace";\nvoid TodoWorkspace;',
    { filePath: "src/entities/Todo/forbidden-dependency.ts" },
  );

  assert.equal(result.errorCount, 1);
  assert.equal(result.messages[0].ruleId, "scoped-ownership/scoped-ownership");
  assert.match(result.messages[0].message, /higher-level components boundary/);
});
