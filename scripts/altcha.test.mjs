import assert from "node:assert/strict";
import test from "node:test";
import { solveChallenge } from "altcha-lib";
import { deriveKey } from "altcha-lib/algorithms/web/pbkdf2";
import { createLeadChallenge, verifyLeadChallenge } from "../lib/altcha.ts";

test("ALTCHA принимает решение только один раз", async () => {
  const challenge = await createLeadChallenge();
  const solution = await solveChallenge({ challenge, deriveKey });
  assert.ok(solution);
  assert.equal(await verifyLeadChallenge(null), false);
  assert.equal(await verifyLeadChallenge({ challenge, solution: { ...solution, counter: solution.counter + 1 } }), false);
  const proof = { challenge, solution };
  const results = await Promise.all([verifyLeadChallenge(proof), verifyLeadChallenge(proof)]);
  assert.deepEqual(results.sort(), [false, true]);
});
