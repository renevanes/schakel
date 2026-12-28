import { reducedMotion } from './display-settings.ts';
/**
 * De 3D-bouwweergave: een draaibaar prikbord met onderdelen.
 * Tekent wat core.ts beschrijft; hier staat geen kennis over de schakeling zelf.
 */
import * as T from 'three';
import { CHIPS, buzzerTones, isSip, isWide, flowPaths, onBoard, parseHole, terminals, type Circuit, type FlowPath, type FlowStep, type Hole, type Leds, type Part, type State } from './core.ts';
import { COLS, holeName, twoLegged } from './proefbord-core.ts';

const X: Record<string, number> = { 'L+': 0, 'L-': 1, a: 2.5, b: 3.5, c: 4.5, d: 5.5, e: 6.5, f: 9.5, g: 10.5, h: 11.5, i: 12.5, j: 13.5, 'R+': 15, 'R-': 16 };
const COL: Record<string, number> = { red: 0xe23b3b, green: 0x2fb457, yellow: 0xf2c200, blue: 0x3b7de2, orange: 0xe8730c, purple: 0x8a4fd3, black: 0x1b222b, metal: 0xb9bec4 };
const BAND: Record<string, number> = { green: 0x31834c, brown: 0x7a4a1e, black: 0x111111, red: 0xd22b2b, orange: 0xf07a13, yellow: 0xf2c200 };
const BANDS: Record<number, string[]> = { 220: ['red', 'red', 'brown'], 1000: ['brown', 'black', 'red'], 10000: ['brown', 'black', 'orange'], 100000: ['brown', 'black', 'yellow'], 1000000: ['brown','black','green'] };
const AMBER = 0xffb000;
/** Borden liggen naast elkaar; elk bord is 19 breed, inclusief de rand. */
const BOARD_W = 19;
const ox = (board = 1) => (board - 1) * BOARD_W;

interface Built { part: Part; step: number; group: T.Group; mats: T.MeshStandardMaterial[]; hl: boolean; ghost?: boolean }
/** Wat het proefbord wil weten als je op het bord tikt of iets versleept. */
export interface EditHandlers {
  tap(hole: string | null, part: Part | null, add: boolean): void;
  movable(p: Part): boolean;
  move(p: Part, dc: number, dr: number, db: number): void;
  moveEnd(p: Part, end: 0 | 1, to: string): void;
  /** Wat er zou komen als je dit onderdeel hierheen sleept, en of het past. */
  propose(p: Part, how: { dc: number; dr: number; db: number } | { end: 0 | 1; to: string }): { parts: Part[]; ok: boolean; text: string };
  /** Onderdelen die met het gesleepte onderdeel mee verhuizen. */
  group(p: Part): Part[];
  /** De muis zweeft boven het bord zonder te klikken, of verlaat het (hole null). x en y zijn schermcoördinaten. */
  hover(hole: string | null, x: number, y: number): void;
  /** Tijdens slepen: het voorbeeld en de uitleg bij de vinger. Leeg als het slepen stopt. */
  say(text: string, ok: boolean, x: number, y: number): void;
}
const GREEN = 0x2fd060;
const RED = 0xff2a2a;
interface View { th: number; ph: number; r: number; x: number; z: number }
interface Flow { pts: T.Vector3[]; cum: number[]; total: number; dots: T.Mesh[] }

export class Stage {
  private renderer: T.WebGLRenderer;
  private scene = new T.Scene();
  private cam = new T.PerspectiveCamera(35, 1, 0.1, 900);
  private root = new T.Group();
  private rings = new T.Group();
  private flowGroup = new T.Group();
  private flows: Flow[] = [];
  private parts: Built[] = [];
  private circuit: Circuit | null = null;
  private state: State = {};
  private ledObjs: Record<string, { lens: T.MeshStandardMaterial; glow: T.Sprite }> = {};
  private segObjs: Record<string, T.MeshStandardMaterial> = {};
  private lcdObjs: Record<string, { g: CanvasRenderingContext2D; w: number; h: number; tex: T.CanvasTexture }> = {};
  private btnObjs: Record<string, T.Mesh> = {};
  /** Golfjes boven een zoemer: te zien zolang hij een toon maakt. */
  private buzzObjs: Record<string, T.Group> = {};
  private cur: View = { th: 0.4, ph: 0.82, r: 56, x: 8, z: 13 };
  private goal: View = { ...this.cur };
  private group = new T.Group();
  private mats: T.MeshStandardMaterial[] = [];
  private dimCanvas = document.createElement('canvas');
  private dimTex: T.CanvasTexture;
  private ro: ResizeObserver;
  private raf = 0;
  private edit: EditHandlers | null = null;
  private sel: Part | null = null;
  private picked: Part[] = [];
  private ray = new T.Raycaster();
  private dragRing: T.Mesh | null = null;
  private previewGroup = new T.Group();

  private el: HTMLElement;
  private rows: number;
  private boards: number;
  constructor(el: HTMLElement, rows = 30, boards = 1) {
    this.el = el; this.rows = rows; this.boards = boards;
    this.renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    el.prepend(this.renderer.domElement);
    this.scene.add(new T.HemisphereLight(0xffffff, 0x8a8f99, 1.5));
    const sun = new T.DirectionalLight(0xffffff, 1.6);
    sun.position.set(10, 30, 18);
    this.scene.add(sun, this.root, this.rings, this.flowGroup, this.previewGroup);
    this.board();
    this.dimCanvas.width = BOARD_W * this.boards * 12; this.dimCanvas.height = (this.rows + 2) * 12;
    this.dimTex = new T.CanvasTexture(this.dimCanvas);
    const dim = new T.Mesh(new T.PlaneGeometry(BOARD_W * this.boards, this.rows + 2).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: this.dimTex, transparent: true, depthWrite: false }));
    dim.position.set(this.midX(), 0.012, (this.rows - 1) / 2);
    this.scene.add(dim);
    this.bind();
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(el);
    this.resize();
    this.raf = requestAnimationFrame(this.tick);
  }

  /* ---------- hulpjes ---------- */
  private pos(t: Hole, y = 0): T.Vector3 { return new T.Vector3(X[t.col] + ox(t.board), y, t.row - 1); }
  /** Het midden van alle borden samen. */
  private midX(): number { return 8 + ox(this.boards) / 2; }
  private mat(color: number, opts: T.MeshStandardMaterialParameters = {}): T.MeshStandardMaterial {
    const m = new T.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05, ...opts });
    this.mats.push(m);
    return m;
  }
  private mesh(geo: T.BufferGeometry, mat: T.Material | T.Material[], x = 0, y = 0, z = 0): T.Mesh {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    this.group.add(m);
    return m;
  }
  private line(points: T.Vector3[], radius: number, color: number): T.Mesh {
    const path = new T.CurvePath<T.Vector3>();
    for (let i = 0; i < points.length - 1; i++) path.add(new T.LineCurve3(points[i], points[i + 1]));
    return this.mesh(new T.TubeGeometry(path, points.length * 6, radius, 8, false), this.mat(color));
  }
  private wireCurve(A: T.Vector3, B: T.Vector3): T.CatmullRomCurve3 {
    const h = Math.min(0.7 + A.distanceTo(B) * 0.13, 2.8), mid = A.clone().lerp(B, 0.5).setY(h);
    return new T.CatmullRomCurve3([A.clone().setY(-0.2), A.clone().setY(h * 0.6), mid, B.clone().setY(h * 0.6), B.clone().setY(-0.2)]);
  }
  private canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    return [c, c.getContext('2d')!];
  }
  private texture(c: HTMLCanvasElement): T.CanvasTexture {
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8;
    return tex;
  }
  private sprite(text: string, size: number): T.Sprite {
    const [c, g] = this.canvas(128, 128);
    g.fillStyle = '#14202b'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.font = '700 ' + (text.length > 1 ? 56 : 72) + 'px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, 64, 68);
    const s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), depthTest: false }));
    s.scale.setScalar(size); s.renderOrder = 6;
    return s;
  }

  /* ---------- het bord ---------- */
  private board(): void {
    const s = 48, [c, g] = this.canvas(19 * s, (this.rows + 2) * s);
    const px = (x: number) => (x + 1.5) * s, pz = (z: number) => (z + 1.5) * s;
    g.fillStyle = '#f3efe4'; g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = '#ddd7c8'; g.fillRect(px(7.35), pz(-0.7), 1.3 * s, (this.rows + 0.4) * s);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const [k, col, sign] of [['L+', '#f6c9c9', '+'], ['R+', '#f6c9c9', '+'], ['L-', '#c9d8f6', '−'], ['R-', '#c9d8f6', '−']]) {
      g.fillStyle = col; g.fillRect(px(X[k]) - 0.44 * s, pz(-0.6), 0.88 * s, (this.rows + 0.2) * s);
      g.fillStyle = sign === '+' ? '#c93434' : '#2459b8'; g.font = '700 ' + 0.8 * s + 'px sans-serif';
      g.fillText(sign, px(X[k]), pz(-1.02)); g.fillText(sign, px(X[k]), pz(this.rows + 0.05));
    }
    for (const k of 'abcdefghij') { g.fillStyle = '#4a5560'; g.font = '700 ' + 0.62 * s + 'px sans-serif'; g.fillText(k, px(X[k]), pz(-1)); g.fillText(k, px(X[k]), pz(this.rows)); }
    for (let r = 1; r <= this.rows; r++) {
      const strong = r % 5 === 0 || r === 1;
      g.fillStyle = strong ? '#222' : '#7a848e'; g.font = (strong ? '700 ' : '400 ') + 0.46 * s + 'px sans-serif';
      g.fillText(String(r), px(1.75), pz(r - 1)); g.fillText(String(r), px(14.25), pz(r - 1));
      g.fillStyle = '#2a2a2a';
      for (const k of Object.keys(X)) g.fillRect(px(X[k]) - 0.15 * s, pz(r - 1) - 0.15 * s, 0.3 * s, 0.3 * s);
    }
    const baseGeo = new T.BoxGeometry(BOARD_W - 0.2, 0.8, this.rows + 2), baseMat = new T.MeshStandardMaterial({ color: 0xe6e0d0, roughness: 0.8 });
    const topGeo = new T.PlaneGeometry(BOARD_W - 0.2, this.rows + 2).rotateX(-Math.PI / 2), topMat = new T.MeshStandardMaterial({ map: this.texture(c), roughness: 0.85 });
    for (let b = 1; b <= this.boards; b++) {
      const base = new T.Mesh(baseGeo, baseMat), top = new T.Mesh(topGeo, topMat);
      base.position.set(8 + ox(b), -0.41, (this.rows - 1) / 2);
      top.position.set(8 + ox(b), 0, (this.rows - 1) / 2);
      this.scene.add(base, top);
      if (this.boards > 1) { const tag = this.sprite(String(b), 2.4); tag.position.set(8 + ox(b), 1.2, -3.4); this.scene.add(tag); }
    }
  }
  /** Vervaagt alle rijen buiten het stuk dat nu meedoet. */
  private setWindow(holes: Hole[]): void {
    const s = 12, g = this.dimCanvas.getContext('2d')!;
    g.clearRect(0, 0, this.dimCanvas.width, this.dimCanvas.height);
    if (holes.length) {
      const rows = holes.map((h) => h.row), r0 = Math.min(...rows), r1 = Math.max(...rows);
      const boards = holes.map((h) => h.board), b0 = Math.min(...boards), b1 = Math.max(...boards);
      g.fillStyle = 'rgba(238,234,224,0.76)';
      g.fillRect(0, 0, this.dimCanvas.width, this.dimCanvas.height);
      g.clearRect(ox(b0) * s, (r0 - 1 - 1.1 + 1.5) * s, (ox(b1) - ox(b0) + BOARD_W) * s, (r1 - r0 + 2.2) * s);
    }
    this.dimTex.needsUpdate = true;
  }

  /* ---------- onderdelen tekenen ---------- */
  private build(part: Part, step: number): Built {
    this.group = new T.Group();
    this.mats = [];
    switch (part.t) {
      case 'wire': this.drawWire(part); break;
      case 'res': this.drawRes(part); break;
      case 'led': this.drawLed(part); break;
      case 'btn': this.drawBtn(part); break;
      case 'npn': this.drawNpn(part); break;
      case 'chip': this.drawChip(part); break;
      case 'power': this.drawPower(part); break;
      case 'cap': this.drawCap(part); break;
      case 'ldr': this.drawLdr(part); break;
      case 'seg': this.drawSeg(part); break;
      case 'pot': this.drawPot(part); break;
      case 'buzzer': this.drawBuzzer(part); break;
    }
    return { part, step, group: this.group, mats: this.mats, hl: false };
  }
  private drawWire(p: Extract<Part, { t: 'wire' }>): void {
    const [a, b] = terminals(p, this.state), nets = a.net + b.net;
    const color = p.color ? COL[p.color] ?? (/^#[0-9a-f]{6}$/i.test(p.color) ? parseInt(p.color.slice(1), 16) : COL.blue) : p.toggle ? (p.toggle[0] === 'A' ? COL.orange : COL.purple) : nets.includes('+') ? COL.red : nets.includes('-') ? COL.black : COL.blue;
    this.mesh(new T.TubeGeometry(this.wireCurve(this.pos(a), this.pos(b)), 28, 0.12, 8, false), this.mat(color));
  }
  private drawRes(p: Extract<Part, { t: 'res' }>): void {
    const [a, b] = terminals(p), A = this.pos(a), B = this.pos(b), h = 0.8, bl = Math.min(2.4, A.distanceTo(B) * 0.6);
    this.line([A.clone().setY(-0.2), A.clone().setY(h), B.clone().setY(h), B.clone().setY(-0.2)], 0.05, COL.metal);
    const body = new T.Group(), outer = this.group;
    body.position.copy(A.clone().lerp(B, 0.5).setY(h));
    body.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.clone().sub(A).normalize());
    outer.add(body);
    this.group = body;
    this.mesh(new T.CylinderGeometry(0.3, 0.3, bl, 16), this.mat(0xd9bb8c));
    (BANDS[p.ohm] ?? []).forEach((c, i) => this.mesh(new T.CylinderGeometry(0.315, 0.315, bl * 0.09, 16), this.mat(BAND[c]), 0, (i - 1.6) * bl * 0.17, 0));
    this.mesh(new T.CylinderGeometry(0.315, 0.315, bl * 0.09, 16), this.mat(0xc9a227), 0, bl * 0.34, 0);
    this.group = outer;
  }
  private drawLed(p: Extract<Part, { t: 'led' }>): void {
    const [a, k] = terminals(p), A = this.pos(a), K = this.pos(k), c = A.clone().lerp(K, 0.5), color = COL[p.color];
    this.line([A.clone().setY(-0.2), A.clone().lerp(c, 0.55).setY(0.95)], 0.05, COL.metal);
    this.line([K.clone().setY(-0.2), K.clone().lerp(c, 0.55).setY(0.95)], 0.05, COL.metal);
    this.mesh(new T.CylinderGeometry(0.6, 0.6, 0.14, 20), this.mat(color), c.x, 0.98, c.z);
    const lens = new T.MeshStandardMaterial({ color, transparent: true, opacity: 0.82, roughness: 0.25, emissive: color, emissiveIntensity: 0.04 });
    this.mesh(new T.CylinderGeometry(0.5, 0.5, 0.7, 20), lens, c.x, 1.4, c.z);
    this.mesh(new T.SphereGeometry(0.5, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), lens, c.x, 1.75, c.z);
    const [gc, g] = this.canvas(64, 64), gr = g.createRadialGradient(32, 32, 2, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const glow = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(gc), color, blending: T.AdditiveBlending, depthWrite: false, transparent: true }));
    glow.scale.setScalar(4.2); glow.position.set(c.x, 1.7, c.z); glow.visible = false;
    this.group.add(glow);
    if (p.label || this.edit) { const s = this.sprite(p.label ?? p.id, 1.25); s.position.set(c.x, 3.1, c.z); this.group.add(s); }
    this.ledObjs[p.id] = { lens, glow };
  }
  private drawBtn(p: Extract<Part, { t: 'btn' }>): void {
    const o = ox(p.board);
    this.mesh(new T.BoxGeometry(2.6, 0.8, 2.5), this.mat(0x2a3138), 8 + o, 0.42, p.row);
    for (const x of [6.5, 9.5]) for (const r of [p.row, p.row + 2]) this.mesh(new T.BoxGeometry(0.22, 0.6, 0.22), this.mat(COL.metal), x + o, 0.12, r - 1);
    this.btnObjs[p.id] = this.mesh(new T.CylinderGeometry(0.75, 0.75, 0.5, 24), this.mat(p.id === 'B' ? COL.red : COL.blue), 8 + o, 1.05, p.row);
    if (this.edit) { const s = this.sprite(p.id, 1.25); s.position.set(8 + o, 2.4, p.row); this.group.add(s); }
  }
  /** De draaiknop: een blauw blokje over drie rijen met een witte knop erop. De streep wijst naar de stand. */
  private drawPot(p: Extract<Part, { t: 'pot' }>): void {
    const x = X[p.col] + ox(p.board), z = p.row + 1;
    for (let i = 0; i < 3; i++) this.mesh(new T.CylinderGeometry(0.05, 0.05, 1.1, 8), this.mat(COL.metal), x, 0.33, p.row + i);
    this.mesh(new T.BoxGeometry(2.2, 1.0, 3.0), this.mat(0x2d6fd6), x - 0.4, 1.3, z);
    this.mesh(new T.CylinderGeometry(0.75, 0.75, 0.6, 24), this.mat(0xf2f2ef), x - 0.4, 2.1, z);
    const turn = this.state[p.id] ? 0.6 : -0.6;
    this.mesh(new T.BoxGeometry(0.16, 0.1, 1.2).rotateY(turn), this.mat(0x23272c), x - 0.4, 2.42, z);
    if (this.edit) { const sp = this.sprite(p.id, 1.1); sp.position.set(x - 0.4, 3.2, z); this.group.add(sp); }
  }
  private drawNpn(p: Extract<Part, { t: 'npn' }>): void {
    const x = X[p.col] + ox(p.board), z = p.row;
    /* De platte kant wijst naar links (kolom a). Dan is de bovenste poot de collector. */
    this.mesh(new T.CylinderGeometry(0.9, 0.9, 1.15, 24, 1, false, 0, Math.PI), this.mat(0x23272c, { side: T.DoubleSide }), x - 0.35, 1.4, z);
    this.mesh(new T.PlaneGeometry(1.8, 1.15).rotateY(-Math.PI / 2), this.mat(0x3a4047, { side: T.DoubleSide }), x - 0.35, 1.4, z);
    for (let i = 0; i < 3; i++) this.mesh(new T.CylinderGeometry(0.05, 0.05, 1.1, 8), this.mat(COL.metal), x, 0.33, p.row - 1 + i);
  }
  /** Het lettervenster ligt plat boven de linkerhelft van het bord, op zijn pootjes in kolom a. De letters lopen langs de rijen. */
  private drawLcd(p: Extract<Part, { t: 'chip' }>): void {
    const o = ox(p.board), z0 = p.row - 1, rows = CHIPS[p.type].pins, x0 = X.a - 0.6, x1 = X.e + 0.4, mid = (x0 + x1) / 2, len = rows + 4;
    for (let i = 0; i < rows; i++) this.mesh(new T.CylinderGeometry(0.06, 0.06, 2.4, 6), this.mat(COL.metal), X.a + o, 1, z0 + i);
    this.mesh(new T.BoxGeometry(x1 - x0, 0.2, len), this.mat(0x1f6b3a), mid + o, 2.3, z0 + (rows - 1) / 2);
    const w = Math.round((x1 - x0 - 1.2) * 60), h = Math.round((rows + 1) * 60), [c, g] = this.canvas(w, h), tex = this.texture(c);
    this.lcdObjs[p.id] = { g, w, h, tex };
    this.paintLcd(p.id, {});
    const face = this.mat(0xffffff, { map: tex }), side = this.mat(0x1a1d21);
    this.mesh(new T.BoxGeometry(x1 - x0 - 1.2, 0.35, rows + 1), [side, side, face, side, side, side], mid + 0.3 + o, 2.55, z0 + (rows - 1) / 2);
  }
  /** Zet de letters op het lettervenster: twee regels van 16, gedraaid zodat ze langs de rijen lopen. */
  private paintLcd(id: string, leds: Leds): void {
    const o = this.lcdObjs[id];
    if (!o) return;
    const on = !!leds['~' + id + '.on'], { g, w, h } = o;
    g.fillStyle = on ? '#2f5bd8' : '#1c2f6b'; g.fillRect(0, 0, w, h);
    g.save(); g.translate(w, 0); g.rotate(Math.PI / 2);
    g.fillStyle = '#f4f7ff'; g.font = '700 ' + Math.round(Math.min(w * 0.36, h / 17)) + 'px monospace'; g.textBaseline = 'middle'; g.textAlign = 'center';
    if (on) for (let line = 0; line < 2; line++) for (let i = 0; i < 16; i++) {
      const code = leds['~' + id + '.' + (line * 16 + i)] ?? 32;
      if (code > 32 && code < 127) g.fillText(String.fromCharCode(code), ((i + 1) * h) / 17, w * (line ? 0.7 : 0.3));
    }
    g.restore();
    o.tex.needsUpdate = true;
  }
  private drawChip(p: Extract<Part, { t: 'chip' }>): void {
    if (isSip(p.type)) { this.drawLcd(p); return; }
    /* Een brede chip (600 mil) staat met zijn pootjes in kolom c en g, net naast het midden. */
    const wide = isWide(p.type), [xl, xr] = wide ? [X.c, X.g] : [X.e, X.f], bw = wide ? xr - xl - 0.3 : 2.7, mid = (xl + xr) / 2;
    const N = CHIPS[p.type].pins, half = N / 2, z0 = p.row - 1, len = half - 0.1, w = Math.round(270 * bw / 2.7), hgt = Math.round((270 * len) / 2.7), o = ox(p.board);
    const [c, g] = this.canvas(w, hgt);
    g.fillStyle = '#17191c'; g.fillRect(0, 0, w, hgt);
    g.fillStyle = '#3d444c'; g.beginPath(); g.arc(w / 2, 0, 26, 0, Math.PI); g.fill(); g.beginPath(); g.arc(46, 54, 9, 0, 7); g.fill();
    g.fillStyle = '#e4e8ec'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 42px sans-serif'; g.fillText(p.type, w / 2, hgt / 2);
    g.font = '700 24px sans-serif'; g.fillStyle = '#f2c200';
    for (let i = 0; i < half; i++) {
      const y = ((i + 0.5) * hgt) / half + (i === 0 ? 14 : 0);
      g.textAlign = 'left'; g.fillText(String(i + 1), 8, y); g.textAlign = 'right'; g.fillText(String(N - i), w - 8, y);
    }
    const side = this.mat(0x17191c), topM = this.mat(0xffffff, { map: this.texture(c) });
    this.mesh(new T.BoxGeometry(bw, 0.75, len), [side, side, topM, side, side, side], mid + o, 0.72, z0 + (half - 1) / 2);
    for (let i = 0; i < half; i++) for (const x of [xl, xr]) {
      this.mesh(new T.BoxGeometry(0.2, 0.7, 0.3), this.mat(COL.metal), x + o, 0.2, z0 + i);
      this.mesh(new T.BoxGeometry(0.3, 0.1, 0.3), this.mat(COL.metal), (x < mid ? x + 0.1 : x - 0.1) + o, 0.55, z0 + i);
    }
  }
  private drawCap(p: Extract<Part, { t: 'cap' }>): void {
    const [a, k] = terminals(p), A = this.pos(a), K = this.pos(k), c = A.clone().lerp(K, 0.5);
    this.line([A.clone().setY(-0.2), A.clone().lerp(c, 0.5).setY(0.5)], 0.05, COL.metal);
    this.line([K.clone().setY(-0.2), K.clone().lerp(c, 0.5).setY(0.5)], 0.05, COL.metal);
    if (p.uf === 0.1) {
      this.mesh(new T.SphereGeometry(0.7, 16, 12), this.mat(0xb97a3a), c.x, 0.9, c.z).scale.z = 0.35;
      return;
    }
    this.mesh(new T.CylinderGeometry(0.85, 0.85, 2.1, 24), this.mat(0x1d3a6b), c.x, 1.55, c.z);
    this.mesh(new T.CylinderGeometry(0.8, 0.8, 0.06, 24), this.mat(0xc8ccd2), c.x, 2.62, c.z);
    /* De lichte streep zit aan de kant van de min-poot. */
    const dir = K.clone().sub(A).normalize(), stripe = this.mesh(new T.BoxGeometry(0.5, 1.9, 0.08), this.mat(0xdfe6f2), c.x + dir.x * 0.84, 1.55, c.z + dir.z * 0.84);
    stripe.rotation.y = Math.atan2(dir.x, dir.z);
  }
  /** De zoemer: een zwart busje met een gaatje bovenin. Klinkt hij, dan komen er golfjes uit het gaatje. */
  private drawBuzzer(p: Extract<Part, { t: 'buzzer' }>): void {
    const [a, k] = terminals(p), A = this.pos(a), K = this.pos(k), c = A.clone().lerp(K, 0.5);
    this.line([A.clone().setY(-0.2), A.clone().lerp(c, 0.5).setY(0.5)], 0.05, COL.metal);
    this.line([K.clone().setY(-0.2), K.clone().lerp(c, 0.5).setY(0.5)], 0.05, COL.metal);
    this.mesh(new T.CylinderGeometry(1.15, 1.15, 1.6, 28), this.mat(0x20252b), c.x, 1.3, c.z);
    this.mesh(new T.CircleGeometry(0.22, 16).rotateX(-Math.PI / 2), this.mat(0x050607), c.x, 2.11, c.z);
    const waves = new T.Group();
    for (const r of [1.6, 2.3, 3]) {
      const ring = new T.Mesh(new T.TorusGeometry(r, 0.06, 6, 40).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: 0x8a4fd3, transparent: true, opacity: 1.1 - r / 3.2, depthWrite: false }));
      ring.position.set(c.x, 2.3 + r * 0.25, c.z);
      waves.add(ring);
    }
    waves.visible = false;
    this.group.add(waves);
    if (this.edit) { const s = this.sprite(p.id, 1.25); s.position.set(c.x, 3.6, c.z); this.group.add(s); }
    this.buzzObjs[p.id] = waves;
  }
  private drawLdr(p: Extract<Part, { t: 'ldr' }>): void {
    const [a, b] = terminals(p), A = this.pos(a), B = this.pos(b), c = A.clone().lerp(B, 0.5);
    this.line([A.clone().setY(-0.2), A.clone().lerp(c, 0.4).setY(1.0)], 0.05, COL.metal);
    this.line([B.clone().setY(-0.2), B.clone().lerp(c, 0.4).setY(1.0)], 0.05, COL.metal);
    this.mesh(new T.CylinderGeometry(0.85, 0.85, 0.35, 24), this.mat(0xb5562b), c.x, 1.15, c.z);
    const [cv, g] = this.canvas(96, 96);
    g.fillStyle = '#e9d9b0'; g.fillRect(0, 0, 96, 96); g.strokeStyle = '#9a3b12'; g.lineWidth = 7; g.beginPath();
    for (let i = 0; i < 6; i++) { const y = 14 + i * 13.6; g.moveTo(i % 2 ? 78 : 18, y); g.lineTo(i % 2 ? 18 : 78, y); g.lineTo(i % 2 ? 18 : 78, y + 13.6); }
    g.stroke();
    this.mesh(new T.CircleGeometry(0.72, 24).rotateX(-Math.PI / 2), this.mat(0xffffff, { map: this.texture(cv) }), c.x, 1.34, c.z);
  }
  /**
   * Het cijferschermpje ligt over de gleuf. De onderkant van het cijfer wijst naar kolom a, de bovenkant naar kolom j:
   * draai het bord een kwartslag om het cijfer recht te lezen.
   */
  private drawSeg(p: Extract<Part, { t: 'seg' }>): void {
    const o = ox(p.board), cx = 7.5 + o, cz = p.row + 1;
    for (let i = 0; i < 5; i++) for (const x of [4.5, 10.5]) this.mesh(new T.BoxGeometry(0.2, 0.7, 0.2), this.mat(COL.metal), x + o, 0.2, p.row - 1 + i);
    this.mesh(new T.BoxGeometry(6.6, 1.1, 4.6), this.mat(0x1b1f24), cx, 0.75, cz);
    /* u loopt naar rechts in het cijfer (= +z), v naar boven (= +x). */
    const bars: Record<string, [number, number, boolean]> = { a: [0, 1.7, true], b: [0.95, 0.85, false], c: [0.95, -0.85, false], d: [0, -1.7, true], e: [-0.95, -0.85, false], f: [-0.95, 0.85, false], g: [0, 0, true] };
    for (const [s, [u, v, flat]] of Object.entries(bars)) {
      const m = new T.MeshStandardMaterial({ color: 0x3a1414, emissive: 0xff3030, emissiveIntensity: 0.02, roughness: 0.4 });
      this.mats.push(m);
      this.mesh(new T.BoxGeometry(flat ? 0.28 : 1.45, 0.06, flat ? 1.5 : 0.28), m, cx + v, 1.33, cz + u);
      this.segObjs[p.id + '.' + s] = m;
    }
    this.mesh(new T.CylinderGeometry(0.16, 0.16, 0.06, 12), this.mat(0x3a1414), cx - 1.7, 1.33, cz + 1.35);
  }
  private drawPower(p: Extract<Part, { t: 'power' }>): void {
    const x = p.side === 'L' ? 3 : 13, [c, g] = this.canvas(384, 192);
    g.fillStyle = '#20262d'; g.fillRect(0, 0, 384, 192); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 54px sans-serif'; g.fillText('VOEDING', 192, 70); g.font = '700 44px sans-serif'; g.fillStyle = '#f2c200'; g.fillText('5 volt', 192, 132);
    const side = this.mat(0x20262d), topM = this.mat(0xffffff, { map: this.texture(c) });
    this.mesh(new T.BoxGeometry(6.4, 1.6, 3.2), [side, side, topM, side, side, side], x, 0.8, -4.6);
    const [plus, min] = terminals(p).map((t) => this.pos(t));
    const run = (to: T.Vector3, dx: number, color: number) => {
      const curve = new T.CatmullRomCurve3([new T.Vector3(x + dx, 1.2, -3.1), new T.Vector3(x + dx, 2.3, -2.2), new T.Vector3(to.x, 1.6, -0.8), to.clone().setY(-0.2)]);
      this.mesh(new T.TubeGeometry(curve, 24, 0.14, 8, false), this.mat(color));
    };
    run(plus, -1.2, COL.red); run(min, 1.2, COL.black);
  }

  /* ---------- schakeling laden, stap kiezen, toestand tonen ---------- */
  load(circuit: Circuit): void {
    this.circuit = circuit;
    circuit.steps.forEach((st, si) => st.add.forEach((p) => { const b = this.build(p, si); this.root.add(b.group); this.parts.push(b); }));
    this.showAll(true);
  }
  /** Haalt alle onderdelen van het bord, zonder de camera te verzetten. */
  private clearParts(): void {
    for (const b of this.parts) {
      this.root.remove(b.group);
      b.group.traverse((o) => {
        if (o instanceof T.Mesh) o.geometry.dispose();
        if (o instanceof T.Sprite) { o.material.map?.dispose(); o.material.dispose(); }
      });
      b.mats.forEach((m) => m.dispose());
    }
    this.parts = []; this.ledObjs = {}; this.segObjs = {}; this.lcdObjs = {}; this.btnObjs = {}; this.buzzObjs = {};
  }
  /**
   * Voor het proefbord: zet deze onderdelen op het bord en laat de camera staan waar hij staat.
   * ghosts zijn doorzichtige onderdelen: zo hoort het, maar het zit er nog niet.
   */
  setParts(circuit: Circuit, ghosts: Part[] = []): void {
    this.clearParts();
    this.circuit = circuit;
    for (const p of ghosts) {
      const b = this.build(p, -1);
      b.ghost = true;
      b.group.traverse((o) => {
        if (!(o instanceof T.Mesh)) return;
        for (const m of Array.isArray(o.material) ? o.material : [o.material]) { m.transparent = true; m.opacity = Math.min(m.opacity, 0.45); m.depthWrite = false; if (m instanceof T.MeshStandardMaterial) { m.emissive.setHex(AMBER); m.emissiveIntensity = 0.45; } }
      });
      this.root.add(b.group); this.parts.push(b);
    }
    circuit.steps.forEach((st, si) => st.add.forEach((p) => { const b = this.build(p, si); this.root.add(b.group); this.parts.push(b); }));
    this.setWindow([]);
    this.mark(this.picked, []);
  }
  /** Wijst onderdelen aan: het gekozen onderdeel knippert, onderdelen met een fout kleuren rood. */
  mark(picked: Part[], bad: Part[]): void {
    const sel = picked.length === 1 ? picked[0] : null;
    this.sel = sel; this.picked = picked;
    this.rings.clear();
    for (const b of this.parts) {
      if (b.ghost) continue;
      b.hl = picked.includes(b.part);
      if (b.hl) b.mats.forEach((m) => m.emissive.setHex(AMBER));
      else if (bad.includes(b.part)) b.mats.forEach((m) => { m.emissive.setHex(RED); m.emissiveIntensity = 0.55; });
      else b.mats.forEach((m) => { m.emissiveIntensity = 0; });
    }
    if (sel && twoLegged(sel)) for (const h of terminals(sel, this.state)) this.ring(this.pos(h, 0.03));
    for (const b of this.parts) if (b.ghost && b.part.t !== 'power') for (const h of terminals(b.part, this.state)) this.ring(this.pos(h, 0.03));
  }
  /** Draait de camera naar deze onderdelen toe. */
  show(parts: Part[]): void {
    const pts = parts.flatMap((p) => terminals(p, this.state).map((h) => this.pos(h)));
    if (pts.length) this.focus(pts, 26);
  }
  /**
   * Een voorbeeld van een onderdeel voordat je het neerzet: groen als het past, rood als het niet kan.
   * De strips waar de pootjes in komen lichten op, zodat je ziet wat er straks aan elkaar vastzit.
   */
  preview(what: Part | Part[] | null, ok: boolean): void {
    this.previewGroup.traverse((o) => {
      if (o instanceof T.Mesh) { o.geometry.dispose(); for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.dispose(); }
      if (o instanceof T.Sprite) { o.material.map?.dispose(); o.material.dispose(); }
    });
    this.previewGroup.clear();
    const list = !what ? [] : Array.isArray(what) ? what : [what];
    const strips = new Set<string>();
    for (const part of list) this.previewOne(part, ok, strips);
  }
  private previewOne(part: Part, ok: boolean, strips: Set<string>): void {
    const keep = [this.ledObjs, this.segObjs, this.btnObjs, this.buzzObjs] as const, outer = this.group, mats = this.mats;
    let b: Built;
    try { b = this.build(part, -1); } catch { this.group = outer; this.mats = mats; return; }
    [this.ledObjs, this.segObjs, this.btnObjs, this.buzzObjs] = keep;
    this.group = outer; this.mats = mats;
    const tint = ok ? GREEN : RED;
    b.group.traverse((o) => {
      if (!(o instanceof T.Mesh)) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) { m.transparent = true; m.opacity = Math.min(m.opacity, 0.75); if (m instanceof T.MeshStandardMaterial) { m.emissive.setHex(tint); m.emissiveIntensity = 0.5; } }
    });
    this.previewGroup.add(b.group);
    for (const h of terminals(part, this.state)) {
      if (h.row < 1 || h.row > this.rows) continue;
      const key = h.net;
      if (strips.has(key)) continue;
      strips.add(key);
      const left = 'abcde'.includes(h.col), x = h.rail ? X[h.col] : left ? (X.a + X.e) / 2 : (X.f + X.j) / 2;
      const geo = h.rail ? new T.PlaneGeometry(0.8, this.rows) : new T.PlaneGeometry(X.e - X.a + 0.9, 0.8);
      const bar = new T.Mesh(geo.rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: tint, transparent: true, opacity: 0.35, depthWrite: false }));
      bar.position.set(x + ox(h.board), 0.02, h.rail ? (this.rows - 1) / 2 : h.row - 1);
      this.previewGroup.add(bar);
    }
  }
  /** Zet de bediening voor het proefbord aan: tikken, slepen en pootjes verzetten. */
  enableEdit(h: EditHandlers): void { this.edit = h; }
  private pointer(cx: number, cy: number): T.Vector3 | null {
    const r = this.renderer.domElement.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    this.ray.setFromCamera(new T.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), this.cam);
    const at = new T.Vector3();
    return this.ray.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), 0), at);
  }
  /** Het gaatje onder de vinger. loose: altijd het dichtstbijzijnde gaatje, ook tussen de kolommen. */
  holeAt(cx: number, cy: number, loose = false): string | null {
    const p = this.pointer(cx, cy);
    if (!p) return null;
    const row = Math.max(1, Math.min(this.rows, Math.round(p.z) + 1));
    if (!loose && Math.abs(p.z - (row - 1)) > 0.7) return null;
    const board = Math.max(1, Math.min(this.boards, Math.round((p.x - 8) / BOARD_W) + 1)), x = p.x - ox(board);
    const col = COLS.reduce((best, k) => (Math.abs(X[k] - x) < Math.abs(X[best] - x) ? k : best), COLS[0]);
    if (!loose && Math.abs(X[col] - x) > 0.7) return null;
    return onBoard(board, holeName(col, row));
  }
  /** Het onderdeel onder de vinger, zonder de doorzichtige. */
  partAt(cx: number, cy: number): Part | null {
    if (!this.pointer(cx, cy)) return null;
    const list = this.parts.filter((b) => !b.ghost && b.group.visible);
    for (const hit of this.ray.intersectObjects(list.map((b) => b.group), true)) {
      let o: T.Object3D | null = hit.object, shown = true;
      if (o instanceof T.Sprite) continue;
      while (o && o !== this.root) { if (!o.visible) shown = false; const b = list.find((x) => x.group === o); if (b) return shown ? b.part : null; o = o.parent; }
    }
    return null;
  }

  /** Alles zichtbaar en werkend, zonder markering. Voor proberen en testen. */
  showAll(instant = false): void {
    this.rings.clear();
    const holes: Hole[] = [];
    for (const b of this.parts) { b.group.visible = true; b.hl = false; b.mats.forEach((m) => { m.emissiveIntensity = 0; }); if (b.part.t !== 'power') holes.push(...terminals(b.part, this.state).filter((h) => !h.rail)); }
    this.setWindow(holes);
    this.focus(holes.map((h) => this.pos(h)), 30);
    if (instant) Object.assign(this.cur, this.goal);
  }
  /** Bouwstand: alles tot en met stap i is zichtbaar, stap i licht op. */
  setStep(i: number): void {
    this.rings.clear();
    const pts: T.Vector3[] = [], holes: Hole[] = [];
    let power = false;
    for (const b of this.parts) {
      b.group.visible = b.step <= i; b.hl = b.step === i;
      /* Een gaatje in de plus- of min-rij telt mee als het onderdeel ook in het middenveld zit. */
      if (b.group.visible && b.part.t !== 'power') { const t = terminals(b.part, this.state); if (t.some((h) => !h.rail)) holes.push(...t); }
      if (!b.hl) { b.mats.forEach((m) => { m.emissiveIntensity = 0; }); continue; }
      b.mats.forEach((m) => m.emissive.setHex(AMBER));
      power = power || b.part.t === 'power';
      for (const t of terminals(b.part, this.state)) { const v = this.pos(t, 0.03); pts.push(v); this.ring(v); }
    }
    this.setWindow(holes);
    if (!pts.length) this.viewAll();
    else if (power) this.focus(holes.map((h) => this.pos(h)).concat(pts), 34); else this.focus(pts, 24);
  }
  private focus(pts: T.Vector3[], minR: number): void {
    if (!pts.length) return;
    const c = pts.reduce((s, v) => s.add(v), new T.Vector3()).multiplyScalar(1 / pts.length);
    const spread = Math.max(...pts.map((v) => v.distanceTo(c)));
    const board = 8 + Math.max(0, Math.min(this.boards - 1, Math.round((c.x - 8) / BOARD_W))) * BOARD_W;
    this.goal.x = c.x * 0.6 + board * 0.4; this.goal.z = c.z; this.goal.r = Math.max(minR, Math.min(Math.max(60, this.wideR() * 0.8), 22 + spread * 2.4));
  }
  private ring(v: T.Vector3): void {
    const r = new T.Mesh(new T.RingGeometry(0.34, 0.52, 24).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: AMBER, depthTest: false, transparent: true }));
    r.position.copy(v); r.renderOrder = 5;
    this.rings.add(r);
  }
  /** Toont de stand van knoppen, draadjes en lampjes, en laat de stroom lopen. */
  apply(state: State, leds: Leds): void {
    const changed = Object.keys({ ...state, ...this.state }).filter((k) => !!state[k] !== !!this.state[k]);
    this.state = { ...state };
    for (const b of this.parts) {
      if (b.part.t !== 'wire' || !b.part.toggle || !changed.includes(b.part.toggle)) continue;
      const visible = b.group.visible;
      this.root.remove(b.group);
      b.group.traverse((o) => { if (o instanceof T.Mesh) o.geometry.dispose(); });
      const n = this.build(b.part, b.step);
      b.group = n.group; b.mats = n.mats; b.group.visible = visible;
      if (b.hl) b.mats.forEach((m) => m.emissive.setHex(AMBER));
      this.root.add(b.group);
    }
    for (const id of Object.keys(this.btnObjs)) this.btnObjs[id].position.y = state[id] ? 0.82 : 1.05;
    for (const id of Object.keys(this.ledObjs)) {
      const o = this.ledObjs[id], on = !!leds[id];
      o.lens.emissiveIntensity = on ? 2.2 : 0.04; o.lens.opacity = on ? 1 : 0.82; o.glow.visible = on;
    }
    for (const id of Object.keys(this.segObjs)) this.segObjs[id].emissiveIntensity = leds[id] ? 2.4 : 0.02;
    const tones = this.circuit && Object.keys(this.buzzObjs).length ? buzzerTones(this.circuit, state) : {};
    for (const id of Object.keys(this.buzzObjs)) this.buzzObjs[id].visible = !!tones[id];
    for (const id of Object.keys(this.lcdObjs)) this.paintLcd(id, leds);
    this.setFlow(this.circuit ? flowPaths(this.circuit, state, leds) : []);
  }

  /* ---------- zichtbare stroom ---------- */
  private stepPoints(s: FlowStep): T.Vector3[] {
    const A = this.pos(s.from, 0.1), B = this.pos(s.to, 0.1), up = (v: T.Vector3, y: number) => v.clone().setY(y);
    if (!s.part) return [A, B];
    switch (s.part.t) {
      case 'wire': return this.wireCurve(A, B).getPoints(14);
      case 'res': return [A, up(A, 0.8), up(B, 0.8), B];
      case 'led': { const c = A.clone().lerp(B, 0.5); return [A, A.clone().lerp(c, 0.55).setY(0.95), up(c, 1.7), B.clone().lerp(c, 0.55).setY(0.95), B]; }
      case 'chip': return [A, up(A, 1.2), up(B, 1.2), B];
      case 'npn': case 'pot': return [A, up(A, 1.0), up(B, 1.0), B];
      default: return [A, up(A, 0.5), up(B, 0.5), B];
    }
  }
  private setFlow(paths: FlowPath[]): void {
    const old = this.flowGroup.children[0];
    if (old instanceof T.Mesh) { old.geometry.dispose(); (old.material as T.Material).dispose(); }
    this.flowGroup.clear();
    const geo = new T.SphereGeometry(0.17, 10, 8), mat = new T.MeshBasicMaterial({ color: 0xfff3a8, depthTest: false, transparent: true, opacity: 0.95 });
    this.flows = paths.map((path) => {
      const pts = path.steps.flatMap((s) => this.stepPoints(s)), cum = [0];
      for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
      const total = cum[cum.length - 1], dots: T.Mesh[] = [];
      for (let i = 0; i < Math.max(3, Math.floor(total / 2.2)); i++) { const d = new T.Mesh(geo, mat); d.renderOrder = 7; this.flowGroup.add(d); dots.push(d); }
      return { pts, cum, total, dots };
    });
  }
  private moveFlow(t: number): void {
    for (const f of this.flows) {
      if (f.total <= 0) continue;
      f.dots.forEach((d, i) => {
        const at = ((reducedMotion() ? 0 : t * 0.006) + (i * f.total) / f.dots.length) % f.total;
        let k = 1;
        while (k < f.cum.length - 1 && f.cum[k] < at) k++;
        const seg = f.cum[k] - f.cum[k - 1];
        d.position.lerpVectors(f.pts[k - 1], f.pts[k], seg > 0 ? (at - f.cum[k - 1]) / seg : 0);
      });
    }
  }

  /* ---------- camera en bediening ---------- */
  /** Hoe ver de camera weg moet om alle borden naast elkaar te zien. */
  private wideR(): number { return this.boards > 1 ? (BOARD_W * this.boards + 4) / (2 * Math.tan((this.cam.fov * Math.PI) / 360) * Math.max(0.5, this.cam.aspect)) : 0; }
  private maxR(): number { return Math.max(80, this.rows * 2.5, this.wideR() * 1.3); }
  viewAll(): void { Object.assign(this.goal, { x: this.midX(), z: (this.rows - 1) / 2, r: Math.max(this.rows * 1.94, this.wideR()), ph: 0.82, th: 0.4 }); }
  viewTop(): void { Object.assign(this.goal, { ph: 0.03, th: 0, x: this.midX(), z: (this.rows - 1) / 2, r: Math.max(this.rows * 2.07, this.wideR()) }); }
  private bind(): void {
    const el = this.renderer.domElement, ptr = new Map<number, [number, number]>();
    let pinch = 0;
    type Drag = { kind: 'orbit' | 'part' | 'end'; sx: number; sy: number; moved: boolean; part: Part | null; built?: Built; from?: string; to?: string; end?: 0 | 1; hidden?: Part[]; add?: boolean };
    let drag: Drag | null = null;
    const cancel = () => { if (drag?.built) drag.built.group.visible = true; for (const b of this.parts) if (drag?.hidden?.includes(b.part)) b.group.visible = true; if (this.dragRing) { this.scene.remove(this.dragRing); this.dragRing = null; } if (drag && drag.kind !== 'orbit') { this.preview(null, false); this.edit?.say('', true, 0, 0); } drag = null; };
    el.addEventListener('pointerdown', (e) => {
      el.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); pinch = 0;
      if (ptr.size > 1) { cancel(); return; }
      drag = { kind: 'orbit', sx: e.clientX, sy: e.clientY, moved: false, part: null, add: e.shiftKey || e.ctrlKey || e.metaKey };
      if (!this.edit) return;
      const part = this.partAt(e.clientX, e.clientY), hole = this.holeAt(e.clientX, e.clientY), sel = this.sel;
      drag.part = part;
      if (sel && hole && twoLegged(sel)) {
        const end = terminals(sel, this.state).findIndex((h) => h.key === hole);
        if (end >= 0) { Object.assign(drag, { kind: 'end', part: sel, end: end as 0 | 1, from: hole }); return; }
      }
      if (part && this.edit.movable(part)) Object.assign(drag, { kind: 'part', built: this.parts.find((b) => b.part === part && !b.ghost), from: this.holeAt(e.clientX, e.clientY, true) ?? undefined });
    });
    el.addEventListener('pointermove', (e) => {
      const prev = ptr.get(e.pointerId);
      if (!prev) { if (this.edit && e.pointerType === 'mouse') this.edit.hover(this.holeAt(e.clientX, e.clientY), e.clientX, e.clientY); return; }
      ptr.set(e.pointerId, [e.clientX, e.clientY]);
      if (drag && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) drag.moved = true;
      if (drag && drag.kind !== 'orbit') {
        if (!drag.moved || !drag.from) return;
        const to = this.holeAt(e.clientX, e.clientY, true);
        if (!to) return;
        drag.to = to;
        const a = parseHole(drag.from), b = parseHole(to);
        const how = drag.kind === 'part' ? { dc: COLS.indexOf(b.col) - COLS.indexOf(a.col), dr: b.row - a.row, db: b.board - a.board } : { end: drag.end!, to };
        const next = drag.part && this.edit ? this.edit.propose(drag.part, how) : null;
        const moving = drag.kind === 'part' && drag.part && this.edit ? this.edit.group(drag.part) : drag.part ? [drag.part] : [];
        for (const b of this.parts) if (moving.includes(b.part)) b.group.visible = false;
        drag.hidden = moving;
        this.preview(next?.parts ?? null, !!next?.ok);
        this.edit?.say(next?.text ?? '', !!next?.ok, e.clientX, e.clientY);
        if (drag.kind === 'end') {
          if (!this.dragRing) { this.dragRing = new T.Mesh(new T.RingGeometry(0.3, 0.6, 24).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: AMBER, depthTest: false })); this.dragRing.renderOrder = 8; this.scene.add(this.dragRing); }
          this.dragRing.position.set(ox(b.board) + X[b.col], 0.05, b.row - 1);
        }
        return;
      }
      if (ptr.size === 1 && (e.shiftKey || e.buttons === 2)) this.panBy(e.clientX - prev[0], e.clientY - prev[1]);
      else if (ptr.size === 1) {
        this.goal.th -= (e.clientX - prev[0]) * 0.008;
        this.goal.ph = Math.max(0.03, Math.min(1.45, this.goal.ph - (e.clientY - prev[1]) * 0.006));
      } else if (ptr.size === 2) {
        const p = [...ptr.values()], d = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]);
        if (pinch) this.goal.r = Math.max(12, Math.min(this.maxR(), this.goal.r * (pinch / d)));
        pinch = d;
        /* Twee vingers samen verschuiven: het bord schuift mee. */
        this.panBy((e.clientX - prev[0]) / 2, (e.clientY - prev[1]) / 2);
      }
    });
    const up = (e: PointerEvent) => {
      const had = ptr.has(e.pointerId);
      ptr.delete(e.pointerId); pinch = 0;
      const d = drag;
      if (!had || !d || e.type === 'pointercancel') { cancel(); return; }
      cancel();
      if (!this.edit) return;
      if (!d.moved) { this.edit.tap(this.holeAt(e.clientX, e.clientY), d.part ?? this.partAt(e.clientX, e.clientY), !!d.add); return; }
      if (d.kind === 'part' && d.part && d.from && d.to) {
        const a = parseHole(d.from), b = parseHole(d.to);
        if (a.col !== b.col || a.row !== b.row || a.board !== b.board) this.edit.move(d.part, COLS.indexOf(b.col) - COLS.indexOf(a.col), b.row - a.row, b.board - a.board);
      }
      if (d.kind === 'end' && d.part && d.to && d.to !== d.from) this.edit.moveEnd(d.part, d.end!, d.to);
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('pointerleave', (e) => { if (!ptr.size && this.edit) this.edit.hover(null, e.clientX, e.clientY); });
    el.addEventListener('wheel', (e) => { e.preventDefault(); this.goal.r = Math.max(12, Math.min(this.maxR(), this.goal.r * (1 + Math.sign(e.deltaY) * 0.08))); }, { passive: false });
  }
  /** Schuift het beeld mee met de vinger, in de richting waarin de camera kijkt. */
  private panBy(dx: number, dy: number): void {
    const k = this.goal.r / Math.max(200, this.el.clientHeight) * 1.1, s = Math.sin(this.goal.th), c = Math.cos(this.goal.th);
    this.goal.x -= (dx * c + dy * s) * k; this.goal.z -= (-dx * s + dy * c) * k;
    this.goal.x = Math.max(-4, Math.min(BOARD_W * this.boards, this.goal.x)); this.goal.z = Math.max(-4, Math.min(this.rows + 4, this.goal.z));
  }
  /** In- of uitzoomen met de knoppen. */
  zoom(f: number): void { this.goal.r = Math.max(12, Math.min(this.maxR(), this.goal.r * f)); }
  private resize(): void {
    const w = this.el.clientWidth, h = this.el.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.cam.aspect = w / h;
    this.cam.updateProjectionMatrix();
  }
  private tick = (t: number): void => {
    this.raf = requestAnimationFrame(this.tick);
    const reduced = reducedMotion();
    const c = this.cur, g = this.goal, k = reduced ? 1 : 0.14;
    for (const key of ['th', 'ph', 'r', 'x', 'z'] as const) c[key] += (g[key] - c[key]) * k;
    this.cam.position.set(c.x + c.r * Math.sin(c.ph) * Math.sin(c.th), c.r * Math.cos(c.ph), c.z + c.r * Math.sin(c.ph) * Math.cos(c.th));
    this.cam.lookAt(c.x, 0, c.z);
    const pulse = reduced ? 0.5 : 0.38 + 0.3 * Math.sin(t * 0.005);
    for (const b of this.parts) if (b.hl) b.mats.forEach((m) => { m.emissiveIntensity = pulse; });
    for (const r of this.rings.children) ((r as T.Mesh).material as T.MeshBasicMaterial).opacity = reduced ? 0.9 : 0.55 + 0.45 * Math.sin(t * 0.005);
    this.moveFlow(t);
    this.renderer.render(this.scene, this.cam);
  };
  dispose(): void {
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.scene.traverse((o) => { if (o instanceof T.Mesh) o.geometry.dispose(); });
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}

