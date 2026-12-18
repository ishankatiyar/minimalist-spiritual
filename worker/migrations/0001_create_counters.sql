-- Two running totals, updated in the same transaction as the records below.
CREATE TABLE counters (
  name TEXT PRIMARY KEY,
  value INTEGER NOT NULL DEFAULT 0
) WITHOUT ROWID;

INSERT INTO counters (name, value) VALUES ('letters', 0), ('visitors', 0);

-- One row per browser that has offered a letter. Only a keyed hash of the
-- browser's random identifier is kept, with no date or other detail.
CREATE TABLE visitors (
  id_hash TEXT PRIMARY KEY
) WITHOUT ROWID;

-- Recently counted letters, so a retried request is not counted twice.
-- Rows are deleted after seven days.
CREATE TABLE submissions (
  id TEXT PRIMARY KEY,
  created_at INTEGER NOT NULL
) WITHOUT ROWID;

CREATE INDEX submissions_by_age ON submissions (created_at);

-- Requests per network address in ten-minute windows, for abuse prevention.
-- The address is stored only as a keyed hash and deleted within a day.
CREATE TABLE rate_limits (
  key TEXT NOT NULL,
  window INTEGER NOT NULL,
  hits INTEGER NOT NULL,
  PRIMARY KEY (key, window)
) WITHOUT ROWID;
