// Tijdelijke controle van de proefversie in Chrome op de testmachine.
import { it, expect } from 'vitest';
import { spawn } from 'node:child_process';
import { createServer } from 'vite';
import { once } from 'node:events';
import { mkdtempSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';

it.skipIf(!existsSync('/usr/bin/google-chrome'))('opent de vragen en volgt de lessen in Chrome', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'schakel-vragen-'));
  const server = await createServer({ server: { host: '127.0.0.1', port: 4321 }, logLevel: 'error' });
  await server.listen();
  const url = server.resolvedUrls.local[0];
  const browser = spawn('/usr/bin/google-chrome', ['--headless', '--disable-gpu', '--disable-dev-shm-usage', '--no-first-run', '--disable-background-networking', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank']);
  let ws, serial = 0, error = '';
  browser.stderr.on('data', data => { if (error.length < 2400) error += data; });
  try {
    const file = join(dir, 'DevToolsActivePort');
    for (let n = 0; n < 450 && !existsSync(file); n++) await wait(100);
    if (!existsSync(file)) throw Error('Chrome niet gestart ' + error);
    const port = (await import('node:fs')).readFileSync(file, 'utf8').split('\n')[0];
    const targets = await fetch('http://127.0.0.1:' + port + '/json/list').then(r => r.json());
    const page = targets.find(t => t.type === 'page');
    ws = new WebSocket(page.webSocketDebuggerUrl);
    await once(ws, 'open');
    const pending = new Map(), exceptions = [];
    ws.onmessage = ({ data }) => {
      const m = JSON.parse(data);
      if (m.method === 'Runtime.exceptionThrown') exceptions.push(m.params.exceptionDetails.exception?.description);
      if (pending.has(m.id)) { pending.get(m.id)(m.result ?? m.error); pending.delete(m.id); }
    };
    const call = (method, params = {}) => new Promise(resolve => {
      const id = ++serial; pending.set(id, resolve); ws.send(JSON.stringify({ id, method, params }));
    });
    const run = async expression => {
      const result = await call('Runtime.evaluate', { expression, returnByValue: true });
      if (result.exceptionDetails) throw Error(expression + ' ' + result.exceptionDetails.exception?.description);
      return result.result?.value;
    };
    await call('Page.enable');
    await call('Runtime.enable');
    await call('Emulation.setLocaleOverride', { locale: 'nl-NL' });
    await call('Page.addScriptToEvaluateOnNewDocument', { source: "Object.defineProperty(navigator,'languages',{ value:['nl-NL','nl'] });if(location.protocol==='http:')localStorage.setItem('schakel.lang','nl')" });
    async function check(selector) {
      for (let n = 0; n < 200; n++) {
        if (await run('!!document.querySelector(' + JSON.stringify(selector) + ')')) break;
        await wait(80);
      }
      await wait(100);
      const state = await run(`[location.hash, document.documentElement.scrollWidth, innerWidth, document.querySelector('main')?.innerText.slice(0,120),!!document.querySelector(${JSON.stringify(selector)})]`);
      expect(exceptions, selector).toEqual([]);
      expect(state[4], selector + ' ' + state).toBe(true);
      expect(state[1], selector + ' ' + state).toBeLessThanOrEqual(state[2] + 1);
    }
    const click = selector => run('document.querySelector(' + JSON.stringify(selector) + ').click()');
    for (const width of [320,390,820,1366]) {
      await call('Emulation.setDeviceMetricsOverride', { width, height: 840, deviceScaleFactor: 1, mobile: width < 500 });
      await call('Page.navigate', { url: url + '#start' });
      await check('.hero2 .start-q');
      const count = await run('document.querySelectorAll(".start-q").length');
      expect(count).toBe(12);
      let label = await run('document.querySelector("#sq-count").textContent');
      expect(label).toContain(' van ');
      console.log('Start', width, await run('[document.querySelector(".start-q").getBoundingClientRect().y,document.querySelector(".start-q").getBoundingClientRect().bottom,document.querySelector("#sq-next").getBoundingClientRect().bottom].map(Math.round)'));
      if (width === 320) {
        await wait(9200);
        const auto = await run('document.querySelector("#sq-count").textContent');
        expect(auto).not.toBe(label);
        label = auto;
        await click('#sq-toggle');
        expect(await run('document.querySelector("#sq-toggle").textContent')).toContain('Speel af');
        await click('#sq-toggle');
      }
      await click('#sq-next');
      await wait(750);
      expect(await run('document.querySelector("#sq-count").textContent')).not.toBe(label);
      expect(await run('document.querySelector("#sq-toggle").textContent')).toContain('Speel af');
      await click('.hero2-cta a');
      await check('.sq-grid .start-q');
      if (width === 390) {
        const questions = await run('[...document.querySelectorAll(".sq-grid a")].map(el => el.hash)');
        for (const hash of questions) {
          await run('location.hash = ' + JSON.stringify(hash));
          await check('.series-list .lesson-row');
          const links = await run('[...document.querySelectorAll(".series-list .lesson-row")].map(el => el.hash)');
          expect(links.length).toBeGreaterThanOrEqual(3);
          expect(links.every(link => link.endsWith('?vraag=' + hash.slice(7)))).toBe(true);
          await click('.series-page .back');
          await check('.sq-grid .start-q');
        }
        console.log('Alle twaalf reeksen op de telefoon gecontroleerd');
      }
      await click('.sq-grid a[href="#vraag-robot"]');
      await check('.series-list .lesson-row');
      expect(await run('document.querySelectorAll(".lesson-row").length')).toBe(3);
      await click('.lesson-rows li:nth-child(2) a');
      await check('.les-cover .series-link');
      expect(await run('document.querySelector(".series-link").hash')).toBe('#vraag-robot');
      await click('[data-go="1"]');
      await check('#phase-slot a');
      expect(await run('location.hash')).toContain('vraag=robot');
      await run('location.hash = "#verhaal-robots-twee-wielen?stap=klaar&vraag=robot"');
      await check('[data-go="next"]');
      await click('[data-go="next"]');
      await check('.les-cover .series-link');
      expect(await run('location.hash')).toBe('#verhaal-robots-waar-ben-ik?vraag=robot');
      await run('location.hash = "#verhaal-robots-waar-ben-ik?stap=klaar&vraag=robot"');
      await check('.series-end');
      await click('[data-go="next"]');
      await check('.series-list .lesson-row');
      expect(await run('location.hash')).toBe('#vraag-robot');
      console.log('Vragen en lesoverzicht gecontroleerd op', width, label);
      await run('location.hash = "#start"');
      await check('.hero2 .start-q');
      expect(await run('document.querySelector(".hero2-cta a:last-child").hash')).toBe('#vraag-robot');
      await call('Emulation.setEmulatedMedia', { features: [{name:'prefers-reduced-motion',value:'reduce'}] });
      await wait(200);
      expect(await run('document.querySelector("#sq-toggle").hidden')).toBe(true);
      await call('Emulation.setEmulatedMedia', { features: [] });
      await wait(150);
      if (width !== 1366) { await call('Page.navigate', {url:'about:blank'}); await wait(200); }

    }
  } finally {
    ws?.close();
    browser.kill();
    await server.close();
    rmSync(dir, {recursive:true,force:true,maxRetries:3});
  }
}, 170000);
