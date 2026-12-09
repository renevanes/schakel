-- Accounts voor ouders en begeleiders. Geen e-mail, geen echte namen: een zelfgekozen gebruikersnaam en bijnamen.
-- Wachtwoorden en codes staan er alleen als hash in.
CREATE TABLE IF NOT EXISTS accounts (
  id TEXT PRIMARY KEY,
  naam TEXT NOT NULL UNIQUE,
  wachtwoord TEXT NOT NULL,
  herstel TEXT NOT NULL,
  gemaakt INTEGER NOT NULL,
  gezien INTEGER NOT NULL
);
-- Een bouwer is een kind (of de ouder zelf) onder een account. De kindcode laat een bouwer op een ander toestel inloggen.
CREATE TABLE IF NOT EXISTS bouwers (
  id TEXT PRIMARY KEY,
  account TEXT NOT NULL,
  bijnaam TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  voortgang TEXT NOT NULL DEFAULT '',
  versie INTEGER NOT NULL DEFAULT 0,
  bijgewerkt INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS bouwers_account ON bouwers (account);
-- Een sessie hoort bij een account (ouder) of bij één bouwer (kind). Alleen de hash van het token wordt bewaard.
CREATE TABLE IF NOT EXISTS sessies (
  token TEXT PRIMARY KEY,
  account TEXT NOT NULL,
  bouwer TEXT,
  gemaakt INTEGER NOT NULL,
  gezien INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessies_account ON sessies (account);
