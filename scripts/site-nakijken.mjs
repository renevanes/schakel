// Site nakijken: opent de gebouwde site in Chromium en kijkt elke pagina na.
// Start, alle padpagina's, Lessen, Meer, Bestellen en Begrippen op 320, 390, 820 en 1366 breed, in het Nederlands en Engels;
// elke les op 390 en 1366 in het Nederlands. Meldt fouten in de console, tekst die buiten het scherm valt,
// lege pagina's en verbindingen naar andere bedrijven. Meet daarna de laadtijd op een trage telefoonverbinding
// en kijkt of een les ook zonder internet opent.
// Gebruik: npm run build, dan npx vite preview --port 4173 en node scripts/site-nakijken.mjs [--snel].
// Schrijft de uitkomst naar site-nakijken.md en stopt met code 1 bij fouten.
import { createRequire } from 'node:module';
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');

const BASIS = process.env.SITE ?? 'http://localhost:4173/';
const snel = process.argv.includes('--snel');
const toegestaan = [/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//, /^data:/, /^blob:/];
// Afgesproken uitzonderingen (AGENTS.md): de eigen chatserver, Cloudflare Web Analytics, giscus na een tik, en het account (Firebase).
const uitzondering = /(^|\.)(schakel-maatje\.rene-van-es\.workers\.dev|cloudflareinsights\.com|giscus\.app|googleapis\.com|gstatic\.com|firebaseapp\.com)$/;
const uitzonderingInTekst = /schakel-maatje\.rene-van-es\.workers\.dev|cloudflareinsights\.com|giscus\.app|googleapis\.com|gstatic\.com|firebaseapp\.com/;

function hashVan(map) {
  if (!existsSync(map)) return [];
  return readdirSync(map).flatMap((id) => {
    const f = `${map}/${id}/index.html`;
    if (!existsSync(f)) return [];
    const m = readFileSync(f, 'utf8').match(/href="\.\.\/\.\.\/(#[^"]+)"/);
    return m ? [m[1]] : [];
  });
}

const paden = hashVan('dist/pad');
let lessen = hashVan('dist/les');
if (snel) lessen = lessen.filter((_, i) => i % 20 === 0);
const vast = ['#start', '#vragen', '#vraag-robot', '#leren', '#meer', '#bestellen', '#begrippen', '#bronnen', '#over', '#nieuw', ...paden];

const fouten = [];
const buiten = new Set();

async function bekijk(context, hash, breed) {
  const page = await context.newPage();
  await page.setViewportSize({ width: breed, height: 800 });
  const meldingen = [];
  // Meldingen over de afgesproken uitzonderingen tellen niet: de chatserver laat bijvoorbeeld alleen de echte site toe, niet localhost.
  page.on('console', (m) => { if (m.type() === 'error' && !uitzondering.test(m.location().url ? new URL(m.location().url).host : '') && !uitzonderingInTekst.test(m.text())) meldingen.push(m.text()); });
  page.on('requestfailed', (r) => { if (toegestaan.slice(0, 1).some((re) => re.test(r.url()))) meldingen.push('kan ' + r.url() + ' niet laden'); });
  page.on('pageerror', (e) => meldingen.push(String(e)));
  page.on('request', (r) => { const u = r.url(); if (!toegestaan.some((re) => re.test(u)) && !uitzondering.test(new URL(u).host)) buiten.add(new URL(u).host + ' (' + hash + ')'); });
  try {
    await page.goto(BASIS + hash, { waitUntil: 'load', timeout: 30000 });
    await page.waitForTimeout(400);
    const st = await page.evaluate(() => ({
      tekst: (document.querySelector('main') ?? document.body).innerText.trim().length,
      breed: document.documentElement.scrollWidth,
      scherm: window.innerWidth,
    }));
    if (st.tekst < 40) fouten.push(`${hash} op ${breed}: pagina is (bijna) leeg`);
    if (st.breed > st.scherm + 1) fouten.push(`${hash} op ${breed}: valt ${st.breed - st.scherm} px buiten het scherm`);
  } catch (e) {
    fouten.push(`${hash} op ${breed}: laadt niet (${String(e).split('\n')[0]})`);
  }
  for (const m of meldingen) fouten.push(`${hash} op ${breed}: ${m.slice(0, 200)}`);
  await page.close();
}

// Vergelijk Start met en zonder voortgang in een apart, tijdelijk browserprofiel.
// Sinds plan Schakel 1.0 staat persoonlijke voortgang alleen bij Mijn voortgang (#voortgang), niet op Start of Lessen.
async function bekijkVoortgang(browser) {
  const page = await browser.newPage({ locale: 'nl-NL', viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
  const persoonlijk = 'main :is(.ring, .welcome, .review-now, .path-now)';
  try {
    await page.goto(BASIS + '#start');
    await page.waitForSelector('#onderwerpen');
    const kaarten = () => page.locator('#onderwerpen, .ai-start').allTextContents();
    const zonder = await kaarten();
    await page.evaluate(() => {
      const les = 'net-wachtwoorden';
      localStorage.setItem('schakel.v4', JSON.stringify({ done: { [les]: true }, started: { [les]: Date.now() - 3 * 86400000 } }));
    });
    await page.reload();
    await page.waitForSelector('#onderwerpen');
    if (JSON.stringify(zonder) !== JSON.stringify(await kaarten()) || await page.locator(persoonlijk).count()) {
      fouten.push('Start toont persoonlijke voortgang of herhaalvragen.');
    }
    await page.locator('.tabs [data-tab="leren"]').click();
    await page.waitForSelector('#lib-panel');
    if (await page.locator(persoonlijk).count()) fouten.push('Lessen toont persoonlijke voortgang of herhaalvragen.');
    await page.goto(BASIS + '#voortgang');
    await page.waitForSelector('.paths');
    for (const selector of ['.path-now .ring', '.review-now']) {
      if (!await page.locator(selector).count()) fouten.push('Persoonlijke informatie ontbreekt bij Mijn voortgang (' + selector + ').');
    }
    if (!(await page.locator('.paths .path-count').allTextContents()).some((x) => x.startsWith('1 '))) fouten.push('Mijn voortgang telt een gedane les niet mee.');
  } catch (e) {
    fouten.push('Voortgang op Start, Lessen en Mijn voortgang kon niet worden gecontroleerd. ' + String(e).split('\n')[0]);
  } finally { await page.close(); }
}

const browser = await chromium.launch();
await bekijkVoortgang(browser);
for (const locale of ['nl-NL', 'en-US']) {
  const context = await browser.newContext({ locale, serviceWorkers: 'block' });
  for (const breed of [320, 390, 820, 1366]) for (const hash of vast) await bekijk(context, hash, breed);
  if (locale === 'nl-NL') for (const breed of [390, 1366]) for (const hash of lessen) await bekijk(context, hash, breed);
  await context.close();
}

// Laadtijd op een trage telefoonverbinding (ongeveer 4G met slecht bereik), zonder opgeslagen bestanden.
const laadtijd = [];
for (const hash of ['#start', paden[0] ?? '#leren', lessen[0] ?? '#start']) {
  const context = await browser.newContext({ locale: 'nl-NL', serviceWorkers: 'block' });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
  let bytes = 0;
  cdp.on('Network.loadingFinished', (e) => { bytes += e.encodedDataLength; });
  const t0 = Date.now();
  await page.goto(BASIS + hash, { waitUntil: 'commit', timeout: 120000 }).catch(() => {});
  // Klaar = er staat tekst op het scherm en er wordt niets meer opgehaald.
  await page.waitForFunction(() => (document.querySelector('main') ?? document.body).innerText.trim().length > 40, null, { timeout: 120000 }).catch(() => {});
  const zichtbaar = (Date.now() - t0) / 1000;
  await page.waitForLoadState('networkidle', { timeout: 120000 }).catch(() => {});
  laadtijd.push({ hash, zichtbaar, seconden: (Date.now() - t0) / 1000, mb: bytes / 1e6 });
  await context.close();
}

// Zonder internet: na één bezoek moet een les ook offline openen.
let offline = 'niet getest';
{
  const context = await browser.newContext({ locale: 'nl-NL' });
  const page = await context.newPage();
  await page.goto(BASIS + '#start', { waitUntil: 'load' });
  const klaar = await page.evaluate(async () => { const r = await navigator.serviceWorker?.ready; return !!r?.active; }).catch(() => false);
  if (klaar) {
    await page.waitForTimeout(3000);
    await context.setOffline(true);
    await page.goto(BASIS + (lessen[0] ?? '#leren'), { waitUntil: 'load' }).catch(() => {});
    await page.reload({ waitUntil: 'load' }).catch(() => {});
    const lengte = await page.evaluate(() => document.body.innerText.trim().length).catch(() => 0);
    offline = lengte > 40 ? 'werkt' : 'werkt niet';
    if (lengte <= 40) fouten.push('Zonder internet opent een les niet.');
  }
  await context.close();
}
await browser.close();

const regels = [
  `# Site nakijken`,
  ``,
  `${vast.length} vaste pagina's op 4 breedtes in 2 talen, ${lessen.length} lessen op 2 breedtes.`,
  ``,
  `## Laadtijd op een trage telefoonverbinding`,
  ``,
  `| Pagina | Tekst in beeld (s) | Helemaal geladen (s) | Opgehaald (MB) |`,
  `|---|---|---|---|`,
  ...laadtijd.map((l) => `| ${l.hash} | ${l.zichtbaar.toFixed(1)} | ${l.seconden.toFixed(1)} | ${l.mb.toFixed(1)} |`),
  ``,
  `Zonder internet: ${offline}.`,
  ``,
  `## Verbindingen naar buiten`,
  ``,
  ...(buiten.size ? [...buiten].slice(0, 50).map((b) => `- ${b}`) : ['Geen.']),
  ``,
  `## Fouten (${fouten.length})`,
  ``,
  ...(fouten.length ? fouten.slice(0, 200).map((f) => `- ${f}`) : ['Geen.']),
];
writeFileSync('site-nakijken.md', regels.join('\n') + '\n');
console.log(regels.join('\n'));
process.exit(fouten.length || buiten.size ? 1 : 0);
