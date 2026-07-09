import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

const databaseUrl =
  process.env.DATABASE_URL ?? "postgres://postgres:postgres@localhost:5432/toto_bot";

const client = postgres(databaseUrl, {
  prepare: false,
});

export const db = drizzle(client, { schema });
