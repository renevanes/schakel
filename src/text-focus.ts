/** Een aanraakscherm kan ook een muis hebben. Het toetsenbord blijft dicht tot de gebruiker zelf tikt. */
export function mayFocusTextField(maxTouchPoints: number, coarsePointer: boolean): boolean {
  return maxTouchPoints === 0 && !coarsePointer;
}

function mayFocusHere(): boolean {
  return mayFocusTextField(navigator.maxTouchPoints ?? 0, window.matchMedia('(any-pointer: coarse)').matches);
}

export function textFocusTarget(field: HTMLElement | null, fallback?: HTMLElement | null): HTMLElement | null {
  if (mayFocusHere()) return field;
  if (fallback) fallback.tabIndex = -1;
  return fallback ?? null;
}

export function focusTextField(field: HTMLElement | null, fallback?: HTMLElement | null): void {
  textFocusTarget(field, fallback)?.focus({ preventScroll: true });
}

export function selectTextField(field: HTMLInputElement | HTMLTextAreaElement): boolean {
  if (!mayFocusHere()) return false;
  field.select();
  return true;
}
