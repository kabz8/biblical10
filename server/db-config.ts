import type { PoolConfig } from "pg";

type ConnectionKind = "pooled" | "direct";

const CANDIDATES: Record<ConnectionKind, string[]> = {
  pooled: ["DATABASE_URL", "POSTGRES_URL", "POSTGRES_URL_NON_POOLING"],
  direct: ["DATABASE_URL", "POSTGRES_URL_NON_POOLING", "POSTGRES_URL"],
};

export function resolveDatabaseUrl(kind: ConnectionKind = "pooled"): string {
  for (const name of CANDIDATES[kind]) {
    const value = process.env[name];
    if (value) return value;
  }
  throw new Error(
    "No database connection string found. Set DATABASE_URL or connect the Supabase integration (POSTGRES_URL).",
  );
}

// node-postgres treats `sslmode=require` as full certificate verification, which
// fails against Supabase's pooler certificate chain. Strip it and keep TLS on.
export function getPoolConfig(kind: ConnectionKind = "pooled"): PoolConfig {
  const url = new URL(resolveDatabaseUrl(kind));
  const isLocal = ["localhost", "127.0.0.1"].includes(url.hostname);
  url.searchParams.delete("sslmode");
  url.searchParams.delete("supa");

  return {
    connectionString: url.toString(),
    ssl: isLocal ? undefined : { rejectUnauthorized: false },
    max: process.env.VERCEL ? 1 : 10,
  };
}
