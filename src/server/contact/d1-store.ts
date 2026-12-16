/// <reference types="@cloudflare/workers-types" />
import type { ContactMessage, ContactStore } from "./handler";
import { RETENTION } from "./limits";

/** D1 implementation. Table: schema/contact.sql. user_agent is no longer written. */
export function d1Store(db: D1Database): ContactStore {
  return {
    async insert(m: ContactMessage) {
      await db
        .prepare("INSERT INTO contacts (name, email, message, ip_address, created_at) VALUES (?, ?, ?, ?, ?)")
        .bind(m.name, m.email, m.message, m.ip, toSqliteDate(m.receivedAt))
        .run();
    },

    async countRecentByIp(ip: string, windowMinutes: number) {
      const row = await db
        .prepare("SELECT COUNT(*) AS n FROM contacts WHERE ip_address = ? AND created_at > datetime('now', ?)")
        .bind(ip, `-${windowMinutes} minutes`)
        .first<{ n: number }>();
      return row?.n ?? 0;
    },

    async purgeExpired() {
      await db.batch([
        db
          .prepare("DELETE FROM contacts WHERE created_at < datetime('now', ?)")
          .bind(`-${RETENTION.messagesYears} years`),
        db
          .prepare(
            "UPDATE contacts SET ip_address = NULL, user_agent = NULL WHERE created_at < datetime('now', ?) AND (ip_address IS NOT NULL OR user_agent IS NOT NULL)",
          )
          .bind(`-${RETENTION.ipDays} days`),
      ]);
    },
  };
}

/** SQLite's CURRENT_TIMESTAMP format (UTC), so datetime() comparisons stay consistent. */
function toSqliteDate(d: Date): string {
  return d.toISOString().replace("T", " ").slice(0, 19);
}
