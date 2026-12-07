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

## Privacy

- Kinderen zien bij het eerste gebruik dat hun vraag naar een AI gaat en dat ze geen persoonlijke dingen moeten typen.
  Het maatje vraagt er nooit om.
- De server bewaart geen namen, accounts of IP-adressen. Een gesprek heeft alleen een willekeurige code. E-mailadressen,
  telefoonnummers, postcodes en links worden uit vraag en antwoord gehaald voordat ze bewaard worden.
- Chats verdwijnen na `BEWAARDAGEN` dagen. Alleen wie de beheersleutel heeft kan ze lezen.
- Claude krijgt de vraag, de vorige beurten van het gesprek en de tekst van de pagina waar het kind op zit.

## Kosten

De kennis van de site is ongeveer 60.000 tokens. Komen er vragen kort na elkaar, dan staat die kennis in de prompt-cache
en betaalt elke vraag er maar een tiende voor: met `claude-opus-5-5` kost een vraag dan ongeveer twee à drie cent.
Is het langer dan vijf minuten stil geweest, dan moet de kennis opnieuw in de cache: die eerste vraag kost met
`claude-opus-5-5` ongeveer dertig cent. Met `claude-haiku-5-5` kost elke vraag, ook de eerste, minder dan een cent.
Een analyse kost een paar tientjes cent. `MAX_PER_DAG` houdt het totaal per dag in de hand. In de tabel `chats`
staan per vraag de tokens (`invoer`, `uitvoer`), zodat je het gebruik kunt nakijken.
