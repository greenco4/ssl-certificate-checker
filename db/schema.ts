import { pgTable, uuid, text, smallint, jsonb, timestamp, index } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const checks = pgTable(
  "ssl_checks",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    domain: text("domain").notNull(),
    score: smallint("score").notNull(),
    grade: text("grade").notNull(),
    certificate: jsonb("certificate").notNull(),
    issues: jsonb("issues").notNull(),
    ipHash: text("ip_hash").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (table) => [
    index("idx_ssl_checks_ip_hash").on(table.ipHash),
    index("idx_ssl_checks_domain").on(table.domain),
  ]
);
