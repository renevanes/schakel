/** De knop Zet op mijn bordje en wat hij laat zien. De verbinding zelf staat in board-serial.ts. */
import { FlashProblem, flash, pickPort, serialSupported, type BoardKind } from './board-serial.ts';
import { icon } from './icons.ts';
import { t } from './i18n.ts';

const inApp = (): boolean => !!(window as unknown as { SchakelApp?: unknown }).SchakelApp;
export const canFlash = (): boolean => serialSupported() && !inApp();

/** Een korte uitleg als kopiëren hier de enige manier is. Staat boven de rij knoppen. */
export const flashNote = (): string => (canFlash() ? '' : '<p class="note">' + t('Met Chrome of Edge op een computer kun je de code ook met één klik op je bordje zetten. Hier kopieer je hem.') + '</p>');
/** De knop Zet op mijn bordje, of niets als deze browser het niet kan. */
export function flashButton(kind: BoardKind): string {
  if (!canFlash()) return '';
  return '<button type="button" class="btn primary" data-flash="' + kind + '">' + icon('send') + t('Zet op mijn bordje') + '</button>';
}

/** Wat er misging met het bordje, in gewone woorden. */
export function problem(e: unknown, kind: BoardKind): string {
  const code = e instanceof FlashProblem ? e.code : 'verbinding';
  if (code === 'geen-keuze') return t('Er is geen bordje gekozen. Sluit het aan met een USB-kabel en kies het in de lijst.');
  if (code === 'geen-micropython' && kind === 'esp32') return t('Het bordje antwoordt niet. Staat MicroPython er al op? Zet het er één keer op met Thonny: kies rechtsonder MicroPython (ESP32) en Install or update MicroPython. Of kopieer de code.');
  if (code === 'geen-micropython') return kind === 'pico'
    ? t('Het bordje antwoordt niet. Staat MicroPython er al op? Zet het er één keer op met Thonny: houd de knop BOOTSEL ingedrukt terwijl je de kabel insteekt. Of kopieer de code.')
    : t('Het bordje antwoordt niet. Zet één keer een Python-programma op je micro:bit met de Python-editor, daarna werkt deze knop. Of kopieer de code.');
  if (code === 'fout-in-code') return t('Het bordje meldt een fout: ') + (e as FlashProblem).detail;
  return t('De verbinding met het bordje lukte niet. Is het nog met een ander programma verbonden, zoals de Python-editor of Thonny? Sluit dat en probeer het opnieuw.');
}

/** Zet de code op het bordje en laat zien hoe het gaat, in een regel onder de knop. */
export async function runFlash(button: HTMLButtonElement, code: string): Promise<void> {
  const kind = button.dataset.flash as BoardKind;
  let say = button.parentElement!.parentElement!.querySelector<HTMLElement>('.flash-say');
  if (!say) { say = document.createElement('p'); say.className = 'say flash-say'; say.setAttribute('aria-live', 'polite'); button.parentElement!.after(say); }
  button.disabled = true;
  try {
    const port = await pickPort(kind);
    say.textContent = t('Verbinden met je bordje…');
    await flash(port, code, (n, total) => { say!.textContent = t('Bezig met overzetten: ') + Math.round((n / total) * 100) + '%'; }, 4000, kind === 'esp32' ? 1500 : 0);
    say.textContent = t('Klaar! Je programma staat op je bordje en start vanzelf.');
  } catch (e) {
    say.textContent = problem(e, kind);
  } finally { button.disabled = false; }
}
