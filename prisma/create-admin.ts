import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { z } from "zod";
import { createDatabase } from "../src/lib/database-client.ts";
import { hashPassword } from "../src/lib/password.ts";

if (existsSync(".env")) loadEnvFile();
const url = process.env.DATABASE_URL;
const email = z.email().max(254).safeParse(process.env.ADMIN_EMAIL?.trim().toLowerCase());
const password = z.string().min(12).max(128).safeParse(process.env.ADMIN_PASSWORD);

if (!url || !email.success || !password.success) {
  console.error("Isi DATABASE_URL, ADMIN_EMAIL, dan ADMIN_PASSWORD (12–128 karakter).");
  process.exitCode = 1;
} else {
  const db = createDatabase(url);
  try {
    await db.admin.create({ data: { email: email.data, passwordHash: await hashPassword(password.data) } });
    console.log("Akun admin dibuat.");
  } catch (error) {
    if (typeof error === "object" && error && "code" in error && error.code === "P2002") {
      console.log("Akun admin sudah terdaftar.");
    } else {
      console.error("Pembuatan akun gagal. Periksa koneksi database dan status migrasi.");
      process.exitCode = 1;
    }
  } finally {
    await db.$disconnect();
  }
}
