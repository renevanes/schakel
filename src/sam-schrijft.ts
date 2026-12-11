import { focusTextField } from './text-focus';
/**
 * Sam schrijft een programma in het programmeer- en robotlab. Jij beschrijft wat het moet doen, Sam zet de blokken neer
 * en legt per plek uit wat ze doen. Jouw eigen blokken kun je altijd terugzetten. Zonder server is het blok er niet.
 */
import config from './buddy-config.json';
import { cleanProgram, SLOTS, type Program, type Slot } from './code-core';
import { icon } from './icons';
import { lang, t } from './i18n';

const base = config.url.replace(/\/$/, '');
export const samWritesOn = Boolean(base);

export interface SamAnswer { uitleg: string; programma: string; plekken: { plek: string; uitleg: string }[]; kan_niet: string }
const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Leest het antwoord van de server: het programma wordt hier nagekeken, zodat er alleen bekende blokken op je scherm komen. */
export function readSam(a: SamAnswer, robot: boolean): { program: Program | null; answer: SamAnswer } {
  let raw: unknown = null;
  try { raw = JSON.parse(a.programma); } catch { /* geen programma */ }
  return { program: cleanProgram(raw, robot), answer: a };
}

export function samPanel(robot: boolean): string {
  if (!samWritesOn) return '';
  const examples = robot
    ? [t('Rij een vierkant en stop dan'), t('Rij rond en draai weg als er iets voor je staat')]
    : [t('Een dobbelsteen: schud en je ziet 1 tot 6'), t('Tel hoe vaak ik op A druk, B begint opnieuw')];
  return '<section class="card stack sam-writes"><h2>' + t('Laat Sam het programma schrijven') + '</h2>' +
    '<p>' + t('Beschrijf in gewone woorden wat het moet doen. Sam zet de blokken neer en legt uit wat ze doen. Daarna probeer je het en verander je wat je wilt.') + '</p>' +
    '<label class="field"><span>' + t('Wat moet het doen?') + '</span><textarea rows="3" maxlength="500" data-sam-ask placeholder="' + esc(examples[0]) + '"></textarea></label>' +
    '<div class="row">' + examples.map((x) => '<button type="button" class="chip" data-noicon data-sam-example>' + esc(x) + '</button>').join('') + '</div>' +
    '<label class="check"><input type="checkbox" data-sam-keep> ' + t('Bouw verder op mijn blokken') + '</label>' +
    '<p class="note">' + t('Je vraag gaat naar een AI (Claude). Zet er geen persoonlijke dingen in.') + '</p>' +
    '<div class="row"><button type="button" class="btn primary" data-sam-go>' + icon('chat') + t('Schrijf het programma') + '</button></div><div data-sam-out aria-live="polite"></div></section>';
}

export interface SamHooks { program: Program; robot: boolean; name: (s: Slot) => string; apply: () => void }

export function wireSam(root: HTMLElement, h: SamHooks): void {
  const box = root.querySelector<HTMLElement>('.sam-writes');
  if (!box) return;
  const ask = box.querySelector<HTMLTextAreaElement>('[data-sam-ask]')!, out = box.querySelector<HTMLElement>('[data-sam-out]')!;
  let undo: Program | null = null;
  box.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!b) return;
    e.stopPropagation();
    if (b.dataset.samExample !== undefined) { ask.value = b.textContent ?? ''; focusTextField(ask); return; }
    if (b.dataset.samUndo !== undefined && undo) {
      for (const k of SLOTS) h.program[k] = undo[k];
      undo = null; h.apply();
      out.innerHTML = '<p class="say">' + t('Je eigen blokken staan weer terug.') + '</p>';
      return;
    }
    if (b.dataset.samGo === undefined) return;
    if (ask.value.trim().length < 3) { focusTextField(ask); out.innerHTML = '<p class="say">' + t('Schrijf eerst wat het programma moet doen.') + '</p>'; return; }
    const keep = box.querySelector<HTMLInputElement>('[data-sam-keep]')!.checked;
    b.disabled = true;
    out.innerHTML = '<p class="say">' + t('Sam schrijft het programma…') + '</p>';
    fetch(base + '/programma', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ taal: lang, vraag: ask.value.trim(), robot: h.robot, huidig: keep ? JSON.stringify(h.program) : '' }),
    }).then(async (res) => {
      if (!res.ok) throw new Error(res.status === 429 ? 'te-snel' : 'fout');
      const { program, answer } = readSam(await res.json() as SamAnswer, h.robot);
      if (!program) { out.innerHTML = '<div class="code-msg warn"><p>' + esc(answer.kan_niet || t('Sam kon hier geen programma van maken. Beschrijf het anders, bijvoorbeeld met wat er bij een knop moet gebeuren.')) + '</p></div>'; return; }
      undo = JSON.parse(JSON.stringify(h.program)) as Program;
      for (const k of SLOTS) h.program[k] = program[k];
      h.apply();
      const places = answer.plekken.filter((p) => program[p.plek as Slot]?.length);
      out.innerHTML = '<div class="code-msg ok stack"><b>' + t('Zo werkt het') + '</b><p>' + esc(answer.uitleg) + '</p>' +
        (places.length ? '<ul class="plain stack">' + places.map((p) => '<li><b>' + esc(h.name(p.plek as Slot)) + ':</b> ' + esc(p.uitleg) + '</li>').join('') + '</ul>' : '') +
        (answer.kan_niet ? '<p class="note">' + esc(answer.kan_niet) + '</p>' : '') +
        '<p class="note">' + t('Probeer het hieronder uit. Snap je een blok niet, vraag het dan aan Sam in de chat.') + '</p>' +
        '<div class="row"><button type="button" class="btn" data-sam-undo>' + icon('undo') + t('Terug naar mijn eigen blokken') + '</button></div></div>';
    }).catch((err: Error) => {
      out.innerHTML = '<p class="say">' + (err.message === 'te-snel' ? t('Even wachten: probeer het over een minuut opnieuw.') : t('Dit is niet gelukt. Controleer je verbinding en probeer het opnieuw.')) + '</p>';
    }).finally(() => { b.disabled = false; });
  });
}
