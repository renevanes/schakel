/**
 * Het Modellenlab: meten met een bordje (#modellenlab/<nummer>/meten). De waarden van de sensoren lopen vanzelf mee; een tik zet ze bij de
 * gegevens. Rechtstreeks meten kan alleen in een browser met Web Serial. Anders typ je de waarden, of gebruik je het nagebootste bordje.
 */
import { canFlash, problem } from './board-flash.ts';
import { pickPort, volg, type BoardKind } from './board-serial.ts';
import { fmt } from './ai-motor.ts';
import { icon } from './icons.ts';
import { t } from './i18n.ts';
import { getal } from './modellenlab-basis.ts';
import { chip, chips, esc, getalVeld, invulbaar, mooi, vul } from './modellenlab-gemeen.ts';
import { BEREIK, LAATSTE, SENSOREN, gemeten, isVol, kolommen, leesMeting, meetCode, neemOp, pinNaam, zegtNu, type Bord, type Meetbaar, type Sensor } from './modellenlab-meet-core.ts';

const BORDEN = (): [Bord, string][] => [['nep', t('Nagebootst')], ['microbit', 'micro:bit'], ['pico', 'Raspberry Pi Pico'], ['esp32', 'ESP32']];
function sensorNaam(bord: Bord, s: Sensor): string {
  if (s === 'temp') return t('Temperatuur in graden');
  if (s === 'licht') return t('Licht, van 0 tot 255');
  if (s === 'kx') return t('Links-rechts gekanteld');
  if (s === 'ky') return t('Voor-achter gekanteld');
  if (s === 'geluid') return t('Geluid, van 0 tot 255 (versie 2)');
  return bord === 'nep' ? t('Draaiknop, in procent') : vul(t('Sensor op {pin}, in procent'), { pin: pinNaam(bord, s) });
}
/** Per model onthouden welke sensor bij welke kolom hoort, zolang Schakel open is. */
const keuze: Record<string, (Sensor | null)[]> = {};
export const zetBronnen = (id: string, b: (Sensor | null)[]): void => { keuze[id] = b; };
let bord: Bord = 'nep', stopVorige = (): void => undefined;

export function renderMeten(id: string, p: Meetbaar, vak: HTMLElement, bewaar: () => void): void {
  stopVorige();
  const namen = kolommen(p), bron = (keuze[id] ??= namen.map((_, i) => (p.bank === 'getal' && i === namen.length - 1 ? null : SENSOREN.nep[i] ?? null)));
  const waarde: number[] = namen.map(() => NaN), stand: Partial<Record<Sensor, number>> = {};
  let soort: 0 | 1 = 0, laatste: number[][] = [], loopt = false, klok = 0, gesprek = 0;
  const gebruikt = (): Sensor[] => [...new Set(bron.filter((s): s is Sensor => !!s && SENSOREN[bord].includes(s)))];
  const deel = <E extends HTMLElement>(s: string): E => vak.querySelector<E>('[data-' + s + ']')!;
  vak.innerHTML = '<p class="lead">' + t('Een sensor meet, en jij zegt wat het goede antwoord is. Elke meting wordt een voorbeeld voor je model.') + '</p><div data-bord></div><div class="ml-velden" data-bronnen></div><div data-verbind></div><p role="status" data-say></p>' +
    '<section class="card stack"><h2>' + t('Je meting') + '</h2><div data-schuiven class="ml-schuiven"></div><form class="stack" data-vorm><div class="ml-rij" data-waarden></div><div data-soort></div><div class="row"><button type="submit" class="btn primary">' + icon('plus') + t('Neem deze meting') + '</button><button type="button" class="btn" data-laatste>' + icon('undo') + t('Laatste weg') + '</button></div></form><p role="status" data-tel></p></section>' +
    '<div class="ml-uit" data-model hidden><p>' + t('Je model zegt nu') + '</p><b data-uit></b><p data-zeker></p></div><div data-code></div>';

  const say = (s: string): void => { deel('say').textContent = s; };
  const model = (): void => {
    const z = zegtNu(p, waarde); deel('model').hidden = !z;
    if (!z) return;
    deel('uit').textContent = 'getal' in z ? mooi(z.getal) : z.soort;
    deel('zeker').textContent = 'getal' in z ? (p as { uit: string }).uit : vul(t('Het netwerk geeft dit {n} procent kans.'), { n: Math.min(99, Math.round(z.kans * 100)) });
  };
  /** Zet de laatste metingen in de velden. Een veld waar je in typt blijft van jou. */
  const toon = (): void => {
    const s = gebruikt(), g = gemeten(laatste);
    bron.forEach((b, i) => { const k = b ? s.indexOf(b) : -1; if (k < 0 || g[k] === undefined) return; waarde[i] = g[k]; const el = vak.querySelector<HTMLInputElement>('[data-w="' + i + '"]'); if (el && el !== document.activeElement) el.value = invulbaar(g[k]); });
    model();
  };
  const binnen = (r: number[] | null): void => { if (!r) return; laatste = [...laatste, r].slice(-LAATSTE); toon(); };
  const stop = (): void => { clearInterval(klok); klok = 0; gesprek++; loopt = false; laatste = []; };
  stopVorige = stop;
  /** Het nagebootste bordje: de stand van de schuiven, met net als bij een echte sensor een beetje ruis. */
  const bootsNa = (): void => {
    const meet = (): number[] => gebruikt().map((s) => { const [van, tot, begin] = BEREIK[s]!; return Math.max(van, Math.min(tot, (stand[s] ?? begin) + (Math.random() - 0.5) * (tot - van) * 0.02)); });
    clearInterval(klok); laatste = []; binnen(meet());
    klok = window.setInterval(() => { if (vak.isConnected) binnen(meet()); else stop(); }, 200);
  };
  const verbind = async (): Promise<void> => {
    const b = bord as BoardKind, s = gebruikt();
    if (!s.length) { say(t('Kies eerst bij een meting een sensor.')); return; }
    const mijn = ++gesprek;
    try {
      const port = await pickPort(b);
      if (mijn !== gesprek) return;
      loopt = true; tekenVerbind(); say(t('Verbinden met je bordje…'));
      let eerste = true;
      await volg(port, meetCode(b, s), (r) => { const m = leesMeting(r, s.length); if (m && mijn === gesprek && eerste) { eerste = false; say(t('Verbonden. De waarden hieronder komen van je bordje.')); } if (mijn === gesprek) binnen(m); }, () => mijn !== gesprek || !vak.isConnected, 4000, b === 'esp32' ? 1500 : 0);
    } catch (e) { if (mijn === gesprek && vak.isConnected) { stop(); tekenVerbind(); say(problem(e, b)); } }
  };

  const tekenVerbind = (): void => {
    deel('verbind').innerHTML = bord === 'nep' ? '<p class="note">' + t('Geen bordje nodig: schuif zelf aan de sensoren. Handig om te oefenen.') + '</p>'
      : !canFlash() ? '<p class="note">' + t('Rechtstreeks meten kan met Chrome of Edge op een computer. Hier zet je het programma onderaan op je bordje en typ je over wat het meet.') + '</p>'
        : '<div class="row"><button type="button" class="btn' + (loopt ? '' : ' primary') + '" data-usb>' + icon(loopt ? 'x' : 'send') + (loopt ? t('Stop met meten') : t('Verbind je bordje')) + '</button></div><p class="note">' + t('Sluit het bordje aan met een USB-kabel. Wat er al op stond blijft staan.') + '</p>';
    const s = gebruikt();
    deel('code').innerHTML = bord === 'nep' || !s.length ? '' : '<details class="card fold"><summary>' + t('Het programma voor je bordje') + '</summary><p>' + t('Dit draait op het bordje (MicroPython). Vijf keer per seconde stuurt het een regel met de metingen.') + '</p><pre class="ml-code">' + esc(meetCode(bord, s)) + '</pre></details>';
  };
  const tekenBron = (): void => {
    deel('bronnen').innerHTML = namen.map((n, i) => '<label class="field"><span>' + vul(t('Sensor bij: {naam}'), { naam: esc(n) }) + '</span><select data-bron="' + i + '"><option value="">' + t('Typ ik zelf') + '</option>' + SENSOREN[bord].map((s) => '<option value="' + s + '"' + (bron[i] === s ? ' selected' : '') + '>' + esc(sensorNaam(bord, s)) + '</option>').join('') + '</select></label>').join('');
    deel('schuiven').innerHTML = bord !== 'nep' ? '' : gebruikt().map((s) => { const [van, tot, begin] = BEREIK[s]!; return '<label class="field"><span>' + esc(sensorNaam('nep', s)) + '</span><input type="range" min="' + van + '" max="' + tot + '" value="' + (stand[s] ?? begin) + '" data-schuif="' + s + '"></label>'; }).join('');
    stop(); say(''); if (bord === 'nep') bootsNa();
    tekenVerbind();
  };
  const tekenBord = (): void => { deel('bord').innerHTML = chips('bord', t('Welk bordje heb je?'), BORDEN().map(([b, n], i) => chip('welk', i, b === bord, n)).join('')); };
  const tekenSoort = (): void => { if (p.bank === 'soort') deel('soort').innerHTML = chips('meetsoort', t('Dit voorbeeld is een'), ([0, 1] as const).map((k) => chip('is', k, k === soort, esc(p.soorten[k]))).join('')); };
  const tel = (melding = ''): void => {
    const n = p.bank === 'getal' ? p.rijen.length : p.stippen.length;
    deel('tel').innerHTML = (melding ? esc(melding) + ' ' : '') + (p.bank === 'getal' ? vul(t('Je hebt {n} rijen.'), { n }) : ([0, 1] as const).map((k) => esc(p.soorten[k]) + ': <b>' + p.stippen.filter((s) => s[2] === k).length + '</b>').join(' · '));
    deel<HTMLButtonElement>('laatste').disabled = !n;
  };

  deel('waarden').innerHTML = namen.map((n, i) => getalVeld('data-w="' + i + '"', esc(n))).join('');
  vak.onchange = (e) => { const x = e.target as HTMLSelectElement; if (x.dataset.bron) { bron[+x.dataset.bron] = (x.value || null) as Sensor | null; tekenBron(); vak.querySelector<HTMLElement>('[data-bron="' + x.dataset.bron + '"]')!.focus(); } };
  vak.oninput = (e) => {
    const x = e.target as HTMLInputElement;
    if (x.dataset.schuif) stand[x.dataset.schuif as Sensor] = +x.value;
    else if (x.dataset.w) { waarde[+x.dataset.w] = getal(x.value); model(); }
  };
  vak.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.welk) { bord = BORDEN()[+b.dataset.welk][0]; tekenBord(); tekenBron(); vak.querySelector<HTMLElement>('[data-welk="' + b.dataset.welk + '"]')!.focus(); }
    else if (b.dataset.is) { soort = +b.dataset.is as 0 | 1; tekenSoort(); vak.querySelector<HTMLElement>('[data-is="' + soort + '"]')!.focus(); }
    else if (b.dataset.usb !== undefined) { if (loopt) { stop(); tekenVerbind(); say(t('Gestopt. Je bordje start zijn eigen programma weer.')); } else void verbind(); }
    else if (b.dataset.laatste !== undefined) { if (p.bank === 'getal') p.rijen.pop(); else p.stippen.pop(); delete p.m; bewaar(); tel(t('Weggehaald.')); model(); }
  };
  deel<HTMLFormElement>('vorm').onsubmit = (e) => {
    e.preventDefault();
    /* Een veld met een sensor telt zoals het er staat: zo krijg je precies wat je ziet. */
    const x = namen.map((_, i) => getal(vak.querySelector<HTMLInputElement>('[data-w="' + i + '"]')!.value)), mis = x.findIndex((v) => Number.isNaN(v));
    if (mis >= 0) { tel(vul(t('Vul bij {naam} een getal in.'), { naam: namen[mis] })); vak.querySelector<HTMLElement>('[data-w="' + mis + '"]')!.focus(); return; }
    if (isVol(p)) { tel(t('De lijst is vol. Haal eerst een rij weg.')); return; }
    const ruimer = neemOp(p, x, soort); bewaar();
    tel(vul(t('Genomen: {x}.'), { x: x.map((v) => fmt(v, 1)).join(' · ') }) + (ruimer ? ' ' + t('Het bereik van je meting is ruimer gemaakt, zodat dit erin past.') : ''));
    model();
  };
  tekenBord(); tekenBron(); tekenSoort(); tel();
}
