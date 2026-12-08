/** Markeer alleen wat echt veranderde. Een nieuw scherm of een overgetekend bord speelt niets af. */
export type MotionSnapshot = Map<string, string>;
const items = (root: ParentNode) => [...root.querySelectorAll<HTMLElement | SVGElement>('[data-motion][data-motion-value]')];
export const motionSnapshot = (root: ParentNode): MotionSnapshot =>
  new Map(items(root).map(el => [el.dataset.motion!, el.dataset.motionValue!]));

export function highlightMotion(root: ParentNode, before: MotionSnapshot): void {
  for (const el of items(root)) {
    const key = el.dataset.motion!, value = el.dataset.motionValue!;
    if (before.has(key) && before.get(key) !== value) el.setAttribute('data-motion-changed', '');
  }
}

/** Alleen getallen en interne sleutels gaan door deze helper. */
export const motionMark = (key: string, value: number | boolean) =>
  ' data-motion="' + key + '" data-motion-value="' + Number(value) + '"';
