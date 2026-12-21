import { defineConfig } from "drizzle-kit";
import { getPoolConfig } from "./server/db-config";

const { connectionString, ssl } = getPoolConfig("direct");
const url = new URL(connectionString!);

export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    host: url.hostname,
    port: Number(url.port || 5432),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.slice(1) || "postgres",
    ssl: ssl as { rejectUnauthorized: boolean } | undefined,
  },
});
