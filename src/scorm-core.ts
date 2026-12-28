/**
 * De koppeling met het leerplatform (LMS) van een organisatie, via SCORM 1.2 (keuze Rene, 21 dec 2026).
 * Het SCORM-pakket (npm run build:scorm) heeft per route of eigen hoofdstuk één onderdeel. Het LMS opent Schakel met
 * ?doel=route-<key>&maat=<maat> of ?doel=hoofdstuk-<id>. Schakel meldt het LMS daarna alleen twee dingen (AGENTS.md):
 * of het onderdeel afgerond is (cmi.core.lesson_status) en hoeveel tijd eraan besteed is (cmi.core.session_time).
 * Nooit antwoorden, pogingen, voorspellingen of scores: MAG_MELDEN is de hele lijst, tests/scorm.test.ts bewaakt dat.
 * Geen DOM.
 */
import type { Maat } from './content/leerroutes.ts';
import { MATEN } from './content/leerroutes.ts';

/** De enige velden die Schakel ooit naar het LMS schrijft. */
export const MAG_MELDEN = ['cmi.core.lesson_status', 'cmi.core.session_time', 'cmi.core.exit'] as const;

/** Het SCORM 1.2-aanspreekpunt dat het LMS in een omliggend venster neerzet. */
export interface ScormApi {
  LMSInitialize(x: ''): string;
  LMSFinish(x: ''): string;
  LMSGetValue(veld: string): string;
  LMSSetValue(veld: string, waarde: string): string;
  LMSCommit(x: ''): string;
  LMSGetLastError(): string;
}

export interface Venster { API?: ScormApi; parent?: Venster | null; opener?: Venster | null }

/** Zoek het aanspreekpunt: in dit venster, dan omhoog langs de omliggende vensters, dan in het venster dat ons opende. */
export function zoekApi(win: Venster): ScormApi | undefined {
  const omhoog = (w: Venster | null | undefined): ScormApi | undefined => {
    for (let i = 0; w && i < 10; i++) {
      try { if (w.API) return w.API; } catch { return undefined; }
      if (!w.parent || w.parent === w) break;
      w = w.parent;
    }
    return undefined;
  };
  let opener: Venster | null | undefined;
  try { opener = win.opener; } catch { opener = undefined; }
  return omhoog(win) ?? omhoog(opener);
}

/** Tijd in de vorm die SCORM 1.2 vraagt: HHHH:MM:SS.SS. */
export function scormTijd(ms: number): string {
  const cs = Math.max(0, Math.round(ms / 10)), s = Math.floor(cs / 100), h = Math.min(9999, Math.floor(s / 3600));
  const p = (n: number, l = 2) => String(n).padStart(l, '0');
  return p(h, 4) + ':' + p(Math.floor(s / 60) % 60) + ':' + p(s % 60) + '.' + p(cs % 100);
}

export type Doel = { soort: 'route'; key: string; maat: Maat } | { soort: 'hoofdstuk'; id: string };

/** Lees het doel uit het startadres dat het LMS opent. */
export function leesDoel(search: string): Doel | undefined {
  const q = new URLSearchParams(search), d = q.get('doel') ?? '', m = q.get('maat') ?? '';
  if (/^route-[a-z0-9-]+$/.test(d)) return { soort: 'route', key: d.slice(6), maat: MATEN.includes(m as Maat) ? m as Maat : 'volledig' };
  if (/^hoofdstuk-[a-z0-9-]+$/.test(d)) return { soort: 'hoofdstuk', id: d.slice(10) };
  return undefined;
}

/** Het startadres van een onderdeel, zoals het in imsmanifest.xml staat. */
export function doelParameters(d: Doel): string {
  return d.soort === 'route' ? '?doel=route-' + d.key + '&maat=' + d.maat : '?doel=hoofdstuk-' + d.id;
}

/** De pagina in Schakel waar het onderdeel begint. */
export const doelPagina = (d: Doel): string => d.soort === 'route' ? '#route-' + d.key : '#organisatie/' + d.id;

/**
 * Houdt één bezoek bij: begint bij het LMS, meldt afgerond zodra alle lessen klaar zijn, en de tijd bij het sluiten.
 * klaar() zegt of alle lessen van het doel af zijn; de tijd komt van nu().
 */
export function scormSessie(api: ScormApi, klaar: () => boolean, nu: () => number = Date.now) {
  const begin = nu();
  let open = api.LMSInitialize('') === 'true', afgerond = false;
  const zet = (veld: (typeof MAG_MELDEN)[number], waarde: string) => api.LMSSetValue(veld, waarde);
  if (open) {
    const st = api.LMSGetValue('cmi.core.lesson_status');
    afgerond = st === 'completed' || st === 'passed';
    if (!afgerond) { zet('cmi.core.lesson_status', 'incomplete'); api.LMSCommit(''); }
  }
  return {
    get open() { return open; },
    get afgerond() { return afgerond; },
    /** Kijk of het onderdeel nu af is. Alleen de eerste keer gaat er iets naar het LMS. */
    kijk(): void {
      if (!open || afgerond || !klaar()) return;
      afgerond = true; zet('cmi.core.lesson_status', 'completed'); api.LMSCommit('');
    },
    /** Sluit het bezoek: tijd doorgeven en afmelden. */
    sluit(): void {
      if (!open) return;
      this.kijk();
      zet('cmi.core.session_time', scormTijd(nu() - begin));
      zet('cmi.core.exit', afgerond ? '' : 'suspend');
      api.LMSCommit(''); api.LMSFinish(''); open = false;
    },
  };
}
