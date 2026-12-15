import { randomBytes, randomInt } from "node:crypto";
import { CappedMap, createChallenge, verifySolution, type Challenge, type Solution } from "altcha-lib";
import { deriveKey } from "altcha-lib/algorithms/pbkdf2";

// Ключ и использованные подписи живут в одном процессе Next.js (instances: 1).
const hmacSignatureSecret = randomBytes(32).toString("hex");
const used = new CappedMap<string, boolean>({ maxSize: 10_000 });

export function createLeadChallenge() {
  return createChallenge({
    algorithm: "PBKDF2/SHA-256",
    cost: 1000,
    counter: randomInt(500, 1000),
    expiresAt: new Date(Date.now() + 120_000),
    deriveKey,
    hmacSignatureSecret,
  });
}

export async function verifyLeadChallenge(proof: unknown) {
  if (!proof || typeof proof !== "object") return false;
  const { challenge, solution } = proof as { challenge?: Challenge; solution?: Solution };
  if (!challenge?.parameters || typeof challenge.signature !== "string" || !solution) return false;

  const result = await verifySolution({ challenge, solution, deriveKey, hmacSignatureSecret })
    .catch(() => null);
  return result?.verified === true && used.setIfAbsent(challenge.signature, true);
}
