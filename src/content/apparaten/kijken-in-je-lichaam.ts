/**
 * Hoe apparaten werken, deel Kijken in je lichaam (29-15, plan verdieping 18 dec 2026): de röntgenfoto, de echo,
 * de MRI-scanner, je hartslag meten en het gehoorapparaat. Hoe de apparaten werken, niet wat een arts ermee besluit.
 * De proefjes staan in apparaten.ts, de tekeningen in lesson-art-lichaam.ts.
 */
import type { Words } from '../pc-lessen.ts';

/* ---------- De gegevens van de proefjes ---------- */
/** Wat houdt röntgenstraling tegen (wit op de foto) en wat laat het door (donker)? */
export const RONTGEN_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Bot', 'Bone'], yes: true },
  { what: ['Huid', 'Skin'], yes: false },
  { what: ['Een metalen schroef in een gebroken been', 'A metal screw in a broken leg'], yes: true },
  { what: ['De lucht in je longen', 'The air in your lungs'], yes: false },
  { what: ['Een loden schort', 'An apron with lead in it'], yes: true },
  { what: ['Spieren', 'Muscles'], yes: false },
];
/** De echo: geluid gaat 1540 meter per seconde door je lichaam, dus 1,54 millimeter per microseconde, heen en terug. */
export const ECHO_MM_PER_US = 1.54;
export const LICHAAM_ECHO_RONDES = [26, 65, 130, 13];
export const LICHAAM_ECHO_KEUZES = [10, 20, 50, 100];
export const echoDiepteMm = (us: number): number => Math.round((us * ECHO_MM_PER_US) / 2);
/** De MRI-scanner: van magneet tot beeld. */
export const MRI_STAPPEN: Words[] = [
  ['Je ligt in een heel sterke magneet', 'You lie inside a very strong magnet'],
  ['De waterstofkernen in je lichaam richten zich naar het magneetveld', 'The hydrogen nuclei in your body line up with the magnetic field'],
  ['Een korte radiopuls duwt ze uit hun stand', 'A short radio pulse pushes them out of position'],
  ['De puls stopt en de kernen zenden een zwak radiosignaal terug', 'The pulse stops and the nuclei send a weak radio signal back'],
  ['Spoelen rond je lichaam vangen het signaal op', 'Coils around your body pick up the signal'],
  ['De computer rekent er een plak van je lichaam uit', 'The computer works out a slice of your body from it'],
];
export const MRI_START = [2, 0, 4, 1, 5, 3];
/** Hartslag uit de tijd tussen twee pieken: slagen per minuut = 60 / seconden. */
export const HART_RONDES = [0.8, 0.5, 1.0, 0.6];
export const HART_KEUZES = [60, 75, 100, 120];
export const slagenPerMinuut = (s: number): number => Math.round(60 / s);
/** Wat doet een gehoorapparaat? */
export const GEHOOR_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Zachte hoge tonen harder maken', 'Making soft high tones louder'], yes: true },
  { what: ['Harde geluiden nog harder maken', 'Making loud sounds even louder'], yes: false },
  { what: ['Ruis en geroezemoes zachter maken', 'Making noise and background chatter softer'], yes: true },
  { what: ['Luisteren naar wie vóór je praat', 'Listening to whoever speaks in front of you'], yes: true },
  { what: ['Het oor zelf weer beter maken', 'Making the ear itself better again'], yes: false },
  { what: ['Het geluid van de tv rechtstreeks ontvangen', 'Receiving the sound of the TV directly'], yes: true },
];

