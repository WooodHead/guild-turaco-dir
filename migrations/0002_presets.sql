CREATE TABLE IF NOT EXISTS gt_presets (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  creators INTEGER NOT NULL,
  channels INTEGER NOT NULL,
  hours_mo INTEGER NOT NULL,
  cycle TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_gt_presets_owner_time ON gt_presets(owner_user_id, created_at DESC);
