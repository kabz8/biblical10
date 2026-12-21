import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";
import { getPoolConfig } from "./db-config";

const { Pool } = pg;

let poolInstance: pg.Pool | null = null;
let dbInstance: NodePgDatabase<typeof schema> | null = null;

function getPool(): pg.Pool {
  poolInstance ??= new Pool(getPoolConfig("pooled"));
  return poolInstance;
}

function getDb(): NodePgDatabase<typeof schema> {
  dbInstance ??= drizzle(getPool(), { schema });
  return dbInstance;
}

// Resolve the connection on first use so the server can boot (and serve the UI)
// even when no database is configured; DB-backed routes fail with a clear error.
function lazy<T extends object>(resolve: () => T): T {
  return new Proxy({} as T, {
    get(_target, prop) {
      const instance = resolve();
      const value = Reflect.get(instance, prop, instance);
      return typeof value === "function" ? value.bind(instance) : value;
    },
  });
}

export const pool = lazy(getPool);
export const db = lazy(getDb);
