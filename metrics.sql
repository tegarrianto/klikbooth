CREATE TABLE metrics (
 id TEXT PRIMARY KEY,
 day TEXT NOT NULL,
 kind TEXT NOT NULL,
 detail TEXT NOT NULL DEFAULT '',
 browser TEXT NOT NULL DEFAULT '',
 country TEXT NOT NULL DEFAULT '',
 device TEXT NOT NULL DEFAULT '',
 source TEXT NOT NULL DEFAULT ''
);
--> statement-breakpoint
CREATE INDEX metrics_day ON metrics(day, kind);
--> statement-breakpoint
CREATE TABLE presence (browser TEXT PRIMARY KEY, seen INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX presence_seen ON presence(seen);
