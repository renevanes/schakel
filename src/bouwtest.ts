/** Bouwtest: testers bouwen een les echt na en noteren wat er gebeurt. */
import { allParts, type Led, type Leds, type State } from './core';
import type { Lesson } from './content/types';
import { $, C, rich, save, store, view, type TestLog } from './shared';

const lampText = (L: Lesson, out: Leds): string => {
  const all = allParts(L).filter((p): p is Led => p.t === 'led'), on = all.filter((p) => out[p.id]);
  return all.length === 1 ? (on.length ? 'lampje aan' : 'lampje uit') : on.length ? 'lampje ' + on.map((p) => p.label).join(', ') + ' aan' : 'alle lampjes uit';
};

/** Wat er hoort te gebeuren, afgeleid uit dezelfde logica als de les zelf. */
function expected(L: Lesson): string[] {
  if (L.expect) return [L.expect];
  const real = L.inputs.filter((i) => i.kind !== 'clock'), set = L.predict.set;
  let runs: State[];
  if (L.sequence) runs = L.sequence;
  else if (real.length <= 2) runs = Array.from({ length: 1 << real.length }, (_, m) => Object.fromEntries(real.map((i, k) => [i.id, !!(m & (1 << k))])));
  else runs = [{}, ...(set ? (Array.isArray(set) ? set.slice(-1) : [set]) : [])];
  let prev: Leds = {}, was: State = {};
  return runs.map((st) => {
    const out = L.logic(st, prev, was);
    prev = out; was = st;
    const ins = real.length > 2 ? L.say(st) : real.map((i) => i.label + ' ' + (st[i.id] ? i.on ?? (i.kind === 'bit' ? '1' : 'ingedrukt') : i.off ?? (i.kind === 'bit' ? '0' : 'los'))).join(', ');
    return (ins ? ins + ': ' : '') + lampText(L, out);
  });
}

export function renderBuildTest(): void {
  const lessons = C.lessons.filter((l) => l.steps.length && !l.tour);
  const log = (slug: string): TestLog => (store.test[slug] ??= { steps: [] });
  const status = (slug: string) => { const r = store.test[slug]?.result; return r === 'ok' ? '<span class="pill ok">Werkt</span>' : r === 'nok' ? '<span class="pill bad">Werkt niet</span>' : '<span class="pill">Nog niet getest</span>'; };
  view.innerHTML = '<section class="stack"><h1>Bouwtest</h1><p class="lead">Voor testers: bouw elke les echt na en noteer wat er gebeurt. Wat je invult blijft op dit toestel bewaard.</p><p class="total"><span>Getest</span><span id="tcount"></span></p></section>' +
    lessons.map((L) => {
      const t = log(L.slug);
      return '<details class="card test" id="t-' + L.slug + '"><summary>Les ' + L.id + ' · ' + L.title + ' <span data-status="' + L.slug + '">' + status(L.slug) + '</span></summary>' +
        '<h3>Leg klaar</h3><ul class="plain">' + L.parts.map(([p, n]) => '<li>' + (n > 1 ? n + ' × ' : '') + C.parts[p].name + '</li>').join('') + '</ul>' +
        '<h3>Bouwstappen</h3><ol class="checks">' + L.steps.map((s, i) => '<li><label><input type="checkbox" id="ts-' + L.slug + '-' + i + '" data-ts="' + L.slug + ':' + i + '"' + (t.steps[i] ? ' checked' : '') + '><span class="tstep">' + rich(s.text) + '</span></label></li>').join('') + '</ol>' +
        '<h3>Dit hoort er te gebeuren</h3><ol class="plain">' + expected(L).map((x) => '<li>' + x + '</li>').join('') + '</ol>' +
        '<h3>Uitslag</h3><div class="row"><button class="tog press" type="button" data-res="' + L.slug + ':ok" aria-pressed="' + (t.result === 'ok') + '">Werkt</button><button class="tog press" type="button" data-res="' + L.slug + ':nok" aria-pressed="' + (t.result === 'nok') + '">Werkt niet</button></div>' +
        '<label class="note" for="tn-' + L.slug + '">Wat viel op, of wat ging mis?</label><textarea class="search" id="tn-' + L.slug + '" data-note="' + L.slug + '" rows="3">' + (t.note ?? '').replace(/</g, '&lt;') + '</textarea></details>';
    }).join('') +
    '<section class="card stack"><h3>Verslag</h3><p class="note">Kopieer het verslag en stuur het naar de maker.</p><div class="row"><button class="btn primary" type="button" id="tcopy">Kopieer verslag</button></div><p class="say" id="tmsg" aria-live="polite"></p><textarea class="search" id="treport" rows="8" readonly hidden></textarea></section>';
  const count = () => { $('#tcount').textContent = lessons.filter((l) => store.test[l.slug]?.result).length + ' van ' + lessons.length + ' lessen'; };
  const report = () => 'Bouwtest Schakel\n' + lessons.map((L) => { const t = log(L.slug); return 'Les ' + L.id + ' ' + L.title + ': ' + (t.result === 'ok' ? 'werkt' : t.result === 'nok' ? 'werkt niet' : 'niet getest') + ', stappen ' + L.steps.filter((_, i) => t.steps[i]).length + '/' + L.steps.length + (t.note ? '. Notitie: ' + t.note : ''); }).join('\n');
  view.onchange = (e) => {
    const el = e.target as HTMLInputElement;
    if (el.dataset.ts) { const [slug, i] = el.dataset.ts.split(':'); log(slug).steps[+i] = el.checked; save(); }
    if (el.dataset.note) { log(el.dataset.note).note = el.value; save(); }
  };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.res) {
      const [slug, r] = b.dataset.res.split(':'), t = log(slug);
      t.result = t.result === r ? undefined : (r as 'ok' | 'nok');
      save(); count();
      view.querySelectorAll<HTMLElement>('[data-res^="' + slug + ':"]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.res === slug + ':' + t.result)));
      $('[data-status="' + slug + '"]').innerHTML = status(slug);
    } else if (b.id === 'tcopy') {
      const text = report(), fallback = () => { const ta = $<HTMLTextAreaElement>('#treport'); ta.hidden = false; ta.value = text; ta.select(); $('#tmsg').textContent = 'Kopiëren lukte niet. Selecteer de tekst hieronder en kopieer hem zelf.'; };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => { $('#tmsg').textContent = 'Het verslag staat op je klembord.'; }).catch(fallback); else fallback();
    }
  };
  count();
}
