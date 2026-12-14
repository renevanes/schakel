/** Proef voor de workflow Webstatistiek: haalt de bezoekcijfers op zoals de chatserver dat doet. */
import { createStats } from '../buddy/src/bezoek.ts';

const s = createStats({ token: process.env.CLOUDFLARE_API_TOKEN ?? '', accountId: process.env.CLOUDFLARE_ACCOUNT_ID ?? '', siteTag: process.env.SITE_TAG ?? '' });
const week = await s.week();
const detail = await s.detail(30);
console.log(`::notice title=bezoek::${JSON.stringify({ week, detail: { ...detail, perDag: detail.perDag.filter((d) => d.bezoeken) } })}`);
