-- Iedereen kan een eigen account maken. jong = 1: jonger dan 16, met toestemming van een ouder of verzorger.
-- eigen = de bouwer van de eigenaar zelf, zodat zijn voortgang meteen meegaat.
ALTER TABLE accounts ADD COLUMN jong INTEGER NOT NULL DEFAULT 0;
ALTER TABLE accounts ADD COLUMN eigen TEXT;
