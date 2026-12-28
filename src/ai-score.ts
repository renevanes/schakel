/** De proefjes van Van score naar kans (17-23). De rekenregels staan in ai-score-core.ts. */
import { GEWICHTEN_BEGIN, GEWICHT_GRENS, KANSEN, KANS_DOEL, KETTINGEN, MAIL_OMA, MAIL_PRIJS, SCORES_BEGIN, SCORE_GRENS, START, aankomst, filterGoed, kansFout, kansenUit, mailScore } from './ai-score-core.ts';
import { fmt, stepper } from './ai-motor.ts';
import { t } from './i18n.ts';
import { icon } from './icons.ts';
import type { Widget } from './pc.ts';

const knopVan = (e: Event): HTMLElement | null => (e.target as HTMLElement).closest<HTMLElement>('button');
/** Een getal op twee cijfers achter de komma. */
const kort = (n: number): string => fmt(Math.round(n * 100) / 100);
const procent = (p: number): string => (p < 0.001 ? t('minder dan 0,1') : fmt(Math.round(p * 1000) / 10)) + '%';

/** Drie draaiknoppen; geeft de nieuwe waarden terug na een tik op plus of min, of null. */
const knoppen = (namen: string[], w: number[]): string => namen.map((n, i) => '<label><span>' + n + '</span>' + stepper('k' + i, fmt(w[i]), n) + '</label>').join('');
function draai(e: Event, w: number[], grens: number): string | null {
  const b = knopVan(e), k = b?.dataset.up ?? b?.dataset.dn;
  if (!b || !k) return null;
  const i = +k.slice(1);
  w[i] = Math.max(-grens, Math.min(grens, w[i] + (b.dataset.up ? 1 : -1)));
  return '[data-' + (b.dataset.up ? 'up' : 'dn') + '="' + k + '"]';
}

export const SCORE_WIDGETS: Record<string, Widget> = {
  neuronMail: {
    html: () => '<div class="ai-knobs" data-knop></div><div class="sk-mails" data-mails></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const w = [...GEWICHTEN_BEGIN];
      const mail = (naam: string, over: string, m: number[], wilHoog: boolean): string => {
        const s = mailScore(m, w), goed = wilHoog ? s > 0 : s < 0;
        const delen = m.map((x, i) => x + ' × ' + (w[i] < 0 ? '(' + fmt(w[i]) + ')' : fmt(w[i]))).join(' + ');
        return '<div class="sk-mail' + (goed ? ' raak' : '') + '"><b>' + naam + '</b><span>' + over + '</span><span class="sk-som">' + fmt(START) + ' + ' + delen + '</span><strong>' + t('score: ') + fmt(s) + '</strong></div>';
      };
      const draw = (focus?: string) => {
        root.querySelector('[data-knop]')!.innerHTML = knoppen([t('Uitroepteken'), t('Link'), t('Bekende afzender')], w);
        root.querySelector('[data-mails]')!.innerHTML = mail(t('U heeft gewonnen'), t('3 uitroeptekens, 2 links, onbekend'), MAIL_PRIJS, true) + mail(t('Van oma'), t('4 uitroeptekens, geen links, bekend'), MAIL_OMA, false);
        const prijs = mailScore(MAIL_PRIJS, w) > 0, oma = mailScore(MAIL_OMA, w) < 0;
        root.querySelector('[data-say]')!.textContent = filterGoed(w) ? t('Gelukt. Met dezelfde drie gewichten krijgt elke mail een eigen score.') : prijs ? t('De mail van oma lijkt nu nog op spam. Welke aanwijzing haalt daar punten af?') : oma ? t('De prijsmail komt nog niet boven nul.') : t('Allebei de mails staan nog aan de verkeerde kant van nul.');
        if (focus) root.querySelector<HTMLElement>(focus)?.focus();
        if (filterGoed(w)) done();
      };
      root.onclick = (e) => { const f = draai(e, w, GEWICHT_GRENS); if (f) draw(f); };
      draw();
    },
  },
  scoresKansen: {
    html: () => '<div class="ai-knobs" data-knop></div><ul class="gw-ritten sk-kans" data-kans></ul><p class="pc-big" data-tot></p><p data-say role="status"></p>',
    mount: (root, done) => {
      const s = [...SCORES_BEGIN], namen = [t('Spam'), t('Nieuws'), t('Privé')];
      const draw = (focus?: string) => {
        const { getal, totaal, kans } = kansenUit(s), klaar = kans[0] > KANS_DOEL;
        root.querySelector('[data-knop]')!.innerHTML = knoppen(namen, s);
        root.querySelector('[data-kans]')!.innerHTML = kans.map((k, i) => '<li' + (klaar && !i ? ' class="raak"' : '') + '><span>' + namen[i] + '<small>' + kort(getal[i]) + ' ÷ ' + kort(totaal) + '</small></span><i style="width:' + (k * 100).toFixed(1) + '%"></i><b>' + procent(k) + '</b></li>').join('');
        root.querySelector('[data-tot]')!.innerHTML = t('Samen: ') + getal.map(kort).join(' + ') + ' = <b>' + kort(totaal) + '</b>';
        root.querySelector('[data-say]')!.textContent = klaar ? t('Gelukt. Alleen het verschil met de andere scores telt, en samen blijft het 100 procent.') : t('Spam zit nog niet boven 90 procent.');
        if (focus) root.querySelector<HTMLElement>(focus)?.focus();
        if (klaar) done();
      };
      root.onclick = (e) => { const f = draai(e, s, SCORE_GRENS); if (f) draw(f); };
      draw();
    },
  },
  kansFout: {
    html: () => '<div class="gw-kies" role="group" aria-label="' + t('Kans op het goede antwoord') + '">' + KANSEN.map((p) => '<button type="button" class="chip" data-p="' + p + '" aria-pressed="false">' + p + '%</button>').join('') + '</div><div data-plot></div><p class="pc-big" data-uit role="status"></p><p data-say></p>',
    mount: (root, done) => {
      const gezien = new Set<number>();
      let nu = 0;
      const X = (p: number): number => 24 + p * 2, Y = (f: number): number => 142 - f * 26;
      const draw = () => {
        const alles = gezien.size === KANSEN.length;
        let d = '';
        if (alles) for (let p = 1; p <= 100; p++) d += (d ? 'L' : 'M') + X(p) + ' ' + Y(kansFout(p)).toFixed(1);
        root.querySelector('[data-plot]')!.innerHTML = '<svg class="ai-plot" viewBox="0 0 240 168" aria-hidden="true" focusable="false"><path d="M16 146H232M16 146V8" class="axis"/>' +
          '<text x="140" y="16" class="lbl">' + t('hoogte = fout') + '</text><text x="124" y="166" class="lbl">' + t('kans op het goede antwoord') + '</text>' + (d ? '<path d="' + d + '" class="curve"/>' : '') +
          [0, 50, 100].map((p) => '<text x="' + X(p) + '" y="156" class="lbl">' + p + '%</text>').join('') +
          KANSEN.filter((p) => gezien.has(p)).map((p) => '<circle cx="' + X(p) + '" cy="' + Y(kansFout(p)).toFixed(1) + '" r="' + (p === nu ? 7 : 5) + '" class="' + (p === nu ? 'ball' : 'pt') + '"/>').join('') + '</svg>';
        root.querySelectorAll<HTMLElement>('[data-p]').forEach((b) => { b.setAttribute('aria-pressed', String(+b.dataset.p! === nu)); b.classList.toggle('on', +b.dataset.p! === nu); });
        root.querySelector('[data-uit]')!.innerHTML = nu ? t('Kans ') + '<b>' + nu + '%</b> · ' + t('fout: ') + '<b>' + kort(kansFout(nu)) + '</b>' : t('Kies een kans.');
        root.querySelector('[data-say]')!.textContent = alles ? t('Links schiet de kromme omhoog: bijna geen kans geven aan het goede antwoord kost het meest.') : gezien.size + t(' van 7 kansen bekeken.');
        if (alles) done();
      };
      root.onclick = (e) => { const b = knopVan(e); if (!b?.dataset.p) return; nu = +b.dataset.p; gezien.add(nu); draw(); };
      draw();
    },
  },
  kettingDuw: {
    html: () => '<p class="vh-kicker" data-tel></p><p class="sk-ketting" data-ketting></p><div class="row" data-knoppen></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let k = 0, goed = false;
      const say = root.querySelector<HTMLElement>('[data-say]')!;
      const draw = () => {
        const { schakels, keuzes } = KETTINGEN[k], laatste = k === KETTINGEN.length - 1;
        root.querySelector('[data-tel]')!.textContent = k + 1 + t(' van ') + KETTINGEN.length;
        root.querySelector('[data-ketting]')!.innerHTML = '<span>1</span>' + schakels.map((s) => '<b>× ' + fmt(s) + '</b>').join('') + '<span>' + (goed ? fmt(aankomst(schakels)) : '?') + '</span>';
        root.querySelector('[data-knoppen]')!.innerHTML = goed ? (laatste ? '' : '<button type="button" class="btn" data-volgende>' + icon('next') + t('Volgende ketting') + '</button>')
          : keuzes.map((n) => '<button type="button" class="btn" data-noicon data-n="' + n + '">' + fmt(n) + '</button>').join('');
        if (goed && laatste) done();
      };
      root.onclick = (e) => {
        const b = knopVan(e);
        if (!b) return;
        const uit = aankomst(KETTINGEN[k].schakels);
        if (b.dataset.n) {
          goed = +b.dataset.n === uit;
          say.textContent = !goed ? t('Nog niet. Vermenigvuldig de schakels met elkaar.') : !uit ? t('Goed. Eén schakel van 0 houdt het hele duwtje tegen.') : uit < 0 ? t('Goed. Door de min draait het duwtje om: omhoog wordt omlaag.') : t('Goed. Je vermenigvuldigt de schakels.');
        } else if ('volgende' in b.dataset) { k++; goed = false; say.textContent = ''; }
        else return;
        draw();
        root.querySelector<HTMLElement>('[data-knoppen] button')?.focus();
      };
      draw();
    },
  },
};
