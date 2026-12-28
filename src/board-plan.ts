import { chipRows, isSip, isWide, terminals, type Circuit, type Hole, type Leds, type Part, type State } from './core.ts';
import { t } from './i18n.ts';
import { chipShort } from './chip-view.ts';

const columns = ['L+', 'L-', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'R+', 'R-'];
/** Elk bord is 260 breed; borden liggen naast elkaar. */
const BOARD_W = 260;
const x = (col: string, board = 1) =>
  (board - 1) * BOARD_W + 18 + columns.indexOf(col) * 16 + ('fghij'.includes(col) || col.startsWith('R') ? 14 : 0);
const y = (row: number) => 18 + 13 * row;
const label = (cx: number, cy: number, text: string, size = 9, fill = '#162432') =>
  '<text x="' +
  cx +
  '" y="' +
  cy +
  '" text-anchor="middle" font-size="' +
  size +
  '" fill="' +
  fill +
  '">' +
  text +
  '</text>';
const colors: Record<string, string> = {
  red: '#b5363a',
  black: '#35414e',
  yellow: '#ad7310',
  green: '#297549',
  blue: '#216da9',
};

/** A plan view from exactly the same holes and step data as the 3D model. */
export class BoardPlan {
  private step = -1;
  private fullView = false;
  private state: State = {};
  private leds: Leds = {};
  private zoom: { x: number; y: number } | null = null;
  private readonly svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  private readonly grid: string;
  private lesson: Circuit;
  constructor(
    el: HTMLElement,
    lesson: Circuit,
  ) {
    this.lesson = lesson;
    this.svg.classList.add('board-plan');
    this.svg.setAttribute('role', 'img');
    this.svg.setAttribute('aria-label', t('Bouwtekening van boven'));
    el.prepend(this.svg);
    const hint = el.querySelector<HTMLElement>('.hint');
    if (hint) hint.textContent = t('Tik op een plek om te vergroten');
    const top = el.querySelector<HTMLElement>('[data-view="top"]');
    if (top) top.textContent = t('Inzoomen');
    this.grid = this.makeGrid();
    this.svg.onclick = (e) => {
      const transform = this.svg.getScreenCTM();
      if (!transform) return;
      const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(transform.inverse());
      this.zoom = { x: point.x, y: point.y };
      this.draw();
    };
  }
  private get boards() {
    return this.lesson.boards ?? 1;
  }
  private makeGrid() {
    const one = this.boardGrid();
    if (this.boards === 1) return one;
    return Array.from({ length: this.boards }, (_, b) =>
      '<g transform="translate(' + b * BOARD_W + ' 0)">' + one + label(129, 8, t('bord') + ' ' + (b + 1), 8, '#7a6a3a') + '</g>',
    ).join('');
  }
  private boardGrid() {
    const rows = this.lesson.rows ?? 30;
    const h = y(rows) + 12;
    const pieces = [
      '<rect x="2" width="256" height="' + h + '" rx="6" fill="#f6f1e4"/>',
      '<path d="M129 18V' + h + '" stroke="#d8d0bb" stroke-width="9"/>',
    ];
    for (const col of columns) {
      const cx = x(col);
      const rail = col.length === 2;
      if (rail)
        pieces.push(
          '<path d="M' +
            cx +
            ' 20V' +
            (h - 4) +
            '" stroke="' +
            (col.endsWith('+') ? '#f0aaaa' : '#b4c9ed') +
            '" stroke-width="8"/>',
        );
      pieces.push(label(cx, 15, rail ? col[1] : col));
      for (let r = 1; r <= rows; r++)
        pieces.push('<circle cx="' + cx + '" cy="' + y(r) + '" r="1.7" fill="#4d5357"/>');
    }
    for (let r = 1; r <= rows; r++) pieces.push(label(129, y(r) + 3, '' + r, 7));
    return pieces.join('');
  }
  private shape(p: Part) {
    const ts = terminals(p, this.state);
    const [a, b] = ts;
    const ax = x(a.col, a.board),
      ay = y(a.row),
      bx = x(b.col, b.board),
      by = y(b.row),
      mx = (ax + bx) / 2,
      my = (ay + by) / 2;
    const dot = (cx: number, cy: number, color: string, r = 2.5) =>
      '<circle cx="' +
      cx +
      '" cy="' +
      cy +
      '" r="' +
      r +
      '" fill="' +
      color +
      '" stroke="#27323b" stroke-width=".7"/>';
    const line = (color: string, width = 2) =>
      '<line x1="' +
      ax +
      '" y1="' +
      ay +
      '" x2="' +
      bx +
      '" y2="' +
      by +
      '" stroke="' +
      color +
      '" stroke-width="' +
      width +
      '"/>';
    if (p.t === 'chip') {
      const h = (chipRows(p.type) - 1) * 13;
      return (
        '<rect x="' +
        (ax - 3) +
        '" y="' +
        (ay - 4) +
        '" width="' +
        (x(isSip(p.type) ? 'e' : isWide(p.type) ? 'g' : 'f', a.board) - ax + 6) +
        '" height="' +
        (h + 8) +
        '" rx="3" fill="#253441"/>' +
        dot(ax, ay, '#f0ce78') +
        '<text transform="translate(' +
        ((ax + x(isSip(p.type) ? 'e' : isWide(p.type) ? 'g' : 'f', a.board)) / 2) +
        ' ' +
        (ay + h / 2) +
        ') rotate(-90)" text-anchor="middle" font-size="7" fill="white"><title>' +
        p.type + (chipShort(p.type) ? ': ' + chipShort(p.type) : '') +
        '</title>' +
        p.type +
        '</text>'
      );
    }
    if (p.t === 'power') return dot(ax, ay, '#db443b', 4) + dot(bx, by, '#253441', 4);
    if (p.t === 'btn')
      return (
        '<rect x="' +
        (ax - 3) +
        '" y="' +
        (ay - 3) +
        '" width="' +
        (bx - ax + 6) +
        '" height="32" rx="3" fill="#56616c"/>' +
        dot(mx, ay + 13, this.state[p.id] ? '#80c79a' : '#80a3ce', 7)
      );
    if (p.t === 'pot')
      return '<path d="M' + ax + ' ' + ay + 'v26" stroke="#2d6fd6" stroke-width="10"/>' + label(ax + 9, ay + 16, p.id);
    if (p.t === 'npn')
      return (
        '<path d="M' +
        ax +
        ' ' +
        ay +
        'v26" stroke="#384351" stroke-width="8"/>' +
        label(ax + 9, ay + 16, 'T')
      );
    let body = line(p.t === 'wire' ? (colors[p.color ?? 'blue'] ?? '#6648aa') : '#626970');
    if (p.t === 'res')
      body +=
        dot(mx, my, '#ddbc84', 5) +
        label(mx, my - 7, p.ohm >= 1000 ? p.ohm / 1000 + 'k' : '' + p.ohm, 8);
    if (p.t === 'cap') body += dot(mx, my, p.uf === 0.1 ? '#c3984f' : '#547da2', 5);
    if (p.t === 'ldr') body += dot(mx, my, '#bd7844', 5);
    if (p.t === 'buzzer') body += dot(mx, my, '#20252b', 7) + label(mx, my - 9, p.id, 8);
    if (p.t === 'led')
      body +=
        dot(mx, my, this.leds[p.id] ? '#ffcc42' : '#a05a57', 5) + label(mx, my - 7, p.label ?? '+', 8);
    return body + dot(ax, ay, '#33414a', 1.8) + dot(bx, by, '#33414a', 1.8);
  }
  private draw() {
    let areas: Hole[] = [];
    const shapes = this.lesson.steps.slice(0, this.step < 0 ? undefined : this.step + 1).map((s, i) => {
      if (i === this.step) areas = s.add.flatMap((p) => terminals(p, this.state));
      return (
        '<g opacity="' +
        (this.step >= 0 && i !== this.step ? 0.35 : 1) +
        '">' +
        s.add.map((p) => this.shape(p)).join('') +
        '</g>'
      );
    });
    const full = BOARD_W * this.boards;
    let top = 0,
      height = y(this.lesson.rows ?? 30) + 16,
      left = 0,
      width = full;
    if (this.zoom) {
      width = 150;
      height = 145;
      left = Math.max(0, Math.min(full - width, this.zoom.x - width / 2));
      top = Math.max(0, Math.min(y(this.lesson.rows ?? 30) + 16 - height, this.zoom.y - height / 2));
    } else if (areas.length && !this.fullView) {
      const ys = areas.map((h) => y(h.row)), boards = areas.map((h) => h.board);
      top = Math.max(0, Math.min(...ys) - 26);
      height = Math.max(105, Math.max(...ys) - top + 26);
      left = (Math.min(...boards) - 1) * BOARD_W;
      width = (Math.max(...boards) - Math.min(...boards) + 1) * BOARD_W;
    }
    this.svg.setAttribute('viewBox', [left, top, width, height].join(' '));
    this.svg.innerHTML = this.grid + shapes.join('');
  }
  setStep(n: number) {
    if (n !== this.step) { this.zoom = null; this.fullView = false; }
    this.step = n;
  }
  showAll() {
    this.step = -1;
    this.zoom = null;
  }
  apply(st: State, leds: Leds) {
    this.state = st;
    this.leds = leds;
    this.draw();
  }
  viewTop() {
    const step = this.lesson.steps[this.step];
    const holes = step?.add.flatMap((p) => terminals(p, this.state)) ?? [];
    this.zoom = holes.length ? { x: x(holes[0].col, holes[0].board), y: y(holes[0].row) } : { x: 125, y: y(7) };
    this.draw();
  }
  viewAll() {
    this.zoom = null;
    this.fullView = true;
    this.draw();
  }
  dispose() {
    this.svg.remove();
  }
}
