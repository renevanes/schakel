/**
 * Schakel-account: praten met de server en de voortgang synchroniseren.
 * Een account is er voor een ouder of begeleider; kinderen zijn bouwers eronder. Alles werkt ook zonder account.
 * Zonder serveradres in buddy-config.json bestaat het account niet en verandert er niets aan de site.
 */
import config from './buddy-config.json' with { type: 'json' };
import { ZONDER_DIENSTEN } from './pakket.ts';
import { accountState, setAccountState, type AccountState, type Profile } from './profiles.ts';
import { afterSave, exportCode, importCode, loadProfile } from './shared.ts';

const base = config.url.replace(/\/$/, '');
export const accountsOn = !ZONDER_DIENSTEN && Boolean(base);

export class AccountError extends Error {
  public code: string;
  public status: number;
  constructor(code: string, status: number) { super(code); this.code = code; this.status = status; }
}

export const api = <T = Record<string, unknown>>(method: string, path: string, body?: unknown, token = accountState()?.token): Promise<T> =>
  request<T>(method, '/account' + path, body, token);

/** Een verzoek aan de server van Schakel, met de sessie van dit toestel als die er is. */
export async function request<T = Record<string, unknown>>(method: string, path: string, body?: unknown, token = accountState()?.token): Promise<T> {
  const res = await fetch(base + path, {
    method, cache: 'no-store',
    headers: { ...(body === undefined ? {} : { 'Content-Type': 'application/json' }), ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({})) as T & { fout?: string };
  /* Is de sessie verlopen of het account weg, dan log je op dit toestel uit. De voortgang blijft hier staan. */
  if (res.status === 401 && token && path !== '/account/wachtwoord') forget();
  if (!res.ok) throw new AccountError(data.fout ?? 'fout', res.status);
  return data;
}

export interface Builder { id: string; bijnaam: string; bijgewerkt?: number }

export type Age = '16+' | 'jonger';
interface Signed { token: string; naam: string; eigen?: Builder | null }
/** Na inloggen bouw je meteen als jezelf, zodat je voortgang vanzelf meegaat. carry: neem mee wat nu op dit toestel staat. */
async function signedIn(r: Signed, carry: boolean): Promise<void> {
  setAccountState({ token: r.token, rol: 'ouder', naam: r.naam });
  if (r.eigen) await useBuilder({ id: r.eigen.id, name: r.eigen.bijnaam }, carry);
}
export async function register(naam: string, wachtwoord: string, leeftijd: Age, toestemming: boolean, carry = true): Promise<string> {
  const r = await api<Signed & { herstelcode: string }>('POST', '/registreren', { naam, wachtwoord, leeftijd, toestemming }, '');
  await signedIn(r, carry);
  return r.herstelcode;
}
export async function login(naam: string, wachtwoord: string, carry = true): Promise<void> {
  await signedIn(await api<Signed>('POST', '/inloggen', { naam, wachtwoord }, ''), carry);
}
export async function recover(naam: string, herstelcode: string, wachtwoord: string, carry = true): Promise<string> {
  const r = await api<Signed & { herstelcode: string }>('POST', '/herstellen', { naam, herstelcode, wachtwoord }, '');
  await signedIn(r, carry);
  return r.herstelcode;
}
/** Een lid logt in met de inlogcode die de eigenaar van het account maakte, en bouwt dan meteen als zichzelf. */
export async function childLogin(code: string, carry: boolean): Promise<void> {
  const r = await api<{ token: string; bouwer: Builder }>('POST', '/kindcode', { code }, '');
  setAccountState({ token: r.token, rol: 'bouwer' });
  await useBuilder({ id: r.bouwer.id, name: r.bouwer.bijnaam }, carry);
}
export const me = () => api<{ rol: 'ouder' | 'bouwer'; naam?: string; eigen?: string | null; bouwers: Builder[] }>('GET', '/ik');
export const addBuilder = (bijnaam: string) => api<Builder & { code: string }>('POST', '/bouwers', { bijnaam });
export const newCode = (id: string) => api<{ code: string }>('POST', '/bouwers/' + id + '/code');
export const removeBuilder = (id: string) => api('DELETE', '/bouwers/' + id);
export const changePassword = (oud: string, nieuw: string) => api('POST', '/wachtwoord', { oud, nieuw });
export const download = () => api('GET', '/gegevens');

/** Wie bouwt er op dit toestel? Met carry neemt de bouwer de voortgang mee die nu op het scherm staat. */
export async function useBuilder(b: Profile | undefined, carry = false): Promise<void> {
  const s = accountState();
  if (!s) return;
  const code = carry ? exportCode() : '';
  setAccountState({ ...s, bouwer: b });
  loadProfile();
  if (code) importCode(code);
  if (b) await sync();
}

function forget(): void {
  const s = accountState();
  if (s) setAccountState(null);
}

/** Uitloggen. De voortgang van de bouwer gaat eerst nog naar de server en blijft daarna niet op dit toestel achter. */
export async function logout(): Promise<void> {
  const s = accountState();
  if (!s) return;
  await sync().catch(() => { /* offline: dan blijft het hier staan */ });
  await api('POST', '/uitloggen').catch(() => { /* de server ruimt de sessie later zelf op */ });
  if (s.bouwer && !pending) for (const key of Object.keys(localStorage)) if (key.endsWith('.acc.' + s.bouwer.id)) localStorage.removeItem(key);
  setAccountState(null);
  loadProfile();
}

/** Account weghalen: alles op de server gaat weg. Wat op dit toestel staat, blijft bij de gast. */
export async function deleteAccount(): Promise<void> {
  await api('DELETE', '/');
  setAccountState(null);
  loadProfile();
}

/* ---------- Synchroniseren ---------- */

let pending = false, busy: Promise<boolean> | null = null, timer: ReturnType<typeof setTimeout> | undefined;
export const syncState = { last: 0, error: '' };

/**
 * Haalt de voortgang van de server, voegt die samen met wat hier staat (er gaat niets verloren) en zet het resultaat terug.
 * Geeft true als er iets van de server bij kwam.
 */
export function sync(): Promise<boolean> {
  busy ??= (async () => {
    let changed = false;
    try {
      const s = accountState();
      if (!s?.bouwer || !accountsOn) return false;
      const path = '/bouwers/' + s.bouwer.id + '/voortgang';
      for (let tries = 0; tries < 3; tries++) {
        const remote = await api<{ code: string; versie: number }>('GET', path);
        const before = exportCode();
        if (remote.code) { syncing = true; importCode(remote.code); syncing = false; }
        const mine = exportCode();
        changed ||= mine !== before;
        if (mine === remote.code) break;
        try { await api('PUT', path, { code: mine, versie: remote.versie }); break; } catch (e) {
          if (!(e instanceof AccountError && e.status === 409)) throw e;
        }
      }
      pending = false;
      syncState.last = Date.now();
      syncState.error = '';
    } catch (e) {
      pending = true;
      syncState.error = e instanceof AccountError ? e.code : 'offline';
    }
    return changed;
  })().finally(() => { busy = null; });
  return busy;
}
let syncing = false;

/** Start de synchronisatie: na elke wijziging (even wachten), bij het openen en zodra er weer internet is. */
export function startSync(onChange: () => void): void {
  if (!accountsOn) return;
  afterSave.push(() => {
    if (syncing || !accountState()?.bouwer) return;
    pending = true;
    clearTimeout(timer);
    timer = setTimeout(() => void sync(), 3000);
  });
  const run = () => void sync().then((changed) => { if (changed) onChange(); });
  window.addEventListener('online', run);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') run(); else if (pending) void sync(); });
  run();
}

export type { AccountState };
