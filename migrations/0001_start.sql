CREATE TABLE members (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL DEFAULT ''
);

-- cabinet is the owner; NULL means the shared cabinet
CREATE TABLE items (
  id TEXT PRIMARY KEY,
  cabinet TEXT REFERENCES members(id) ON DELETE SET NULL,
  data TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE photos (
  id TEXT PRIMARY KEY,
  data BLOB NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Goes up by one at every change, so phones can ask cheaply whether anything is new
CREATE TABLE version (n INTEGER NOT NULL);
INSERT INTO version (n) VALUES (1);
