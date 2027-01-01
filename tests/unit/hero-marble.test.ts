import { test } from "node:test";
import assert from "node:assert/strict";
import { DROP, lift } from "../../src/components/premium/hero-marble-shader.ts";

test("the marble falls from above, never sinks into the floor and is still by DROP", () => {
  assert.equal(lift(0), 3.4);
  for (let t = 0; t <= DROP; t += 0.01) assert.ok(lift(t) >= -1e-9, `below the floor at ${t}`);
  assert.equal(lift(DROP), 0);
});
