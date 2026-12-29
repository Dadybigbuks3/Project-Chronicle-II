CREATE TABLE IF NOT EXISTS probe (
  id TEXT PRIMARY KEY CHECK(id='qa-cup-v1'),
  payload TEXT NOT NULL,
  archived TEXT,
  archive_revision INTEGER DEFAULT NULL CHECK(archive_revision=1)
);