"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { startSession } from "@/lib/admin-session";
import { getDatabase } from "@/lib/db";
import { verifyPassword } from "@/lib/password";

const credentials = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  password: z.string().min(1).max(128),
});

export async function login(form: FormData) {
  const db = getDatabase();
  if (!db) redirect("/login?status=setup");
  const result = credentials.safeParse({ email: form.get("email"), password: form.get("password") });
  if (!result.success) redirect("/login?status=gagal");

  const bucket = Math.floor(Date.now() / (10 * 60 * 1000));
  const attempt = await db.$transaction(async (tx) => {
    await tx.$executeRaw`INSERT INTO LoginWindow (bucket, attempts) VALUES (${bucket}, 1)
      ON DUPLICATE KEY UPDATE attempts = attempts + 1`;
    await tx.loginWindow.deleteMany({ where: { bucket: { lt: bucket - 1 } } });
    return tx.loginWindow.findUniqueOrThrow({ where: { bucket } });
  });
  if (attempt.attempts > 12) redirect("/login?status=tunggu");

  const admin = await db.admin.findUnique({ where: { email: result.data.email } });
  if (!(await verifyPassword(result.data.password, admin?.passwordHash)) || !admin) {
    redirect("/login?status=gagal");
  }

  await startSession(admin.id);
  await db.loginWindow.deleteMany({ where: { bucket } });
  redirect("/admin");
}
