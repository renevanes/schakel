-- De galerij: projecten die bouwers insturen. Een ouder of begeleider keurt goed, daarna kijkt Claude na.
-- Alleen bijnamen, geen vrije reacties: wel sterren en "ik heb het nagebouwd".
CREATE TABLE IF NOT EXISTS inzendingen (
  id TEXT PRIMARY KEY,
  account TEXT NOT NULL,
  bouwer TEXT,
  bijnaam TEXT NOT NULL,
  soort TEXT NOT NULL,
  wereld TEXT,
  titel TEXT NOT NULL,
  uitleg TEXT NOT NULL DEFAULT '',
  code TEXT NOT NULL,
  -- ouder: wacht op de ouder of begeleider · claude: wacht op het nakijken · gepubliceerd · afgewezen
  status TEXT NOT NULL,
  reden TEXT NOT NULL DEFAULT '',
  gemaakt INTEGER NOT NULL,
  gepubliceerd INTEGER,
  sterren INTEGER NOT NULL DEFAULT 0,
  nagebouwd INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS inzendingen_status ON inzendingen (status, gepubliceerd);
CREATE INDEX IF NOT EXISTS inzendingen_account ON inzendingen (account);
-- Eén ster en één nagebouwd per stemmer per inzending. De stemmer is de hash van bouwer of account.
CREATE TABLE IF NOT EXISTS stemmen (
  inzending TEXT NOT NULL,
  stemmer TEXT NOT NULL,
  soort TEXT NOT NULL,
  PRIMARY KEY (inzending, stemmer, soort)
);
