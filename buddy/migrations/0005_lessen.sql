-- Lessen die iemand met een account vanuit de lesmaker instuurt voor de bibliotheek (src/lessen.ts, docs/insturen.md).
-- bestanden: JSON met { pad: tekst } voor de map bibliotheek/<map>/. Geen e-mail of andere contactgegevens.
-- status: nieuw (wacht op de workflow) · pr (staat in een pull request) · afgewezen · gepubliceerd
CREATE TABLE IF NOT EXISTS lessen_inzendingen (
  id TEXT PRIMARY KEY,
  account TEXT NOT NULL,
  map TEXT NOT NULL,
  naam TEXT NOT NULL,
  bestanden TEXT NOT NULL,
  lessen INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL,
  pr TEXT NOT NULL DEFAULT '',
  reden TEXT NOT NULL DEFAULT '',
  gemaakt INTEGER NOT NULL,
  bijgewerkt INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS lessen_inzendingen_status ON lessen_inzendingen (status, gemaakt);
CREATE INDEX IF NOT EXISTS lessen_inzendingen_account ON lessen_inzendingen (account, gemaakt);
