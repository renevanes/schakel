-- De chats van het maatje en de analyses. Geen namen of IP-adressen: alleen een willekeurige code per gesprek.
CREATE TABLE IF NOT EXISTS chats (
  id TEXT PRIMARY KEY,
  tijd INTEGER NOT NULL,
  sessie TEXT NOT NULL,
  taal TEXT NOT NULL,
  pagina TEXT NOT NULL DEFAULT '',
  vraag TEXT NOT NULL,
  antwoord TEXT NOT NULL,
  dekking TEXT NOT NULL,
  onderwerp TEXT NOT NULL DEFAULT '',
  ontbreekt TEXT NOT NULL DEFAULT '',
  model TEXT NOT NULL DEFAULT '',
  invoer INTEGER,
  uitvoer INTEGER,
  oordeel INTEGER
);
CREATE INDEX IF NOT EXISTS chats_tijd ON chats (tijd);
CREATE TABLE IF NOT EXISTS analyses (
  id TEXT PRIMARY KEY,
  tijd INTEGER NOT NULL,
  dagen INTEGER NOT NULL,
  aantal INTEGER NOT NULL,
  rapport TEXT NOT NULL
);
