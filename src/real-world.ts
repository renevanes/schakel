/**
 * Tekeningen van apparaten uit het dagelijks leven, voor het kaartje In het echt.
 * Eenvoudige lijntekeningen in de kleuren van Schakel; het lichtje (class="glow") laat zien wat jouw schakeling doet.
 */
import { realWorld } from './content/echt.ts';
import type { Lesson } from './content/types.ts';
import { lang, t } from './i18n.ts';

const D: Record<string, string> = {
  pcb: '<rect x="6" y="10" width="36" height="28" rx="3" class="fill"/><path d="M12 18h10v8h8M12 32h6v-6M36 16v8h-6M36 32h-8"/><rect x="20" y="14" width="8" height="6" class="dark"/><circle cx="12" cy="18" r="2" class="glow"/><circle cx="36" cy="32" r="2"/>',
  flashlight: '<path d="M8 20h18v8H8z" class="fill"/><path d="M26 18l8-5v22l-8-5z"/><path d="M34 13v22"/><path d="M38 18l5-3M39 24h5M38 30l5 3" class="beam"/><rect x="14" y="21" width="4" height="6" class="dark"/>',
  doorbell: '<rect x="15" y="6" width="18" height="36" rx="5" class="fill"/><circle cx="24" cy="30" r="5" class="glow"/><path d="M19 13h10M19 17h10"/>',
  phone: '<rect x="14" y="4" width="20" height="40" rx="4" class="fill"/><rect x="17" y="9" width="14" height="26" class="dark"/><path d="M22 39h4"/><path d="M20 14h3v3h-3zM25 20h3v3h-3zM20 26h3v3h-3z" class="glow"/>',
  streetlamp: '<path d="M18 44V12a6 6 0 0 1 6-6h8"/><path d="M28 6h10l-2 6h-6z" class="fill"/><path d="M33 14v4M29 15l-2 3M37 15l2 3" class="beam"/><path d="M12 44h12"/><circle cx="8" cy="10" r="4" class="dark"/>',
  house: '<path d="M6 22L24 8l18 14v20H6z" class="fill"/><rect x="21" y="30" width="7" height="12"/><rect x="11" y="26" width="7" height="6"/><rect x="31" y="26" width="7" height="6"/><circle cx="36" cy="14" r="3" class="glow"/>',
  safe: '<rect x="7" y="8" width="34" height="32" rx="3" class="fill"/><circle cx="21" cy="24" r="7"/><path d="M21 17v3M21 28v3M14 24h3M25 24h3"/><path d="M33 18v4M33 26v4" stroke-width="3"/><circle cx="35" cy="13" r="2" class="glow"/>',
  stairs: '<path d="M6 42h8v-8h8v-8h8v-8h8v-8h4" class="fill-line"/><rect x="8" y="30" width="4" height="6" rx="1"/><rect x="36" y="4" width="4" height="6" rx="1"/><path d="M24 6v4"/><circle cx="24" cy="13" r="3" class="glow"/>',
  qr: '<rect x="6" y="6" width="36" height="36" rx="2" class="fill"/><path d="M10 10h8v8h-8zM30 10h8v8h-8zM10 30h8v8h-8z" class="dark"/><path d="M22 10h4v4h-4zM22 18h4v4h-4zM30 22h4v4h-4zM22 30h4v4h-4zM34 34h4v4h-4zM26 26h4v4h-4z" class="dark"/>',
  calculator: '<rect x="10" y="4" width="28" height="40" rx="4" class="fill"/><rect x="14" y="8" width="20" height="9" class="dark"/><path d="M27 12.5h4" class="glow-line"/><path d="M16 23h3M23 23h3M30 23h3M16 29h3M23 29h3M30 29h3M16 35h3M23 35h3M30 35h3" stroke-width="3"/>',
  paper: '<path d="M10 4h22l6 6v34H10z" class="fill"/><text x="30" y="19" class="num">27</text><text x="30" y="27" class="num">+15</text><path d="M16 30h18"/><text x="30" y="39" class="num">42</text><text x="17" y="14" class="num glow-text">1</text>',
  alarmclock: '<rect x="6" y="12" width="36" height="24" rx="5" class="fill"/><rect x="10" y="16" width="28" height="16" rx="2" class="dark"/><text x="24" y="29" class="seg">7:30</text><path d="M12 36l-3 5M36 36l3 5"/>',
  power: '<rect x="8" y="16" width="32" height="22" rx="3" class="fill"/><path d="M14 16V8h20v8"/><circle cx="33" cy="27" r="5"/><path d="M33 23v4"/><circle cx="16" cy="27" r="2" class="glow"/>',
  bikelight: '<rect x="14" y="8" width="20" height="32" rx="8" class="fill"/><circle cx="24" cy="20" r="6" class="glow"/><path d="M8 14l-3-2M8 20H4M8 26l-3 2M40 14l3-2M40 20h4M40 26l3 2" class="beam"/><path d="M20 34h8"/>',
  ram: '<rect x="4" y="14" width="40" height="16" rx="2" class="fill"/><path d="M8 30v4M12 30v4M16 30v4M20 30v4M28 30v4M32 30v4M36 30v4M40 30v4"/><rect x="8" y="18" width="7" height="8" class="dark"/><rect x="18" y="18" width="7" height="8" class="dark"/><rect x="28" y="18" width="7" height="8" class="dark"/><circle cx="40" cy="18" r="1.5" class="glow"/>',
  scoreboard: '<rect x="4" y="8" width="40" height="28" rx="3" class="fill"/><rect x="8" y="14" width="14" height="16" class="dark"/><rect x="26" y="14" width="14" height="16" class="dark"/><text x="15" y="27" class="seg">3</text><text x="33" y="27" class="seg">1</text><path d="M14 36v6M34 36v6"/>',
  cpu: '<rect x="12" y="12" width="24" height="24" rx="2" class="dark"/><rect x="18" y="18" width="12" height="12" class="fill"/><path d="M17 12V6M24 12V6M31 12V6M17 36v6M24 36v6M31 36v6M12 17H6M12 24H6M12 31H6M36 17h6M36 24h6M36 31h6"/><circle cx="24" cy="24" r="2" class="glow"/>',
  laptop: '<rect x="9" y="8" width="30" height="21" rx="2" class="fill"/><rect x="12" y="11" width="24" height="15" class="dark"/><path d="M4 33h40l-3 5H7z"/><path d="M15 15h6M15 19h10M15 23h4" class="glow-line"/>',
  washer: '<rect x="8" y="4" width="32" height="40" rx="3" class="fill"/><path d="M8 12h32"/><circle cx="24" cy="28" r="10"/><circle cx="24" cy="28" r="6" class="dark"/><circle cx="14" cy="8" r="1.5" class="glow"/><circle cx="19" cy="8" r="1.5"/><circle cx="34" cy="8" r="2"/>',
  fridge: '<rect x="10" y="4" width="28" height="40" rx="3" class="fill"/><path d="M10 18h28M33 9v5M33 23v8"/><rect x="11" y="20" width="4" height="4" class="dark"/><circle cx="24" cy="10" r="2"/>',
  stop: '<rect x="8" y="22" width="32" height="20" rx="3" class="fill"/><path d="M14 22a10 10 0 0 1 20 0" class="danger"/><path d="M24 28v8M20 32h8" /><circle cx="36" cy="10" r="3" class="glow"/>',
  chip: '<rect x="12" y="8" width="24" height="32" rx="2" class="dark"/><path d="M12 14H6M12 20H6M12 26H6M12 32H6M36 14h6M36 20h6M36 26h6M36 32h6"/><path d="M21 8a3 3 0 0 0 6 0" class="fill"/><circle cx="24" cy="24" r="3" class="glow"/>',
};

/** Het kaartje In het echt: een tekening en één zin over waar je deze schakeling tegenkomt. */
export function realWorldCard(L: Lesson): string {
  const r = realWorld[L.slug];
  if (!r) return '';
  return '<figure class="real"><svg viewBox="0 0 48 48" aria-hidden="true">' + (D[r.icon] ?? '') + '</svg><figcaption><b>' + t('In het echt') + '</b>' + (lang === 'en' ? r.en : r.nl) + '</figcaption></figure>';
}

export const REAL_ICONS = Object.keys(D);

/** Alleen de tekening, voor het leerpad. */
export function realWorldIcon(slug: string): string {
  const r = realWorld[slug];
  return r ? '<svg class="real-ico" viewBox="0 0 48 48" aria-hidden="true">' + (D[r.icon] ?? '') + '</svg>' : '';
}
