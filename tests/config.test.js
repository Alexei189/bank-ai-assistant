import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../src/config/index.js";

test("loadConfig читает PORT", () => {
  const previous = process.env.PORT;
  process.env.PORT = "4010";
  try {
    assert.equal(loadConfig().port, 4010);
  } finally {
    if (previous === undefined) delete process.env.PORT;
    else process.env.PORT = previous;
  }
});
