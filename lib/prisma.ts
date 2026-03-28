import { PrismaClient } from "@prisma/client";
import { hasUsableDb } from "@/lib/config";

declare global {
  // eslint-disable-next-line no-var
  var __goldMonitorPrisma: PrismaClient | undefined;
}

export const prisma =
  !hasUsableDb
    ? null
    : global.__goldMonitorPrisma ??
      new PrismaClient({
        log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"]
      });

if (prisma && process.env.NODE_ENV !== "production") {
  global.__goldMonitorPrisma = prisma;
}
