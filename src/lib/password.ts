import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
const dummy = "00000000000000000000000000000000:" + "0".repeat(128);

function derive(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 ** 2 }, (error, key) => {
      if (error) reject(error);
      else resolve(key);
    });
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const key = await derive(password, salt);
  return `${salt}:${key.toString("hex")}`;
}

export async function verifyPassword(password: string, stored?: string) {
  const hash = stored ?? dummy;
  if (!/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(hash)) return false;
  const [salt, digest] = hash.split(":");
  const key = await derive(password, salt);
  return timingSafeEqual(key, Buffer.from(digest, "hex")) && Boolean(stored);
}
