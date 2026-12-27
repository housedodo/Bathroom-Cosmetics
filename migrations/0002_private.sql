-- Every product and photo belongs to exactly one person, and each person has their own change counter
ALTER TABLE members ADD COLUMN version INTEGER NOT NULL DEFAULT 1;

CREATE TABLE items2 (
  id TEXT PRIMARY KEY,
  owner TEXT NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  data TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO items2 SELECT id, coalesce(cabinet, (SELECT id FROM members ORDER BY rowid LIMIT 1)), data, created_at FROM items;

CREATE TABLE photos2 (
  id TEXT PRIMARY KEY,
  owner TEXT NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  data BLOB NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO photos2 SELECT p.id, i.owner, p.data, p.created_at FROM photos p JOIN items2 i ON json_extract(i.data, '$.photo') = p.id GROUP BY p.id;

DROP TABLE items;
DROP TABLE photos;
DROP TABLE version;
ALTER TABLE items2 RENAME TO items;
ALTER TABLE photos2 RENAME TO photos;
CREATE INDEX items_owner ON items (owner);
CREATE INDEX photos_owner ON photos (owner);
