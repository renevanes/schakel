# Werkafspraken voor Schakel

Schakel is een leerplatform waarmee je zelf een computer leert bouwen, voor iedereen vanaf 8 jaar.
Deze afspraken gelden voor iedereen die aan de code werkt, ook voor agents.

## Taal

- Nederlands is de bron. Alles wat een gebruiker leest staat eerst in het Nederlands, in gewone woorden. Het vakwoord staat erbij tussen haakjes: stroomrem (weerstand).
- Engels is een vertaling eroverheen. Lesinhoud staat in `src/content/en*.ts`, schermteksten in `src/content/en-ui.ts`. Zet schermtekst in de code altijd in `t('…')` en voeg de Engelse tekst toe; de tests keuren een ontbrekende vertaling af.
- In het Engels heten de onderdelen: board (breadboard), light (LED), brake (resistor), button (switch), valve (transistor), block (chip), bucket (capacitor), gatekeeper (logic gate).
- Berichten aan Rene, commitberichten en wijzigingsregels zijn Nederlands.

## Versies en wijzigingen

- Elke wijziging die een gebruiker merkt krijgt een eigen bestand in `wijzigingen/`: één regel per wijziging, eindigend op een punt. Zie `wijzigingen/LEESMIJ.md`.
- Pas `changelog.json` en het versienummer in `package.json` nooit met de hand aan. De workflow Publiceren doet dat bij een push naar `main`: hij verhoogt het versienummer, zet de tag `versie-<nummer>`, maakt een release met de wijzigingen en zet de site live.
- Zolang niet elke les met echte onderdelen is nagebouwd blijft de versie 0.x en heet Schakel bèta. Versie 1.0 komt daarna, via Run workflow met Hoofdversie omhoog.
- Controleer na een push of de run Publiceren geslaagd is en meld het nieuwe versienummer.

## Kwaliteit

- Draai voor elke push `npm test` en `npm run build`. Beide moeten slagen.
- Elke schakeling wordt nagerekend door `checkCircuit` in `src/core.ts`. Een nieuwe les is pas klaar als hij daar zonder fouten doorheen komt en uitleg heeft bij het lesbegin en bij elke stap.
- Gebruik altijd de nieuwste versies van bibliotheken, tools en Actions.
- De site moet volledig werken op een telefoon, ook zonder internet. Haal niets op bij andere bedrijven: geen lettertypes, scripts of statistieken van buiten.

## Android-app

- De Android-app staat in `android/` en wordt door Publiceren gebouwd en uitgebracht in `app/`. Zie `android/LEESMIJ.md`.
- Pas `app/` en `NATIVE_LEVEL` nooit met de hand aan. Zet nooit onversleutelde sleutels in de repository.
- Test een wijziging in de site ook met de gedachte dat hij in een WebView draait: geen nieuwe vensters (`window.open`), geen pop-ups.

## Inhoud

- Een nieuw onderdeel wordt eerst voorgesteld in de les Je spullen, voordat een les het gebruikt.
- Alle winkels, onderdelen en prijzen staan in één catalogus: `src/content/catalogus.json` (uitleg in `src/content/catalogus.ts`). Per onderdeel staan daar de naam, het merk, het typenummer en het aanbod per winkel, met link, bestelnummer, prijs inclusief btw en de datum `nagekeken`. De teksten over wat een onderdeel doet staan in `nl.ts` en `en.ts`.
- Winkellinks en prijzen zijn nagekeken. Zet bij elk aanbod dat je nakijkt de datum in `nagekeken`. De tests in `tests/catalogus.test.ts` bewaken de catalogus.
- De workflow Prijzen bijwerken haalt elke maandag de prijzen van DigiKey en TME op via hun koppeling. De andere winkels kijkt Claude wekelijks na. De Linkcontrole meldt links die niet werken en prijzen ouder dan 60 dagen.
- Schrijf nergens dat een les echt gebouwd is als dat niet zo is.
