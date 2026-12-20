/**
 * Insturen vanuit de lesmaker (#lesmaker-insturen, keuze Rene 20 dec 2026): de eigen lessen naar de bibliotheek van
 * Schakel, zonder GitHub. Eerst de controle van de lessen; dan per les onderwerp, beroep, niveau en duur, de naam van de
 * maker en de toestemming voor CC BY-SA 4.0. Met een Schakel-account gaat het naar de server (buddy/src/lessen.ts);
 * de workflow Ingestuurde lessen zet het daarna in een pull request, waar wij het nalezen (docs/insturen.md).
 * Niet in het organisatiepakket: daar praat Schakel met geen enkele server (src/pakket.ts).
 */
import { C, view } from '../shared';
import { lang, t } from '../i18n';
import { icon as btnIcon } from '../icons';
import { ONDERWERPEN } from '../content/onderwerpen';
import { BEROEPEN } from '../content/beroepen';
import { accountState } from '../profiles';
import { AccountError, accountsOn, request } from '../schakel-account';
import { rememberReturn } from '../auth';
import { ZONDER_DIENSTEN } from '../pakket';
import type { BibNiveau } from '../bibliotheek-insturen';
import { controleerMap } from './controle';
import { schakelLessen } from './schakel';
import { lesmakerBestanden } from './bron';
import type { Melding } from './lezen';
import { controleerInzending, eigenLessen, mapNaam, type Inzending, type InzendLes } from './naar-bibliotheek';

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const w = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];

/** Kan er vanaf deze site ingestuurd worden? Niet in een pakket en niet zonder server. */
export const insturenKan = (): boolean => !ZONDER_DIENSTEN && accountsOn;

/* Wat je de vorige keer koos, zodat je het niet opnieuw hoeft in te vullen. */
const KEUZE_KEY = 'schakel-insturen';
interface Keuze { naam: string; lessen: Record<string, Omit<InzendLes, 'slug'>> }
function keuze(): Keuze {
  try { const x = JSON.parse(localStorage.getItem(KEUZE_KEY) ?? 'null'); if (x && typeof x === 'object' && typeof x.naam === 'string') return { naam: x.naam, lessen: x.lessen ?? {} }; } catch { /* leeg */ }
  return { naam: '', lessen: {} };
}
function bewaarKeuze(k: Keuze): void {
  try { localStorage.setItem(KEUZE_KEY, JSON.stringify(k)); } catch { /* geen opslag */ }
}

const titelVan = (tekst: string, slug: string): string => /^#\s+(.+)$/m.exec(tekst)?.[1]?.trim() || slug;
const niveaus = (): [BibNiveau, string][] => [['kennismaken', t('Kennismaken')], ['kern', t('Kern')], ['verdieping', t('Verdieping')]];

function meldingLijst(lijst: readonly Melding[]): string {
  return '<ul class="lesmaker-meldingen">' + lijst.map((m) => '<li class="is-fout">' + btnIcon('flag') + '<span><b>' + esc(m.bestand) + (m.regel ? ' · ' + t('regel ') + m.regel : '') + '</b> ' + esc(m.tekst) + '</span></li>').join('') + '</ul>';
}

/** Een foutcode van de server of geen verbinding, in gewone woorden. */
export function probleem(e: unknown): string {
  if (!(e instanceof AccountError)) return t('Schakel kan de server nu niet bereiken. Kijk of je internet hebt en probeer het later opnieuw. Je lessen blijven in de lesmaker staan.');
  const woorden: Record<string, string> = {
    toestemming: t('Zet eerst het vinkje voor de toestemming.'),
    naam: t('Vul de naam van de maker in.'),
    map: t('Kies een naam met minstens drie letters of cijfers.'),
    'te-groot': t('Dit is te groot om in te sturen. Stuur minder lessen tegelijk in.'),
    lessen: t('Kies minstens één les, en hooguit twintig.'),
    vol: t('Je hebt vandaag al genoeg ingestuurd, of er wachten nog tien inzendingen. Probeer het later opnieuw.'),
    'te-snel': t('Even wachten: probeer het over een minuut opnieuw.'),
    druk: t('Er komt vandaag veel binnen. Probeer het morgen opnieuw.'),
    eigenaar: t('Alleen wie het account beheert, kan lessen insturen.'),
    'geen-toegang': t('Log opnieuw in bij je Schakel-account.'),
  };
  return woorden[e.code] ?? t('Dit is niet gelukt. Probeer het later opnieuw.');
}

export function renderInsturen(): void {
  const bron = lesmakerBestanden(), slugs = eigenLessen(bron), schakel = schakelLessen(C);
  const kop = '<a class="back" href="#lesmaker">← ' + t('Lesmaker') + '</a><section class="stack lesmaker insturen"><h1>' + t('Insturen voor de bibliotheek') + '</h1>' +
    '<p class="lead">' + t('Deel je eigen lessen met iedereen die met Schakel leert. Wij lezen ze eerst na; daarna staan ze in de bibliotheek op Lessen, met jouw naam erbij.') + '</p>';
  const terug = '<div class="row"><a class="btn" href="#lesmaker">' + btnIcon('back') + t('Naar de lesmaker') + '</a></div>';
  if (!insturenKan()) { view.innerHTML = kop + '<p>' + t('Insturen kan op de site van Schakel, niet in deze versie.') + '</p>' + terug + '</section>'; return; }
  if (!slugs.length) { view.innerHTML = kop + '<p>' + t('Er staan nog geen eigen lessen in de lesmaker. Schrijf eerst een les.') + '</p>' + terug + '</section>'; return; }

  /* 1. De controle van de lessen zelf. De indeling (organisatie.md) gaat niet mee en telt hier niet. */
  const fouten = controleerMap(bron, schakel).meldingen.filter((m) => m.ernst === 'fout' && m.bestand.startsWith('lessen/'));
  if (fouten.length) {
    view.innerHTML = kop + '<section class="card stack"><h2>' + t('Eerst herstellen') + '</h2><p>' + t('Je lessen hebben nog fouten. Herstel ze in de lesmaker; daarna kun je insturen.') + '</p>' + meldingLijst(fouten) + '</section>' + terug + '</section>';
    return;
  }

  /* 2. Zonder account: eerst inloggen. Na het inloggen kom je hier terug. */
  const acc = accountState();
  if (!acc) {
    view.innerHTML = kop + '<section class="card stack"><h2>' + t('Log eerst in') + '</h2><p>' + t('Insturen gaat met een Schakel-account. Zo weten we dat het van jou komt en zie je later of je les in de bibliotheek staat. Een account vraagt geen e-mailadres.') + '</p>' +
      '<div class="row"><a class="btn primary" href="#inloggen" data-terug>' + btnIcon('user') + t('Inloggen') + '</a><a class="btn" href="#registreren" data-terug>' + btnIcon('plus') + t('Account maken') + '</a></div></section>' + terug + '</section>';
    view.querySelectorAll('[data-terug]').forEach((a) => a.addEventListener('click', rememberReturn));
    return;
  }
  if (acc.rol === 'bouwer') { view.innerHTML = kop + '<p>' + t('Alleen wie het account beheert, kan lessen insturen. Vraag het aan de eigenaar van het account.') + '</p>' + terug + '</section>'; return; }

  /* 3. Het formulier. */
  const k = keuze();
  const kiezer = (naam: string, opties: string, leeg: string) => '<select name="' + naam + '"><option value="">' + leeg + '</option>' + opties + '</select>';
  const lesBlok = (slug: string) => {
    const v = k.lessen[slug] ?? { onderwerp: '', beroep: '', niveau: 'kern' as BibNiveau, duur: 10 };
    const opt = (key: string, label: string, gekozen: string) => '<option value="' + key + '"' + (key === gekozen ? ' selected' : '') + '>' + esc(label) + '</option>';
    return '<fieldset class="card stack insturen-les" data-les="' + esc(slug) + '"><legend class="sr">' + esc(titelVan(bron['lessen/' + slug + '.md'], slug)) + '</legend>' +
      '<label class="check"><input type="checkbox" name="mee" checked> <b>' + esc(titelVan(bron['lessen/' + slug + '.md'], slug)) + '</b></label>' +
      '<div class="insturen-velden">' +
      '<label class="field"><span>' + t('Onderwerp') + '</span>' + kiezer('onderwerp', ONDERWERPEN.map((o) => opt(o.key, w(o.title), v.onderwerp)).join(''), t('Kies een onderwerp')) + '</label>' +
      '<label class="field"><span>' + t('Beroep (mag leeg)') + '</span>' + kiezer('beroep', BEROEPEN.map((o) => opt(o.key, w(o.title), v.beroep)).join(''), t('Geen beroep')) + '</label>' +
      '<label class="field"><span>' + t('Niveau') + '</span><select name="niveau">' + niveaus().map(([key, label]) => opt(key, label, v.niveau)).join('') + '</select></label>' +
      '<label class="field"><span>' + t('Duur in minuten') + '</span><input type="number" name="duur" min="3" max="60" step="1" inputmode="numeric" value="' + v.duur + '"></label>' +
      '</div></fieldset>';
  };
  view.innerHTML = kop +
    '<form class="stack" data-insturen novalidate>' +
    '<label class="field"><span>' + t('Naam van de maker') + '</span><input name="naam" maxlength="80" autocomplete="organization" value="' + esc(k.naam) + '"></label>' +
    '<p class="note" data-map></p>' +
    '<h2>' + t('Welke lessen?') + '</h2>' + slugs.map(lesBlok).join('') +
    '<section class="card stack"><h2>' + t('Wat er gebeurt') + '</h2><ul class="plain">' +
    '<li>' + t('Wij lezen je lessen na: klopt het, is het in gewone woorden en past het bij Schakel? Soms passen we iets kleins aan.') + '</li>' +
    '<li>' + t('Is alles goed, dan staan ze bij een volgende versie in de bibliotheek op Lessen, met jouw naam op het voorblad.') + '</li>' +
    '<li>' + t('De licentie is CC BY-SA 4.0: iedereen mag je lessen gebruiken, delen en aanpassen, ook voor werk. Ze noemen dan jouw naam en delen wat ze aanpassen onder dezelfde licentie.') + '</li>' +
    '<li>' + t('We vragen geen e-mailadres. Alleen de naam van de maker komt erbij te staan.') + '</li></ul></section>' +
    '<label class="check"><input type="checkbox" name="toestemming"> ' + t('Ik heb deze lessen zelf geschreven of mag ze delen, en ik geef ze onder CC BY-SA 4.0.') + '</label>' +
    '<div data-fouten aria-live="polite"></div>' +
    '<div class="row"><button class="btn primary" type="submit">' + btnIcon('send') + t('Insturen') + '</button></div>' +
    '<p class="say" role="status" aria-live="polite"></p></form></section>';

  const form = view.querySelector<HTMLFormElement>('[data-insturen]')!, naamVeld = form.querySelector<HTMLInputElement>('[name=naam]')!;
  const mapRegel = () => {
    const m = mapNaam(naamVeld.value);
    form.querySelector('[data-map]')!.textContent = m ? t('Op het voorblad: Gemaakt door ') + naamVeld.value.trim() + t('. Je lessen krijgen de naam ') + m + '-…' : t('Deze naam staat op het voorblad van elke les.');
  };
  naamVeld.addEventListener('input', mapRegel);
  mapRegel();

  const lees = (): Inzending => ({
    naam: naamVeld.value.trim(),
    lessen: [...form.querySelectorAll<HTMLElement>('[data-les]')].filter((f) => f.querySelector<HTMLInputElement>('[name=mee]')!.checked).map((f) => ({
      slug: f.dataset.les!,
      onderwerp: f.querySelector<HTMLSelectElement>('[name=onderwerp]')!.value as InzendLes['onderwerp'],
      beroep: f.querySelector<HTMLSelectElement>('[name=beroep]')!.value as InzendLes['beroep'],
      niveau: f.querySelector<HTMLSelectElement>('[name=niveau]')!.value as BibNiveau,
      duur: Math.round(Number(f.querySelector<HTMLInputElement>('[name=duur]')!.value) || 0),
    })),
  });
  let bezig = false;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (bezig) return;
    const inz = lees(), say = form.querySelector<HTMLElement>('.say')!, box = form.querySelector<HTMLElement>('[data-fouten]')!;
    box.innerHTML = ''; say.textContent = '';
    bewaarKeuze({ naam: inz.naam, lessen: { ...k.lessen, ...Object.fromEntries(inz.lessen.map(({ slug, ...v }) => [slug, v])) } });
    const eigen: string[] = [];
    if (mapNaam(inz.naam).length < 3) eigen.push(t('Vul de naam van de maker in, met minstens drie letters of cijfers.'));
    if (!inz.lessen.length) eigen.push(t('Kies minstens één les.'));
    if (inz.lessen.some((l) => !l.onderwerp)) eigen.push(t('Kies bij elke les een onderwerp.'));
    if (inz.lessen.some((l) => !(l.duur >= 3 && l.duur <= 60))) eigen.push(t('Zet bij elke les een duur tussen 3 en 60 minuten.'));
    if (!form.querySelector<HTMLInputElement>('[name=toestemming]')!.checked) eigen.push(t('Zet het vinkje voor de toestemming.'));
    if (eigen.length) { box.innerHTML = '<ul class="lesmaker-meldingen">' + eigen.map((x) => '<li class="is-fout">' + btnIcon('flag') + '<span>' + esc(x) + '</span></li>').join('') + '</ul>'; return; }
    /* Dezelfde controle als de workflow en de tests: wat hier klopt, komt daar ook door. */
    const c = controleerInzending(inz, bron, schakel), f = c.meldingen.filter((m) => m.ernst === 'fout');
    if (f.length) { box.innerHTML = meldingLijst(f); return; }
    bezig = true;
    const knop = form.querySelector<HTMLButtonElement>('[type=submit]')!;
    knop.disabled = true;
    say.textContent = t('Bezig met insturen…');
    request('POST', '/lessen', { map: c.map, naam: inz.naam, bestanden: c.bestanden, toestemming: true }).then(() => {
      view.innerHTML = kop + '<section class="card stack insturen-klaar"><h2>' + btnIcon('check') + t('Ingestuurd') + '</h2><p>' +
        (inz.lessen.length === 1 ? t('Dank je! Je les is binnen.') : t('Dank je! Je lessen zijn binnen.')) + ' ' +
        t('Wij lezen alles na. Is het goed, dan staat het bij een volgende versie in de bibliotheek op Lessen.') + '</p></section>' + terug + '</section>';
      window.scrollTo(0, 0);
    }).catch((err) => { say.textContent = probleem(err); }).finally(() => { bezig = false; knop.disabled = false; });
  });
}
