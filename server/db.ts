import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";
import { getPoolConfig } from "./db-config";

const { Pool } = pg;

export const pool = new Pool(getPoolConfig("pooled"));
export const db = drizzle(pool, { schema });
