# Wijzigingen

Elke wijziging schrijft hier een eigen `.txt`-bestand: één regel per wijziging, in het Nederlands,
zoals een gebruiker hem leest onder Wat is er nieuw. Geef het bestand de naam van het onderwerp,
bijvoorbeeld `bestellen.txt`.

Bij een push naar `main` zet de workflow Publiceren de regels in `changelog.json`, verhoogt het
versienummer, zet de tag `versie-<nummer>` en haalt de bestanden hier weg. Pas `changelog.json`
en het versienummer in `package.json` daarom nooit met de hand aan.

De regels komen in de volgorde van de bestandsnamen in de lijst. Zet er een cijfer voor als de volgorde ertoe doet.
