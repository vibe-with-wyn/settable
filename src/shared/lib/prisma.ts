import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";
import type { D1Database } from "@cloudflare/workers-types";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const d1ClientCache = new WeakMap<D1Database, PrismaClient>();

function getOrCreateD1Client(d1Binding: D1Database): PrismaClient {
  let client = d1ClientCache.get(d1Binding);
  if (!client) {
    const adapter = new PrismaD1(d1Binding);
    client = new PrismaClient({ adapter } as never);
    d1ClientCache.set(d1Binding, client);
  }
  return client;
}

/**
 * Returns a PrismaClient bound to Cloudflare D1 when running inside a
 * Cloudflare Worker (via OpenNext's cloudflare context), or a standard
 * local SQLite PrismaClient during local Node development & Vitest runs.
 * Clients are cached per D1Database binding via WeakMap to avoid re-instantiating
 * PrismaClient on every property access.
 */
export function getPrismaClient(d1Binding?: D1Database): PrismaClient {
  if (d1Binding) {
    return getOrCreateD1Client(d1Binding);
  }

  // Attempt to resolve Cloudflare D1 binding from OpenNext global context
  try {
    const cfSymbol = Symbol.for("__cloudflare-context__");
    const cfContext = (globalThis as Record<symbol, { env?: { DB?: D1Database } } | undefined>)[cfSymbol];
    if (cfContext?.env?.DB) {
      return getOrCreateD1Client(cfContext.env.DB);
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
