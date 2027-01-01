import test from "node:test";
import assert from "node:assert";
import { getGreeting } from "./dist/index.js";

test("getGreeting returns correct message", () => {
  const result = getGreeting("GitHub Actions");
  assert.strictEqual(
    result,
    "Hello, GitHub Actions! Welcome to GitHub Actions CI/CD.",
  );
});
