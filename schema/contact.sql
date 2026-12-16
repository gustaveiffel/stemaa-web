-- Contacts table — idempotent, safe to re-run (never drops data).


CREATE TABLE IF NOT EXISTS contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  ip_address TEXT,
  user_agent TEXT
);

-- Create index on created_at for faster queries
CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts(created_at DESC);

-- Rate limiting by IP (functions/api/contact.ts).
CREATE INDEX IF NOT EXISTS idx_contacts_ip_created ON contacts(ip_address, created_at);

-- user_agent is no longer written (kept nullable for existing rows; cleared after 30 days by the retention purge).
