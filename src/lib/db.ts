import "server-only";
import { createDatabase } from "./database-client";

const shared = globalThis as typeof globalThis & { himasifDatabase?: ReturnType<typeof createDatabase> };

export function getDatabase() {
  if (!process.env.DATABASE_URL) return undefined;
  shared.himasifDatabase ??= createDatabase(process.env.DATABASE_URL);
  return shared.himasifDatabase;
}

export function requireDatabase() {
  const db = getDatabase();
  if (!db) throw new Error("DATABASE_URL belum dipasang");
  return db;
}
