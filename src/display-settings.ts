/** Browserbrede leesvoorkeuren, los van je bouwprofiel en voortgang. */
export const DISPLAY_KEY = 'schakel.weergave';
export const DISPLAY_CHOICES = {
  theme: ['system', 'light', 'dark'],
  contrast: ['normal', 'more'],
  size: ['normal', 'large', 'largest'],
  font: ['standard', 'clear'],
  motion: ['system', 'reduce'],
  /** Hoe Sam eruitziet: iedereen kiest zelf (keuze Rene, 14 dec 2026). */
  sam: ['bol', 'hoodie', 'lichtje', 'scherm'],
} as const;
export type DisplaySetting = keyof typeof DISPLAY_CHOICES;
export type DisplaySettings = { [K in DisplaySetting]: typeof DISPLAY_CHOICES[K][number] };
export const DEFAULT_DISPLAY: Readonly<DisplaySettings> = {
  theme: 'system', contrast: 'normal', size: 'normal', font: 'standard', motion: 'system', sam: 'bol',
};

export function cleanDisplay(value: unknown): DisplaySettings {
  const clean = { ...DEFAULT_DISPLAY };
  if (value === null || typeof value !== 'object') return clean;
  for (const key of Object.keys(DISPLAY_CHOICES) as DisplaySetting[]) {
    const next = (value as Record<string, unknown>)[key];
    if ((DISPLAY_CHOICES[key] as readonly unknown[]).includes(next))
      (clean as Record<DisplaySetting, unknown>)[key] = next;
  }
  return clean;
}

function readDisplay(): DisplaySettings {
  try { return cleanDisplay(JSON.parse(localStorage.getItem(DISPLAY_KEY) ?? 'null')); }
  catch { return { ...DEFAULT_DISPLAY }; }
}

let display = readDisplay();
export function getDisplay(): Readonly<DisplaySettings> { return display; }

export function applyDisplay(root: HTMLElement = document.documentElement): void {
  if (display.theme === 'system') delete root.dataset.theme;
  else root.dataset.theme = display.theme;
  root.dataset.contrast = display.contrast;
  root.dataset.textSize = display.size;
  root.dataset.readingFont = display.font;
  root.dataset.motion = display.motion;
}

export function saveDisplay(value: unknown): void {
  display = cleanDisplay(value);
  applyDisplay();
  try { localStorage.setItem(DISPLAY_KEY, JSON.stringify(display)); } catch { /* voor dit bezoek werkt de keuze ook */ }
}

export function reducedMotion(): boolean {
  return display.motion === 'reduce' || (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
}
