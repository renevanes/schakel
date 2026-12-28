/** De plek van Sams chatknop, als deel van de vrije ruimte tussen kop en menu. */
const KEY = 'schakel.sam-positie';
type Point = { x: number; y: number };
type Bounds = { left: number; top: number; width: number; height: number };
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function readPosition(value: string | null): Point | undefined {
  try {
    const p = JSON.parse(value ?? 'null');
    if (Number.isFinite(p?.x) && Number.isFinite(p?.y)) return { x: clamp(p.x), y: clamp(p.y) };
  } catch { /* met de standaardplek beginnen */ }
  return undefined;
}

export function relativePosition(x: number, y: number, area: Bounds): Point {
  return {
    x: clamp((x - area.left) / Math.max(1, area.width)),
    y: clamp((y - area.top) / Math.max(1, area.height)),
  };
}

export function moveSam(button: HTMLButtonElement): void {
  const head = document.getElementById('head'), dock = document.querySelector<HTMLElement>('.dock');
  const viewport = window.visualViewport;
  let position: Point | undefined;
  try { position = readPosition(localStorage.getItem(KEY)); } catch { /* opslag uit */ }

  function bounds(): Bounds {
    const left = (viewport?.offsetLeft ?? 0) + 6;
    const top = (viewport?.offsetTop ?? 0) + (head?.offsetHeight ?? 0) + 6;
    const right = (viewport?.offsetLeft ?? 0) + (viewport?.width ?? innerWidth) - 6;
    const bottom = (viewport?.offsetTop ?? 0) + (viewport?.height ?? innerHeight) - (dock?.offsetHeight ?? 0) - 6;
    return { left, top, width: Math.max(0, right - left - button.offsetWidth), height: Math.max(0, bottom - top - button.offsetHeight) };
  }

  function place(p: Point | undefined, area = bounds()) {
    button.classList.toggle('sam-moved', !!p);
    if (!p) { button.style.removeProperty('inset'); return; }
    const x = Math.round(area.left + p.x * area.width), y = Math.round(area.top + p.y * area.height);
    button.style.inset = y + 'px auto auto ' + x + 'px';
  }
  function save(p?: Point) {
    position = p;
    place(position);
    try {
      if (p) localStorage.setItem(KEY, JSON.stringify(p));
      else localStorage.removeItem(KEY);
    } catch { /* de plek blijft gelden tot de pagina sluit */ }
  }

  let drag: { id: number; start: Point; left: number; top: number; moved: boolean } | undefined;
  let skipClick = false;
  button.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    const { left, top } = button.getBoundingClientRect();
    button.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, start: { x: e.clientX, y: e.clientY }, left, top, moved: false };
    skipClick = false;
  });
  function move(e: PointerEvent) {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.start.x, dy = e.clientY - drag.start.y;
    if (!drag.moved && Math.hypot(dx, dy) < 7) return;
    drag.moved = true;
    const area = bounds();
    const p = relativePosition(drag.left + dx, drag.top + dy, area);
    place(p, area);
    return p;
  }
  button.addEventListener('pointermove', move);
  button.addEventListener('pointerup', (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const p = move(e);
    drag = undefined;
    // Na slepen laten sommige mobiele browsers de eerstvolgende klik weg.
    // Handel de tik zelf af en voorkom een tweede klik vanuit touchend.
    if (!p) {
      if (e.pointerType === 'touch') button.click();
      return;
    }
    skipClick = true;
    // Laat los in de rechterbenedenhoek om de oorspronkelijke plek terug te krijgen.
    const menu = dock?.getBoundingClientRect();
    save(menu && e.clientY >= menu.top && e.clientX >= menu.right - 54 ? undefined : p);
  });
  function cancel(e: PointerEvent) {
    if (drag?.id !== e.pointerId) return;
    drag = undefined;
    place(position);
  }
  button.addEventListener('pointercancel', cancel);
  button.addEventListener('lostpointercapture', cancel);
  button.addEventListener('touchend', (e) => {
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  // Een browser kan na slepen alsnog een klik sturen. Toetsenbordklikken blijven werken.
  button.addEventListener('click', (e) => {
    if (skipClick && e.detail > 0) { e.preventDefault(); e.stopPropagation(); }
    skipClick = false;
  }, true);
  button.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || drag) return;
    if (e.key === 'Home') { e.preventDefault(); save(); return; }
    const delta = { ArrowUp: [0, -24], ArrowDown: [0, 24], ArrowLeft: [-24, 0], ArrowRight: [24, 0] }[e.key];
    if (!delta) return;
    e.preventDefault();
    const { left, top } = button.getBoundingClientRect();
    save(relativePosition(left + delta[0], top + delta[1], bounds()));
  });

  // Draai het scherm of open de chat en sluit hem weer, ook met het toetsenbord in beeld.
  const fit = () => { if (!drag && position && button.offsetWidth) place(position); };
  const observer = new ResizeObserver(fit);
  for (const el of [button, head, dock]) if (el) observer.observe(el);
  window.addEventListener('resize', fit);
  viewport?.addEventListener('resize', fit);
  viewport?.addEventListener('scroll', fit);
  fit();
}
