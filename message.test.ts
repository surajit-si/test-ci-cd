import test from "node:test";
import assert from "node:assert/strict";

function canSend(text: string): boolean {
  return text.trim().length > 0;
}

test("rejects whitespace", () => {
  assert.equal(canSend("   "), false);
});

test("allows Bengali text", () => {
  assert.equal(canSend("হ্যালো"), true);
});
