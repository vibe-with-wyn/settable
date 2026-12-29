import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";
import type { D1Database } from "@cloudflare/workers-types";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Returns a PrismaClient bound to Cloudflare D1 when running inside a
 * Cloudflare Worker (via OpenNext's cloudflare context), or a standard
 * local SQLite PrismaClient during local Node development & Vitest runs.
 */
export function getPrismaClient(d1Binding?: D1Database): PrismaClient {
  if (d1Binding) {
    const adapter = new PrismaD1(d1Binding);
    return new PrismaClient({ adapter } as never);
  }

  // Attempt to resolve Cloudflare D1 binding from OpenNext global context
  try {
    const cfSymbol = Symbol.for("__cloudflare-context__");
    const cfContext = (globalThis as Record<symbol, { env?: { DB?: D1Database } } | undefined>)[cfSymbol];
    if (cfContext?.env?.DB) {
      const adapter = new PrismaD1(cfContext.env.DB);
      return new PrismaClient({ adapter } as never);
    }
  } catch {
    // Fallback to local SQLite outside Workers runtime
  }

  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient();
  }
  return globalForPrisma.prisma;
}

/**
 * Request-aware Prisma proxy so existing `import { prisma } from "@/shared/lib/prisma"`
 * callers seamlessly use Cloudflare D1 per-request on Workers and cached SQLite locally.
 */
export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    const client = getPrismaClient();
    const value = Reflect.get(client, prop, receiver);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
