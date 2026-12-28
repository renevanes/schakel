/**
 * Bezoekers tellen met Cloudflare Web Analytics: zonder cookies, zonder iets op je toestel te bewaren en zonder
 * je te volgen over andere sites. Het telt alleen hoeveel bezoeken er zijn en waarvandaan (land, soort toestel).
 * Het meet niet: zonder token in statistiek-config.json, buiten de echte site (zoals bij het bouwen of testen),
 * zonder internet, als de browser vraagt om niet te volgen, en als je Tel mij niet mee aanzet bij Over Schakel.
 */
import config from './statistiek-config.json' with { type: 'json' };
import { ZONDER_DIENSTEN } from './pakket.ts';

export const STATS_TOKEN: string = (config as { token: string }).token;
const KEY = 'schakel.nietmeten';
/** De echte site en de Android-app (die de site laadt vanaf een eigen adres). */
const HOSTS = ['renevanes.github.io', 'app.schakel.invalid'];

export const statsOn = (): boolean => !!STATS_TOKEN;

export function countMe(): boolean {
  try { return localStorage.getItem(KEY) !== '1'; } catch { return true; }
}

export function setCountMe(on: boolean): void {
  try { if (on) localStorage.removeItem(KEY); else localStorage.setItem(KEY, '1'); } catch { /* geen opslag: dan telt het gewoon */ }
}

/** Mag dit bezoek meetellen? Los van de pagina, zodat de tests het kunnen nalopen. */
export function shouldCount(o: { token: string; host: string; countMe: boolean; gpc?: boolean; dnt?: string | null }): boolean {
  return !!o.token && HOSTS.includes(o.host) && o.countMe && !o.gpc && o.dnt !== '1';
}

export function startStats(): void {
  if (ZONDER_DIENSTEN) return;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (!shouldCount({ token: STATS_TOKEN, host: location.hostname, countMe: countMe(), gpc: nav.globalPrivacyControl, dnt: nav.doNotTrack })) return;
  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.dataset.cfBeacon = JSON.stringify({ token: STATS_TOKEN, spa: true });
  document.head.append(s);
}
