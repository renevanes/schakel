/**
 * Bestede tijd en afronden per route, alleen op dit toestel (plan schakel-voor-ondernemingen, stap 8; René, 17 dec 2026).
 * Zonder DOM, zodat het bewijs van deelname, de SCORM- en cmi5-brug en het teamoverzicht hetzelfde deel gebruiken.
 *
 * De tijd hoort bij de les, net als de voortgang: een les die je buiten de route deed, telt in de route mee.
 * Er gaat niets naar een server; alleen een LMS-pakket mag later afgerond en bestede tijd doorgeven.
 */
import { MATEN, type LeerRoute, type Maat } from './content/leerroutes';

/** De sleutel in de browseropslag; per profiel met scoped() uit profiles.ts. */
export const LEERTIJD_KEY = 'schakel.leertijd';
/** Na zoveel tijd zonder tik, toets of scrollen telt de klok niet meer door. */
export const STIL_GRENS_MS = 5 * 60_000;

export interface Leertijd {
  /** Seconden per les (slug). */
  les: Record<string, number>;
  /** De dag (JJJJ-MM-DD) waarop een route in een maat voor het eerst helemaal af was, per routeAfKey. */
  af: Record<string, string>;
}

export const legeLeertijd = (): Leertijd => ({ les: {}, af: {} });

/** Leest wat in de opslag stond; onzin of een oude vorm wordt leeg. */
export function leesLeertijd(raw: string | null | undefined): Leertijd {
  const uit = legeLeertijd();
  try {
    const x = JSON.parse(raw ?? 'null') as Partial<Leertijd> | null;
    for (const [slug, sec] of Object.entries(x?.les ?? {})) if (typeof sec === 'number' && Number.isFinite(sec) && sec > 0) uit.les[slug] = Math.round(sec);
    for (const [k, dag] of Object.entries(x?.af ?? {})) if (typeof dag === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dag)) uit.af[k] = dag;
  } catch { /* leeg */ }
  return uit;
}

export const schrijfLeertijd = (tijd: Leertijd): string => JSON.stringify(tijd);

/** Telt milliseconden bij een les op; de opslag bewaart hele seconden. */
export function telLeertijd(tijd: Leertijd, slug: string, ms: number): boolean {
  const sec = Math.round(ms / 1000);
  if (!slug || !(sec > 0)) return false;
  tijd.les[slug] = (tijd.les[slug] ?? 0) + sec;
  return true;
}

const plek = (m: Maat): number => MATEN.indexOf(m);
/** De lessen van een route in een maat, zonder dubbele: Volledig neemt Kennismaken mee, Vak alles. */
export const routeLessen = (r: LeerRoute, maat: Maat): string[] =>
  [...new Set(r.chapters.flatMap((ch) => ch.lessen.filter(([, m]) => plek(m) <= plek(maat)).map(([slug]) => slug)))];

/** Bestede tijd in een route in seconden: de opgetelde tijd van zijn lessen in die maat. */
export const routeSeconden = (tijd: Leertijd, r: LeerRoute, maat: Maat): number =>
  routeLessen(r, maat).reduce((som, slug) => som + (tijd.les[slug] ?? 0), 0);

/** Is elke les van de route in deze maat klaar? */
export const routeAfgerond = (done: Readonly<Record<string, boolean>>, r: LeerRoute, maat: Maat): boolean =>
  routeLessen(r, maat).every((slug) => done[slug]);

/** De grootste maat waarin de route af is. */
export const hoogsteAfgerondeMaat = (done: Readonly<Record<string, boolean>>, r: LeerRoute): Maat | undefined =>
  [...MATEN].reverse().find((m) => routeAfgerond(done, r, m));

export const routeAfKey = (routeKey: string, maat: Maat): string => routeKey + ':' + maat;
export const dagVan = (d: Date): string => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

/** Zet de dag van afronden bij elke route en maat die nu af is en nog geen dag had. Geeft terug of er iets bij kwam. */
export function noteerAfgerond(tijd: Leertijd, done: Readonly<Record<string, boolean>>, routes: readonly LeerRoute[], nu: Date): boolean {
  let nieuw = false;
  for (const r of routes) for (const m of MATEN) {
    const k = routeAfKey(r.key, m);
    if (!tijd.af[k] && routeAfgerond(done, r, m)) { tijd.af[k] = dagVan(nu); nieuw = true; }
  }
  return nieuw;
}

/** Hele uren en minuten, naar beneden afgerond op een minuut. */
export const urenEnMinuten = (sec: number): { uren: number; minuten: number } => {
  const min = Math.floor(Math.max(0, sec) / 60);
  return { uren: Math.floor(min / 60), minuten: min % 60 };
};

/** Tijd in ISO 8601 (PT1H5M30S), zoals SCORM 2004 en cmi5 hem willen. */
export const isoDuur = (sec: number): string => {
  const s = Math.max(0, Math.round(sec)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, r = s % 60;
  return 'PT' + (h ? h + 'H' : '') + (m ? m + 'M' : '') + (r || (!h && !m) ? r + 'S' : '');
};

/** Tijd als HHHH:MM:SS, zoals SCORM 1.2 hem wil (cmi.core.session_time). */
export const scorm12Duur = (sec: number): string => {
  const s = Math.max(0, Math.round(sec)), p = (n: number, w = 2) => String(n).padStart(w, '0');
  return p(Math.floor(s / 3600), 4) + ':' + p(Math.floor(s / 60) % 60) + ':' + p(s % 60);
};

export interface Telling { slug: string; ms: number }

/**
 * De klok die meet hoelang een les open staat. Hij krijgt de tijd steeds mee (nu, in ms), zodat hij zonder DOM te testen is.
 * Wie hem gebruikt, roept begin bij een andere les, actief bij een tik of toets, pauze als het scherm weg is en meet om tussendoor te bewaren.
 * Na STIL_GRENS_MS zonder activiteit telt de tijd niet meer mee, tot de volgende tik.
 */
export class LeerKlok {
  private slug: string | undefined;
  private loopt = false;
  private sinds = 0;
  private laatst = 0;
  constructor(private readonly grens = STIL_GRENS_MS) {}

  /** De les die nu gemeten wordt. */
  get les(): string | undefined { return this.slug; }

  /** Begint aan een les (of aan niets); geeft de tijd van de vorige les terug. */
  begin(slug: string | undefined, nu: number): Telling | undefined {
    const uit = this.pauze(nu);
    this.slug = slug;
    if (slug) this.verder(nu);
    return uit;
  }

  /** Een tik, toets of scrollen. Na een stille periode begint het tellen opnieuw vanaf nu. */
  actief(nu: number): Telling | undefined {
    if (!this.slug || !this.loopt) return undefined;
    if (nu - this.laatst <= this.grens) { this.laatst = nu; return undefined; }
    const uit = this.meet(nu);
    this.sinds = nu; this.laatst = nu;
    return uit;
  }

  /** Het scherm is weg: stop met tellen en geef de tijd terug. De les blijft onthouden. */
  pauze(nu: number): Telling | undefined {
    const uit = this.meet(nu);
    this.loopt = false;
    return uit;
  }

  /** Het scherm is terug: tel weer verder in dezelfde les. */
  verder(nu: number): void {
    if (!this.slug || this.loopt) return;
    this.loopt = true; this.sinds = nu; this.laatst = nu;
  }

  /** De tijd sinds de vorige meting, tot hooguit de stille grens na de laatste activiteit. Telt daarna verder vanaf nu. */
  meet(nu: number): Telling | undefined {
    if (!this.slug || !this.loopt) return undefined;
    const eind = Math.min(nu, this.laatst + this.grens), ms = Math.max(0, eind - this.sinds);
    this.sinds = Math.max(this.sinds, eind);
    return ms > 0 ? { slug: this.slug, ms } : undefined;
  }
}
