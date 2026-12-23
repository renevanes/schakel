# Het chatmaatje

Het chatmaatje is een knop rechtsonder op de site. Kinderen, ouders en begeleiders stellen er vragen over de lessen,
de onderdelen en de site. Claude antwoordt met de kennis van de gepubliceerde site. Bij elke vraag noteert Claude ook
of de site het antwoord al bevat. In Meer → Beheer zie je zo welke inhoud ontbreekt of onduidelijk is, en kan Claude
verbeteringen voorstellen. Elk voorstel maak je met één tik een taak op GitHub.

## Zo werkt het

- De site blijft statisch op GitHub Pages. Bij elke build komen `kennis-nl.txt` en `kennis-en.txt` naast de site:
  alle lessen, theorie, de cursus, begrippen en onderdelen als platte tekst (`src/buddy-knowledge.ts`).
- De chatserver in deze map haalt die kennis op (hooguit eens per tien minuten) en roept Claude aan. De API-sleutel
  staat alleen op de server, nooit in de site.
- Staat er geen adres in `src/buddy-config.json`, dan is het maatje onzichtbaar. De rest van de site merkt er niets van
  en werkt gewoon zonder internet. Het maatje zelf werkt alleen met internet.

## Eén kern, elk platform

`src/server.ts` is de kern. Hij kent geen platform: hij neemt een gewone Web-`Request` aan, geeft een `Response` terug
en praat met de database via een kleine interface met `run` en `all` (SQLite-taal). Per platform is er een klein
aansluitbestand:

| Platform | Bestand | Database | Starten |
| --- | --- | --- | --- |
| Cloudflare Workers | `src/cloudflare.ts` | D1 | `npm run uitrollen` of de workflow Chatmaatje uitrollen |
| Node (VPS, Docker, Fly.io, Render, Railway…) | `src/node.ts` | SQLite-bestand (`node:sqlite`) | `npm start` |

Een ander platform (Deno Deploy, Bun, Vercel, AWS Lambda) sluit je op dezelfde manier aan: maak de `Db` met de database
van dat platform, geef de instellingen met `configFrom(...)` door en stuur elk verzoek naar `server.fetch(request, afzender)`.
Roep één keer per dag `server.cleanup()` aan. De tabellen staan in `migrations/0001_chats.sql`.

## Instellingen

Alle platforms gebruiken dezelfde namen.

| Naam | Soort | Wat |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | geheim | Sleutel van de Claude API (console.anthropic.com → API keys). |
| `BEHEER_SLEUTEL` | geheim | Zelfgekozen lange sleutel voor de chatanalyse in Beheer. |
| `CF_ANALYSE_SLEUTEL` | geheim | Cloudflare-sleutel die Account Analytics mag lezen, voor de bezoekcijfers (`/bezoek` en `/beheer/bezoek`). Maatje uitrollen zet hier `CLOUDFLARE_API_TOKEN` in. |
| `CF_ACCOUNT_ID` | geheim | Account-id bij Cloudflare. Maatje uitrollen zet hier `CLOUDFLARE_ACCOUNT_ID` in. |
| `SITE_TAG` | instelling | Site-tag van Schakel in Web Analytics. Zonder deze drie geeft de server geen bezoekcijfers. |
| `SITE_URL` | instelling | Adres van de site, standaard `https://renevanes.github.io/schakel/`. |
| `HERKOMSTEN` | instelling | Sites die de chat mogen gebruiken, met komma's. Standaard de site en de Android-app. |
| `MODEL` | instelling | Model voor de chat, standaard `claude-opus-5-5`. Goedkoper: `claude-sonnet-5-5` of `claude-haiku-5-5`. |
| `ANALYSE_MODEL` | instelling | Model voor de analyse, standaard `claude-opus-5-5`. |
| `BEWAARDAGEN` | instelling | Na hoeveel dagen chats verdwijnen, standaard 90. |
| `MAX_PER_DAG` | instelling | Hoeveel vragen per dag hooguit, samen. Standaard 2000. Beschermt je rekening. |
| `PER_MINUUT` | instelling | Hoeveel vragen per minuut per afzender (alleen Node; Cloudflare gebruikt `ratelimits` in `wrangler.jsonc`). |
| `DATABASE`, `PORT`, `VERTROUW_PROXY` | instelling | Alleen Node: het SQLite-bestand, de poort, en `ja` achter een proxy. |

## Cloudflare: eenmalig instellen

1. Maak een gratis account op dash.cloudflare.com.
2. Maak de database aan, op je eigen computer in deze map: `npm ci`, dan `npx wrangler login` en `npx wrangler d1 create maatje`.
   Zet de `database_id` die je terugkrijgt in `wrangler.jsonc` op de plek van `VUL-IN`. Dit id is niet geheim.
3. Maak in Cloudflare een API-token met de sjabloon Edit Cloudflare Workers, plus de rechten D1: Edit.
4. Zet in GitHub bij Settings → Secrets and variables → Actions deze geheimen:
   `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `ANTHROPIC_API_KEY` en `MAATJE_BEHEER_SLEUTEL`.
5. Push naar `main` of start Actions → Chatmaatje uitrollen → Run workflow. De workflow maakt de tabellen,
   zet de Worker live en geeft hem de geheimen.
6. Zet het adres van de Worker (bijvoorbeeld `https://schakel-maatje.<jouw-naam>.workers.dev`) in `src/buddy-config.json`
   als `{"url": "https://…"}` en publiceer de site. Nu staat de knop op de site.
7. Open Meer → Beheer → Chatmaatje en chatanalyse en vul de beheersleutel in.

## Schakel-accounts

Dezelfde server bewaart ook de Schakel-accounts (`src/accounts.ts`, tabellen in `migrations/0002_accounts.sql`).
Zodra er een adres in `src/buddy-config.json` staat, verschijnt in Meer → Mijn bouwprofiel het blok Schakel-account.
Zonder account blijft alles werken zoals eerst.

- Iedereen kan een account maken met een gebruikersnaam en een wachtwoord. Je kiest 16 jaar of ouder, of jonger dan 16
  met een vinkje dat een ouder of verzorger toestemming geeft (kolom `jong`). Er is geen e-mail. Bij het maken krijg je één
  keer een herstelcode: daarmee zet je een nieuw wachtwoord als je het kwijt bent. Je krijgt dan meteen een nieuwe herstelcode.
- Elk nieuw account krijgt een eigen bouwer (kolom `eigen`), zodat de voortgang van de eigenaar meteen meegaat.
  Inloggen geeft die terug. Pagina's in de site: `#inloggen`, `#registreren`, `#wachtwoord-vergeten` en `#inlogcode`.
- Onder een account kunnen hooguit 20 leden staan (gezin of groep), met alleen een naam. Elk lid heeft een inlogcode van
  acht tekens (in de code: kindcode). Daarmee logt het lid op een eigen apparaat in. Een nieuwe code maakt de oude ongeldig.
- De voortgang van een bouwer gaat als overzetcode (`SCHAKEL1.…`) naar de server, na elke wijziging, bij openen en zodra
  er weer internet is. De site voegt samen wat op de server en op het toestel staat: er gaat niets verloren. Een
  versienummer voorkomt dat twee toestellen elkaar overschrijven.
- Wachtwoorden staan er als PBKDF2-hash in (100.000 rondes, het maximum van Workers). Herstelcodes, kindcodes en
  sessies staan er als SHA-256-hash in.
- Inloggen, kindcodes en herstellen tellen mee voor dezelfde teller per afzender als de chat (`LIMIT`).
- Elke nacht gaan sessies weg die 180 dagen niet gebruikt zijn, en accounts die twee jaar niet gebruikt zijn.
- De ouder kan in de site alle gegevens downloaden en het account met alle bouwers verwijderen.

| Route | Wie | Wat |
| --- | --- | --- |
| `POST /account/registreren` | iedereen | `{naam, wachtwoord, leeftijd: '16+' \| 'jonger', toestemming}` → token, herstelcode en eigen bouwer |
| `POST /account/inloggen` | iedereen | `{naam, wachtwoord}` → token |
| `POST /account/kindcode` | iedereen | `{code}` → token voor één bouwer |
| `POST /account/herstellen` | iedereen | `{naam, herstelcode, wachtwoord}` → token en nieuwe herstelcode |
| `GET /account/ik` | ingelogd | rol en bouwers |
| `GET`/`PUT /account/bouwers/<id>/voortgang` | ouder of die bouwer | `{code, versie}`; bij een verouderde versie 409 |
| `POST /account/bouwers`, `DELETE /account/bouwers/<id>`, `POST /account/bouwers/<id>/code` | ouder | bouwers beheren |
| `POST /account/wachtwoord`, `GET /account/gegevens`, `DELETE /account` | ouder | wachtwoord, gegevens, account weg |
| `POST /account/uitloggen` | ingelogd | sessie weg |

### Galerij

Bouwers sturen projecten in vanuit Schakel (`src/gallery.ts`, tabellen in `migrations/0003_galerij.sql`). Een kind stuurt in, de ouder of begeleider van hetzelfde account keurt goed, daarna kijkt Claude de teksten na (bijnaam, titel, uitleg en alle tekst in het programma, de schakeling of het model). Links, e-mailadressen en telefoonnummers worden altijd afgewezen. Lukt het nakijken niet, dan blijft de inzending wachten en probeert de dagelijkse taak het opnieuw. Alleen bijnamen, geen vrije reacties: wel sterren en "nagebouwd".

| Route | Wie | Wat |
| --- | --- | --- |
| `GET /galerij` | iedereen | gepubliceerde projecten, zonder account of bouwer |
| `POST /galerij` | ingelogd | `{soort, titel, uitleg, code, wereld?, bouwer?}`; kind → wacht op ouder, ouder (met `bouwer`) → direct nakijken |
| `GET /galerij/mijn` | ingelogd | eigen inzendingen met status en reden |
| `POST /galerij/<id>/goedkeuren`, `/afwijzen` | ouder | inzending van een kind |
| `POST /galerij/<id>/ster`, `/nagebouwd` | ingelogd | aan of uit, één per bouwer |
| `DELETE /galerij/<id>` | eigenaar | weghalen |
| `GET /beheer/galerij`, `POST /beheer/galerij/<id>/publiceren`, `/verwijderen` | beheersleutel | zelf beslissen |

## Privacy

- Kinderen zien bij het eerste gebruik dat hun vraag naar een AI gaat en dat ze geen persoonlijke dingen moeten typen.
  Het maatje vraagt er nooit om.
- De chats zijn niet gekoppeld aan namen, accounts of IP-adressen. Een gesprek heeft alleen een willekeurige code. E-mailadressen,
  telefoonnummers, postcodes en links worden uit vraag en antwoord gehaald voordat ze bewaard worden.
- Chats verdwijnen na `BEWAARDAGEN` dagen. Alleen wie de beheersleutel heeft kan ze lezen.
- Claude krijgt de vraag, de vorige beurten van het gesprek, de tekst van de pagina en de les waar iemand op zit, het gekozen uitlegniveau
  en een lijstje lessen dat bij de vraag past (`src/sam-lessen.ts`, uitgezocht op het toestel zelf). Voortgang gaat niet mee.

## Kosten

Let op: de bedragen hieronder zijn uitgerekend toen de kennis ongeveer 60.000 tokens was. Op 22 december 2026 is `kennis-nl.txt`
ongeveer 830.000 tekens, dus een paar keer zo groot, en kost een vraag naar verhouding meer. Kijk het echte gebruik na in de tabel `chats`.

Komen er vragen kort na elkaar, dan staat die kennis in de prompt-cache
en betaalt elke vraag er maar een tiende voor: met `claude-opus-5-5` kost een vraag dan ongeveer twee à drie cent.
Is het langer dan vijf minuten stil geweest, dan moet de kennis opnieuw in de cache: die eerste vraag kost met
`claude-opus-5-5` ongeveer dertig cent. Met `claude-haiku-5-5` kost elke vraag, ook de eerste, minder dan een cent.
Een analyse kost een paar tientjes cent. `MAX_PER_DAG` houdt het totaal per dag in de hand. In de tabel `chats`
staan per vraag de tokens (`invoer`, `uitvoer`), zodat je het gebruik kunt nakijken.

## Lessen insturen voor de bibliotheek

Dezelfde server neemt lessen aan die iemand met een Schakel-account vanuit de lesmaker instuurt (`src/lessen.ts`,
tabel in `migrations/0005_lessen.sql`, uitleg in `docs/insturen.md`).

- `POST /lessen` (met account, alleen de eigenaar): `{ map, naam, bestanden, toestemming: true }`. De server kijkt alleen
  de vorm en de grootte na; de volledige controle draait in de lesmaker en in de workflow. Status *nieuw*.
- `GET /lessen/mijn` en `DELETE /lessen/<id>` (terugtrekken zolang hij *nieuw* is).
- Beheer, met de beheersleutel: `GET /beheer/lessen?status=nieuw` (met de bestanden) en `POST /beheer/lessen/<id>/status`
  met `{ status: 'pr' | 'gepubliceerd' | 'afgewezen' | 'nieuw', pr? }`.
- De workflow Ingestuurde lessen (`.github/workflows/inzendingen.yml`) gebruikt het geheim `MAATJE_BEHEER_SLEUTEL`,
  hetzelfde dat Chatmaatje uitrollen als `BEHEER_SLEUTEL` aan de Worker geeft.
