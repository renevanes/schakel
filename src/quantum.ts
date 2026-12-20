/** Proefjes bij Computer bouwen, deel Quantumcomputers van binnen (18-6). De lessen staan in src/lessen/computer/quantum/. */
import { FOUT_RONDES, KANS_KEUZES, KANS_RONDES, RITME_KEUZES, RITME_RONDES, SOORTEN, SOORT_RIJEN } from './content/quantum-lessen';
import { CNOT, DOELEN, HA, XA, POORT, begin, gelijk, groverRondes, kansen, machten, markeer, meet, periode, spiegel, verstrengeld, welkeOm, type Toestand } from './quantum-core';
import { keuzeRondes, matchWidget } from './kijk-widgets';
import { icon } from './icons';
import { lang, t } from './i18n';
import type { Widget } from './pc';
import './quantum.css';

const num = (n: number, d = 2): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { minimumFractionDigits: 0, maximumFractionDigits: d });
const pct = (x: number): string => Math.round(x * 100) + '%';
const w = (x: [string, string]): string => x[lang === 'en' ? 1 : 0];
const btn = (op: string, ic: string, tekst: string, cls = 'btn'): string => '<button type="button" class="' + cls + '" data-op="' + op + '">' + icon(ic) + tekst + '</button>';

/** Balkjes voor de hoeveelheden: naar rechts is plus, naar links is min. */
function balkjes(s: Toestand, namen: string[], fel = -1): string {
  const k = kansen(s);
  return namen.map((n, i) => '<div class="qn-rij' + (i === fel ? ' fel' : '') + '"><b>' + n + '</b><span class="qn-balk"><i class="' + (s[i] < 0 ? 'neg' : 'pos') + '" style="width:' + (Math.abs(s[i]) * 50).toFixed(1) + '%"></i></span><small>' +
    (Math.abs(s[i]) < 1e-9 ? '0' : (s[i] < 0 ? '−' : '') + num(Math.abs(s[i]))) + ' · ' + t('kans ') + pct(k[i]) + '</small></div>').join('');
}

/** Les 2: maak met X, Z en H de doelstand vanaf zekere 0. */
const poortPuzzelW: Widget = {
  html: () => '<p class="vh-kicker" data-doel></p><div class="qn-twee"><div><p class="qn-kop">' + t('Nu') + '</p><div class="qn-staaf" data-nu></div></div><div><p class="qn-kop">' + t('Doel') + '</p><div class="qn-staaf" data-wil></div></div></div>' +
    '<p class="qn-rij-poorten" data-rij></p><div class="row">' + btn('X', 'flip', 'X') + btn('Z', 'swap', 'Z') + btn('H', 'rotate', 'H') + btn('r', 'again', t('Opnieuw'), 'btn ghost') + '</div><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    let at = 0, s: Toestand = [1, 0], rij = '';
    const draw = (msg: string) => {
      const d = DOELEN[Math.min(at, DOELEN.length - 1)];
      root.querySelector('[data-doel]')!.textContent = at >= DOELEN.length ? t('Alle doelen gehaald.') : t('Doel ') + (at + 1) + t(' van ') + DOELEN.length;
      root.querySelector('[data-nu]')!.innerHTML = balkjes(s, ['0', '1']);
      root.querySelector('[data-wil]')!.innerHTML = balkjes(d.s, ['0', '1']);
      root.querySelector('[data-rij]')!.textContent = t('Poorten: ') + (rij ? [...rij].join(' → ') : t('nog geen'));
      root.querySelector('[data-out]')!.textContent = msg;
    };
    root.querySelectorAll<HTMLElement>('[data-op]').forEach((b) => b.onclick = () => {
      if (at >= DOELEN.length) return;
      const op = b.dataset.op!;
      if (op === 'r') { s = [1, 0]; rij = ''; draw(t('Weer zeker 0.')); return; }
      s = POORT[op](s); rij += op;
      if (gelijk(s, DOELEN[at].s)) {
        const kort = DOELEN[at].kort;
        const msg = t('Goed: ') + [...rij].join(' → ') + '.' + (rij.length > kort.length ? ' ' + t('Het kan ook korter: ') + [...kort].join(' → ') + '.' : '');
        at++; s = [1, 0]; rij = '';
        if (at >= DOELEN.length) { draw(msg + ' ' + t('Je maakte alle drie de standen met alleen X, Z en H.')); done(); } else draw(msg + ' ' + t('De qubit is weer zeker 0 voor het volgende doel.'));
        return;
      }
      draw(rij.length > 6 ? t('Dat zijn veel poorten. Begin opnieuw en denk na over het teken.') : '');
    });
    draw(t('Kies een poort.'));
  },
};

/** Les 3: verstrengel A en B met H op A en A stuurt B, en meet het paar. */
const verstrengelW: Widget = {
  html: () => '<div class="qn-staaf" data-q></div><div class="row">' + btn('h', 'rotate', t('H op A')) + btn('x', 'flip', t('X op A')) + btn('c', 'share', t('A stuurt B')) + '</div><div class="row">' + btn('m', 'eye', t('Meet beide')) + btn('r', 'again', t('Opnieuw'), 'btn ghost') + '</div><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    let s: Toestand = [1, 0, 0, 0], gemeten = 0;
    const NAMEN = ['00', '01', '10', '11'];
    const draw = (msg: string, fel = -1) => { root.querySelector('[data-q]')!.innerHTML = balkjes(s, NAMEN, fel); root.querySelector('[data-out]')!.textContent = msg; };
    root.querySelectorAll<HTMLElement>('[data-op]').forEach((b) => b.onclick = () => {
      const op = b.dataset.op!;
      if (op === 'r') { s = [1, 0, 0, 0]; draw(t('Weer allebei zeker 0.')); return; }
      if (op === 'm') {
        const paar = verstrengeld(s), mix = kansen(s).filter((k) => k > 1e-9).length > 1, r = meet(s, Math.random());
        s = r.s;
        if (paar) {
          gemeten++;
          draw(t('A gaf ') + NAMEN[r.stand][0] + t(' en B gaf ') + NAMEN[r.stand][1] + '. ' + t('Ze waren verstrengeld: elk apart was toeval, maar samen hangen ze vast aan elkaar.') + (gemeten < 2 ? ' ' + t('Maak het paar opnieuw en meet nog eens.') : ''), r.stand);
          if (gemeten >= 2) done();
        } else draw(t('Gemeten: ') + NAMEN[r.stand] + '. ' + (mix ? t('Dit was nog geen verstrengeld paar: A en B hingen niet aan elkaar vast.') : t('Er was geen mengsel, dus dit stond al vast.')), r.stand);
        return;
      }
      s = op === 'h' ? HA(s) : op === 'x' ? XA(s) : CNOT(s);
      draw(verstrengeld(s) ? t('Verstrengeld: alleen nog twee standen, en A en B zijn daarin steeds gelijk of steeds anders. Meet nu.') : t('Nog niet verstrengeld.'));
    });
    draw(t('A en B zijn allebei zeker 0.'));
  },
};

/** Les 4: Grover met 8 vakjes. */
const N = 8;
const groverW: Widget = {
  html: () => '<div class="qn-staaf qn-acht" data-q></div><p data-ronde></p><div class="row">' + btn('mark', 'target', t('Markeer')) + btn('spiegel', 'swap', t('Spiegel')) + btn('m', 'eye', t('Meet')) + btn('r', 'again', t('Opnieuw'), 'btn ghost') + '</div><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    let doel = Math.floor(Math.random() * N), s = begin(N), rondes = 0, gemarkeerd = false, klaar = false;
    const NAMEN = Array.from({ length: N }, (_, i) => String(i + 1));
    const draw = (msg: string, fel = -1) => {
      root.querySelector('[data-q]')!.innerHTML = balkjes(s, NAMEN, fel);
      root.querySelector('[data-ronde]')!.textContent = t('Rondes: ') + rondes + t(' · beste aantal bij 8 vakjes: ') + groverRondes(N);
      root.querySelector('[data-out]')!.textContent = msg;
    };
    root.querySelectorAll<HTMLElement>('[data-op]').forEach((b) => b.onclick = () => {
      const op = b.dataset.op!;
      if (op === 'r') { doel = Math.floor(Math.random() * N); s = begin(N); rondes = 0; gemarkeerd = false; draw(t('Weer een gelijk mengsel, met een nieuw goed vakje.')); return; }
      if (op === 'm') {
        const r = meet(s, Math.random()), kans = kansen(s)[doel];
        draw(t('Gemeten: vakje ') + (r.stand + 1) + '. ' + (r.stand === doel ? t('Dat is het goede vakje.') : t('Dat is niet het goede vakje.')) + ' ' + t('De kans was ') + pct(kans) + '.', r.stand);
        s = begin(N); rondes = 0; gemarkeerd = false;
        return;
      }
      if (op === 'mark') {
        if (gemarkeerd) { draw(t('Al gemarkeerd. Nog een keer markeren maakt de min weer plus. Spiegel nu.')); return; }
        s = markeer(s, doel); gemarkeerd = true;
        draw(t('Eén vakje kreeg een min. De kansen zijn nog allemaal ') + pct(kansen(s)[doel]) + '.');
        return;
      }
      s = spiegel(s);
      if (gemarkeerd) rondes++;
      gemarkeerd = false;
      const kans = kansen(s)[doel];
      const msg = t('Kans op het goede vakje: ') + pct(kans) + '.';
      if (kans >= 0.9 && !klaar) { klaar = true; draw(msg + ' ' + t('Meer dan 90 procent. Een ronde extra zou de kans weer laten zakken.'), doel); done(); return; }
      draw(msg + (rondes > groverRondes(N) ? ' ' + t('Je bent voorbij het beste punt: de kans zakt weer.') : ''));
    });
    draw(t('Alle 8 vakjes hebben evenveel kans: ') + pct(1 / N) + '.');
  },
};

const ritmeRij = (a: number, n: number): string => machten(a, n, periode(a, n) + 2).map((x) => num(x)).join(', ') + ', …';

export const QUANTUM_WIDGETS: Record<string, Widget> = {
  qubitKans: keuzeRondes(KANS_RONDES.length, (i) => t('Bij 0: ') + num(KANS_RONDES[i].a) + t(' · bij 1: ') + num(KANS_RONDES[i].b) + t('. Kans op 1?'), (i) => KANS_RONDES[i].goed, KANS_KEUZES, (v) => v + '%',
    t('Tip: neem de hoeveelheid bij 1 in het kwadraat.'), (i) => t('Goed: ') + num(KANS_RONDES[i].b) + ' × ' + num(KANS_RONDES[i].b) + t(' is ongeveer ') + num(KANS_RONDES[i].goed / 100) + '.', t('De kans op 0 is steeds de rest tot 100 procent.')),
  poortPuzzel: poortPuzzelW,
  verstrengel: verstrengelW,
  grover: groverW,
  shorRitme: keuzeRondes(RITME_RONDES.length, (i) => { const r = RITME_RONDES[i]; return t('Steeds keer ') + r.a + t(', rest na delen door ') + r.n + (r.toon ? ': ' + ritmeRij(r.a, r.n) : '') + '. ' + t('Na hoeveel stappen weer 1?'); },
    (i) => periode(RITME_RONDES[i].a, RITME_RONDES[i].n), RITME_KEUZES, (v) => String(v),
    t('Tip: vermenigvuldig, haal er zo vaak het getal af als kan, en tel tot je bij 1 bent.'), (i) => t('Goed: ') + ritmeRij(RITME_RONDES[i].a, RITME_RONDES[i].n), t('Voor getallen van honderden cijfers is precies dit ritme wat een quantumcomputer vindt.')),
  foutZoeker: keuzeRondes(FOUT_RONDES.length, (i) => t('Qubit 1 en 2: ') + (FOUT_RONDES[i][0] ? t('ongelijk') : t('gelijk')) + t(' · qubit 2 en 3: ') + (FOUT_RONDES[i][1] ? t('ongelijk') : t('gelijk')) + '.', (i) => welkeOm(FOUT_RONDES[i]), [0, 1, 2, 3],
    (v) => (v === 0 ? t('Geen') : t('Qubit ') + v), t('Tip: welke qubit zit in elke vergelijking die ongelijk zegt?'), (i) => t('Goed: ') + (welkeOm(FOUT_RONDES[i]) === 0 ? t('alles is gelijk, er viel niets om.') : t('qubit ') + welkeOm(FOUT_RONDES[i]) + t(' viel om; draai hem terug.')), t('Je vond elke fout zonder één keer te kijken of een qubit 0 of 1 was.')),
  soortQubit: matchWidget(SOORT_RIJEN, () => SOORTEN.map(w)),
};
