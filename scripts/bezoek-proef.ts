/** Proef voor de workflow Webstatistiek: haalt de bezoekcijfers op zoals de chatserver dat doet. */
import { createStats } from '../buddy/src/bezoek.ts';

const s = createStats({ token: process.env.CLOUDFLARE_API_TOKEN ?? '', accountId: process.env.CLOUDFLARE_ACCOUNT_ID ?? '', siteTag: process.env.SITE_TAG ?? '' });
console.log(`::notice title=week::${JSON.stringify(await s.week())}`);
for (const d of [14, 21, 29, 31]) {
  try {
    const detail = await s.detail(d);
    console.log(`::notice title=detail ${d}::${JSON.stringify({ ...detail, perDag: detail.perDag.filter((x) => x.bezoeken) })}`);
  } catch (e) { console.log(`::notice title=detail ${d}::fout ${String(e)}`); }
}
