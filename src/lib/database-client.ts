import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client.ts";

export function createDatabase(url: string) {
  return new PrismaClient({ adapter: new PrismaMariaDb(url) });
}
