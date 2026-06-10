import { createClient } from "@libsql/client/web";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

// Development defaults to a local, file-backed libSQL server started via
// `turso dev --db-file local.db` (see `pnpm db:dev`). Staging/production must
// provide the cloud Turso URL + auth token via secrets/env.
const url = process.env.TURSO_DATABASE_URL ?? "http://127.0.0.1:8080";

const client = createClient({
  url,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

export const db = drizzle(client, { schema });

export type DB = typeof db;
