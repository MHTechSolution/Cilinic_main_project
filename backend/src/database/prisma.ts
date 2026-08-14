import { PrismaClient } from "@prisma/client";
import { PrismaBetterSQLite3 } from "@prisma/adapter-better-sqlite3";
import { env } from "../config/env";

// Resolve "file:./clinic.db" style DATABASE_URL into a plain filesystem path
// for the better-sqlite3 driver adapter.
function resolveSqliteFilePath(databaseUrl: string): string {
  return databaseUrl.replace(/^file:/, "");
}

const adapter = new PrismaBetterSQLite3({
  url: resolveSqliteFilePath(env.DATABASE_URL),
});

declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

// Reuse a single PrismaClient instance across module reloads (dev) so we
// never exhaust SQLite file handles.
export const prisma =
  global.__prisma ??
  new PrismaClient({
    adapter,
    log: env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (env.NODE_ENV === "development") {
  global.__prisma = prisma;
}

export async function disconnectPrisma(): Promise<void> {
  await prisma.$disconnect();
}
