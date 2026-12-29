CREATE TABLE IF NOT EXISTS archive_probe (id TEXT PRIMARY KEY, payload TEXT NOT NULL, commit_id TEXT, source_blob TEXT, verified INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS archive_recovery (slot TEXT PRIMARY KEY, payload TEXT NOT NULL, commit_id TEXT NOT NULL, source_blob TEXT NOT NULL);

