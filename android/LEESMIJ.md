# De Android-app

Schakel bestaat ook als Android-app. De app is een klein Java-programma met een WebView, met de hele site erin.
Hij werkt dus meteen zonder internet, en hij werkt zichzelf bij vanaf deze repository, net als Rene's spelletjes.

## Hoe het werkt

- De site zit in de app (`assets/web`, een kopie van `dist/`). De WebView laadt hem vanaf het nep-adres
  `https://app.schakel.invalid/`. Zo werken localStorage, de 3D-weergave en alle routes precies als op het web.
- Links naar andere adressen (winkels) openen in de browser. De site kan niet weg-navigeren.
- Bij het openen, en daarna hooguit eens per half uur, leest de app `app/update.json` op `main`
  (via raw.githubusercontent.com).
  - Is alleen de site nieuwer: de app haalt `app/web.zip`, controleert de SHA-256 en de handtekening
    (ECDSA P-256, de publieke sleutel staat in `Updater.java`), pakt hem uit en vraagt of je wilt verversen.
  - Is `nativeLevel` hoger dan in de app: de app vraagt of hij de nieuwe `app/Schakel.apk` mag installeren.
    Die moet met dezelfde sleutel ondertekend zijn als de geïnstalleerde app.
- Loopt een gedownloade versie twee keer kort na elkaar vast, dan valt de app terug op de ingebouwde versie.
- In de app registreert de site geen service worker (niet nodig). Onder Meer staan de versie en de knop
  Zoek naar updates. Op het web staat daar de downloadknop.

## Uitbrengen

Dat doet de workflow Publiceren vanzelf, na een nieuwe versie van Schakel:

1. `scripts/app-uitbrengen.mjs` maakt `web.zip` van `dist/` en ondertekent hem.
2. Is er iets veranderd in `android/` (of is er nog geen APK), dan bouwt `scripts/app-bouwen.sh` een nieuwe
   APK en gaat `nativeLevel` omhoog. Anders blijft de oude APK staan en krijgen telefoons alleen de nieuwe site.
3. `app/update.json`, `app/web.zip` en zo nodig `app/Schakel.apk` gaan mee in de commit Versie x.y.
   De APK komt ook bij de release op GitHub.

Versiecode: 0.22 wordt 22, 1.3 wordt 10003.

## Sleutels

De sleutels staan versleuteld in `android/sleutels.tar.gz.enc`: de sleutel voor de APK (`release.p12`), zijn
wachtwoord (`env`) en de sleutel voor web-updates (`update-ec.pem`). Het wachtwoord om ze te ontsleutelen staat
alleen als geheim `SIGNING_PASSPHRASE` bij de repository. Zonder dat geheim bouwt Publiceren de app alleen als
proef, met een tijdelijke sleutel, en brengt hij niets uit.

Raak je het wachtwoord kwijt, dan kunnen bestaande apps niet meer bijgewerkt worden en moet iedereen de app
opnieuw installeren. Bewaar het dus goed.

## Regels

- Pas `app/` nooit met de hand aan: dat doet alleen de workflow.
- Verhoog `NATIVE_LEVEL` niet zelf; het script doet dat als `android/` verandert.
- Zet nooit onversleutelde sleutels in de repository (`keys/` staat in .gitignore).
