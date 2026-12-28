import { DISPLAY_CHOICES } from './display-settings.ts';
/**
 * De vier uiterlijken van Sam (keuze Rene, 14 dec 2026: modern, niet nerdy, en iedereen kiest zelf).
 * Elk portret krijgt eigen id's, omdat Sam vaak twee keer tegelijk in beeld staat (chatkop en ronde knop):
 * met dezelfde id zou een verborgen kopie de kleurverloop van de zichtbare wegnemen.
 * Elk portret beweegt heel rustig (Rene, 22 dec 2026) en heeft daarvoor dezelfde delen:
 * sam-lijf (zweeft of wiegt), sam-blik (kijkt opzij), sam-ogen (knipperen) en sam-mond (lacht af en toe). De beweging staat in sam.css.
 */


/** 1 · Bol: een zachte kleurenbol met twee ogen. Modern, als een AI-assistent. */
function bol(id: string): string {
  return `<svg class="sam-portrait sam-bol" viewBox="0 0 72 72" aria-hidden="true" focusable="false"><defs><clipPath id="${id}c"><circle cx="36" cy="36" r="34"/></clipPath>` +
    `<radialGradient id="${id}a" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9ff0ff"/><stop offset=".45" stop-color="#3fa9d6"/><stop offset="1" stop-color="#5b4fd8"/></radialGradient>` +
    `<radialGradient id="${id}h" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffc233" stop-opacity=".9"/><stop offset="1" stop-color="#ffc233" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="${id}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16314a"/><stop offset="1" stop-color="#0c1a26"/></linearGradient></defs>` +
    `<g clip-path="url(#${id}c)"><circle cx="36" cy="36" r="34" fill="url(#${id}bg)"/>` +
    `<circle class="sam-gloed" cx="50" cy="52" r="22" fill="url(#${id}h)" opacity=".7"/>` +
    `<g class="sam-lijf"><circle cx="36" cy="37" r="22" fill="url(#${id}a)"/>` +
    `<ellipse cx="29" cy="27" rx="7" ry="4.5" fill="#fff" opacity=".35" transform="rotate(-25 29 27)"/>` +
    `<g class="sam-blik"><g class="sam-ogen" fill="#fff"><rect x="28" y="32" width="4.4" height="8" rx="2.2"/><rect x="39.6" y="32" width="4.4" height="8" rx="2.2"/></g></g>` +
    `<path class="sam-mond" d="M31.5 44.5q4.5 3.4 9 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g></g></svg>`;
}

/** 2 · Hoodie: een gewone, moderne maker. Vlak getekend, geen bril. */
function hoodie(id: string): string {
  const skin = '#c98e6b', shade = '#b07656', hair = '#1d1716';
  return `<svg class="sam-portrait sam-hoodie" viewBox="0 0 72 72" aria-hidden="true" focusable="false"><defs><clipPath id="${id}c"><circle cx="36" cy="36" r="34"/></clipPath></defs>` +
    `<g clip-path="url(#${id}c)"><circle cx="36" cy="36" r="34" fill="#cdeaf2"/><circle cx="60" cy="58" r="22" fill="#a6d8e6"/>` +
    `<g transform="translate(36 62)"><g class="sam-romp"><path d="M-24 12q0-17 13-21 5 4 11 4t11-4q13 4 13 21z" fill="#ff7a59"/>` +
    `<path d="M-11-9q11 9 22 0" fill="none" stroke="#e85f3e" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M-4-4v9M4-4v9" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><circle cx="-4" cy="5.5" r="1.1" fill="#fff"/><circle cx="4" cy="5.5" r="1.1" fill="#fff"/></g></g>` +
    `<g transform="translate(36 32)"><path fill="${skin}" d="M-5 10h10v9H-5z"/><path fill="${shade}" d="M-5 11h10v3q-5 2-10 0z"/><g class="sam-lijf">` +
    `<ellipse cx="-11" cy="0" rx="2.2" ry="3.2" fill="${skin}"/><ellipse cx="11" cy="0" rx="2.2" ry="3.2" fill="${skin}"/>` +
    `<path fill="${skin}" d="M-10.5-5Q-10.5-17 0-17q10.5 0 10.5 12v5q-1 8-4.5 12-3 3-6 3t-6-3q-3.5-4-4.5-12Z"/>` +
    `<path fill="${hair}" d="M-11-1q-2-9 1-13 4-6 11-6 9 0 11 7 1 4-1 9-1-6-4-8-6 1-12 0-4 2-6 11z"/>` +
    `<path fill="${hair}" d="M-6-15q8-6 17 1-7-1-17-1z"/>` +
    `<path d="M-7-5.5q2-1 4-.2M3.2-5.7q2-.8 4 .2" stroke="${hair}" stroke-width="1.4" fill="none" stroke-linecap="round"/>` +
    `<g class="sam-blik"><g class="sam-ogen" fill="${hair}"><circle cx="-5" cy="-1.6" r="1.2"/><circle cx="5" cy="-1.6" r="1.2"/></g></g>` +
    `<path d="M0 0q-.6 2.6.6 3.4" stroke="${shade}" stroke-width="1" fill="none" stroke-linecap="round"/>` +
    `<path class="sam-mond" d="M-3.4 6q3.4 2.8 6.8 0" stroke="#6e2f25" stroke-width="1.4" fill="none" stroke-linecap="round"/>` +
    `<circle cx="11.6" cy="2" r="1.4" fill="#fff"/></g></g></g></svg>`;
}

/** 3 · Lichtje: Sam als een warm gloeiend lampje (LED) met twee pootjes. */
function lichtje(id: string): string {
  return `<svg class="sam-portrait sam-lichtje" viewBox="0 0 72 72" aria-hidden="true" focusable="false"><defs><clipPath id="${id}c"><circle cx="36" cy="36" r="34"/></clipPath>` +
    `<radialGradient id="${id}g" cx=".5" cy=".42" r=".5"><stop offset="0" stop-color="#ffd54a" stop-opacity=".85"/><stop offset="1" stop-color="#ffc233" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="${id}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a3"/><stop offset=".6" stop-color="#ffc233"/><stop offset="1" stop-color="#f29a16"/></linearGradient></defs>` +
    `<g clip-path="url(#${id}c)"><circle cx="36" cy="36" r="34" fill="#132331"/>` +
    `<circle class="sam-gloed" cx="36" cy="30" r="30" fill="url(#${id}g)"/>` +
    `<path d="M31 54v18M41 54v12h4v6" stroke="#b9c4cc" stroke-width="2.4" fill="none" stroke-linejoin="round"/>` +
    `<g class="sam-lijf"><path d="M21 52V33a15 15 0 0 1 30 0v19z" fill="url(#${id}d)"/><rect x="18.5" y="50" width="35" height="5" rx="2" fill="#f29a16"/>` +
    `<path d="M26 26q2-6 8-7.5" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".75"/>` +
    `<g class="sam-blik"><g class="sam-ogen" fill="#4a2a06"><rect x="29" y="31" width="3.6" height="6" rx="1.8"/><rect x="39.4" y="31" width="3.6" height="6" rx="1.8"/></g></g>` +
    `<path class="sam-mond" d="M32.5 41.5q3.5 2.8 7 0" stroke="#4a2a06" stroke-width="1.8" fill="none" stroke-linecap="round"/></g></g></svg>`;
}

/** 4 · Schermpje: een strak, rond scherm met een gezicht van pixels. */
function scherm(id: string): string {
  return `<svg class="sam-portrait sam-scherm" viewBox="0 0 72 72" aria-hidden="true" focusable="false"><defs><clipPath id="${id}c"><circle cx="36" cy="36" r="34"/></clipPath>` +
    `<linearGradient id="${id}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#56b9d6"/><stop offset="1" stop-color="#0d5c75"/></linearGradient></defs>` +
    `<g clip-path="url(#${id}c)"><circle cx="36" cy="36" r="34" fill="url(#${id}bg)"/>` +
    `<path d="M31 52h10l2 7H29z" fill="#e9eff4"/><rect x="24" y="59" width="24" height="4" rx="2" fill="#e9eff4"/>` +
    `<g class="sam-lijf"><rect x="15" y="17" width="42" height="36" rx="12" fill="#0f151b"/><rect x="15" y="17" width="42" height="36" rx="12" fill="none" stroke="#e9eff4" stroke-width="2.4"/>` +
        `<g class="sam-blik"><g class="sam-ogen" fill="#7dffb0"><rect x="25" y="27" width="5" height="9" rx="1"/><rect x="42" y="27" width="5" height="9" rx="1"/></g></g>` +
    `<g class="sam-mond" fill="#7dffb0"><rect x="27" y="40" width="3.5" height="3.5" rx=".6"/><rect x="30.5" y="43.5" width="11" height="3.5" rx=".6"/><rect x="41.5" y="40" width="3.5" height="3.5" rx=".6"/></g>` +
    `<circle class="sam-gloed" cx="50" cy="23" r="1.6" fill="#ffc233"/></g></g></svg>`;
}

export type SamLook = typeof DISPLAY_CHOICES.sam[number];
const ART: Record<SamLook, (id: string) => string> = { bol, hoodie, lichtje, scherm };
let seq = 0;
export function samAvatar(look: SamLook): string { return ART[look]('sam' + (seq++)); }
