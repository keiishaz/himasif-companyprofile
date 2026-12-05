import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDatabase, requireDatabase } from "./db";

const cookieName = "himasif_session";
const sessionDuration = 8 * 60 * 60 * 1000;
const digest = (token: string) => createHash("sha256").update(token).digest("hex");

export async function getAdminSession() {
  const db = getDatabase();
  const token = (await cookies()).get(cookieName)?.value;
  if (!db || !token || !/^[a-f0-9]{64}$/.test(token)) return null;

  return db.session.findFirst({
    where: { digest: digest(token), expiresAt: { gt: new Date() } },
    select: { admin: { select: { id: true, email: true } } },
  });
}

export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect("/login");
  return session.admin;
}

export async function startSession(adminId: string) {
  const db = requireDatabase();
  const token = randomBytes(32).toString("hex");
  const now = new Date();
  const expiresAt = new Date(now.getTime() + sessionDuration);
  await db.$transaction([
    db.session.deleteMany({ where: { expiresAt: { lte: now } } }),
    db.session.create({ data: { digest: digest(token), adminId, expiresAt } }),
  ]);

  (await cookies()).set(cookieName, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production" && !/^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?\/?$/.test(process.env.SITE_URL ?? ""),
    expires: expiresAt,
    path: "/",
  });
}

export async function endSession() {
  const storage = await cookies();
  const token = storage.get(cookieName)?.value;
  if (token) await getDatabase()?.session.deleteMany({ where: { digest: digest(token) } });
  storage.delete(cookieName);
}
