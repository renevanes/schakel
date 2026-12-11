// Loopt alle lessen en een paar pagina's langs en meldt chipnamen zonder omschrijving erbij. Gebruik: npm run build && npx vite preview, dan node scripts/chipnamen-check.cjs 1,2,3
const { chromium } = require('playwright');
const fs = require('fs');
const src = fs.readFileSync(require('path').join(__dirname, '../src/content/chips.ts'), 'utf8');
const KID = {}; for (const m of src.matchAll(/nl: \{ t: '([^']+)', kid: '([^']+)'/g)) KID[m[1]] = m[2].replace(/^blokje met /, '');
const base = process.env.BASE || 'http://localhost:4173/';
const lessons = (process.argv[2] || '').split(',').filter(Boolean);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ locale: 'nl-NL', viewport: { width: 1366, height: 900 } });
  const errs = []; p.on('pageerror', (e) => errs.push(p.url() + ' ' + e.message + ' ' + (e.stack||'').split('\n').slice(1,3).join(' ')));
  const fails = new Map();
  const check = async (where) => {
    const r = await p.evaluate((KID) => {
      const out = []; const re = new RegExp('\\b(' + Object.keys(KID).join('|') + ')\\b', 'g');
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) {
        const el = n.parentElement; if (!el || el.closest('svg, title, script, style, .sheet, #sheet, canvas')) continue;
        if (el.offsetParent === null && getComputedStyle(el).position !== 'fixed') continue;
        if (el.closest('details:not([open])') && !el.closest('summary')) continue;
        for (const m of n.textContent.matchAll(re)) {
          const box = el.closest('li, p, summary, td, th, button, .grab-item, figcaption, h1, h2, h3, h4, dd, dt, label, option') || el;
          let txt = box.innerText || box.textContent; if (!txt.includes(KID[m[1]]) && box.closest('[data-term]')) { const up = box.parentElement.closest('section, .card, li, p, .prior'); if (up) txt = up.innerText; }
          if (!txt.includes(KID[m[1]])) out.push(m[1] + ' | ' + box.tagName + '.' + box.className + ' | ' + txt.replace(/\s+/g, ' ').slice(0, 110));
        }
      }
      return out;
    }, KID);
    for (const x of r) { const k = x; if (!fails.has(k)) fails.set(k, where); }
  };
  const go = async (hash) => { await p.goto(base + hash); await p.waitForTimeout(700); };
  for (const h of ['#onderdelen', '#bestellen', '#proefbord', '#leren']) { await go(h); await check(h); }
  for (const id of lessons) {
    await go('#les-' + id); await check('les-' + id + ' voorblad');
    const start = p.locator('button:has-text("Start de les")'); if (!(await start.count())) continue;
    await start.click(); await p.waitForTimeout(300);
    const strips = await p.locator('[data-strip]').evaluateAll((e) => e.map((x) => x.dataset.strip));
    for (const s of strips) {
      try { await p.click(`[data-strip="${s}"]`, { timeout: 2000 }); } catch { continue; }
      await p.waitForTimeout(400);
      for (let i = 0; i < 30; i++) {
        await check('les-' + id + ' fase ' + s + ' scherm ' + i);
        const nb = p.locator('button:has-text("Volgende stap"), button:has-text("Verder"):not([disabled])').last();
        if (!(await nb.count())) break;
        const before = await p.evaluate(() => document.body.innerText.length + ':' + location.hash);
        try { await nb.click({ timeout: 1500 }); } catch { break; }
        await p.waitForTimeout(250);
        const cur = await p.evaluate(() => document.querySelector('.phase[aria-current], .phase.on')?.dataset.strip);
        if (cur && cur !== s) break;
        if ((await p.evaluate(() => document.body.innerText.length + ':' + location.hash)) === before) break;
      }
    }
  }
  for (const [k, v] of fails) console.log(v, '::', k);
  console.log('FAILS', fails.size, 'errors', errs.slice(0, 5));
  await b.close();
})();
