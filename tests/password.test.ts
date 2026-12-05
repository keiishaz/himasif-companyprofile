import { strict as assert } from "node:assert";
import { test } from "node:test";
import { hashPassword, verifyPassword } from "../src/lib/password.ts";

test("password hashes are salted and verification rejects invalid credentials", async () => {
  const password = "verify-password-01";
  const hash = await hashPassword(password);
  assert.notEqual(hash, await hashPassword(password));
  assert.equal(await verifyPassword(password, hash), true);
  assert.equal(await verifyPassword(password + "!", hash), false);
  assert.equal(await verifyPassword(password, "malformed"), false);
  assert.equal(await verifyPassword(password), false);
});
