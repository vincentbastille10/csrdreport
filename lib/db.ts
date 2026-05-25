import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "@/db/schema";

const dbUrl = process.env.DATABASE_URL || "postgresql://placeholder:placeholder@ep-placeholder.eu-west-1.aws.neon.tech/neondb";
const sql = neon(dbUrl);
export const db = drizzle(sql, { schema });
