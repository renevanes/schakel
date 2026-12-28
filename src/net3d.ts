/**
 * Een neuraal netwerk in 3D: elke laag is een vlak met bollen, elke lijn een staafje. Je draait het met een vinger of de muis.
 * Hier staat alleen het tekenen; wat er te zien is, komt uit modellenlab-net.ts. Dit bestand laadt pas als iemand 3D kiest.
 */
import * as T from 'three';
import { reducedMotion } from './display-settings.ts';
import { MAX_STIP, plaatsen, type Beeld3 } from './net3d-core.ts';

const BLAUW = 0x3b82d6, ROOD = 0xe0483d, AMBER = 0xf0a400, OP = new T.Vector3(0, 1, 0);
/** Zo lang doet het voorbeeld over één laag, in milliseconden. */
const TEMPO = 1300;

export class Net3D {
  readonly el = document.createElement('div');
  private renderer: T.WebGLRenderer;
  private scene = new T.Scene();
  private cam = new T.PerspectiveCamera(38, 1, 0.1, 400);
  private net = new T.Group();
  private bol = new T.SphereGeometry(0.52, 28, 20);
  private staaf = new T.CylinderGeometry(1, 1, 1, 8, 1, true);
  private bollen: { mesh: T.Mesh<T.SphereGeometry, T.MeshStandardMaterial>; kies?: string }[] = [];
  private rand: T.Mesh<T.SphereGeometry, T.MeshBasicMaterial>;
  private vaag: T.InstancedMesh; private fel: T.InstancedMesh; private stippen: T.InstancedMesh;
  private routes: { van: T.Vector3; naar: T.Vector3; laag: number }[] = [];
  private tekst = document.createElement('div');
  private labels: { el: HTMLElement; op: T.Vector3 }[] = [];
  private beeld: Beeld3 | null = null;
  private vorm = '';
  private nu = { th: 0.4, ph: 0.28, r: 20 }; private doel = { ...this.nu }; private ver = 20;
  /** Waar je naar kijkt; schuiven verplaatst dit punt. */
  private mid = new T.Vector3(); private midDoel = new T.Vector3();
  private raf = 0; private zicht = true; private vorige = 0;
  /** Hoe ver het voorbeeld is, geteld in lagen. tot: stop daar. */
  private fase = 0; private tot = Infinity;
  /** Eén vinger schuift in plaats van draait. */
  schuift = false;
  /** Draait langzaam uit zichzelf. */
  vanzelf = false;
  private lopend = !reducedMotion();
  private ro: ResizeObserver; private io: IntersectionObserver;
  /** Gaat aan als het scherm weg is en alles is opgeruimd. */
  weg = false;

  private kies: (sleutel: string) => void;
  constructor(kies: (sleutel: string) => void) {
    this.kies = kies;
    this.renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.el.className = 'ml-net3d'; this.tekst.className = 'ml-net3d-tekst'; this.tekst.setAttribute('aria-hidden', 'true');
    this.el.append(this.renderer.domElement, this.tekst);
    const zon = new T.DirectionalLight(0xffffff, 1.7); zon.position.set(6, 14, 16);
    const staaf = (opacity: number): T.InstancedMesh => { const m = new T.InstancedMesh(this.staaf, new T.MeshStandardMaterial({ roughness: 0.6, transparent: opacity < 1, opacity, depthWrite: opacity === 1 }), 1); m.frustumCulled = false; return m; };
    this.vaag = staaf(0.38); this.fel = staaf(1);
    this.stippen = new T.InstancedMesh(new T.SphereGeometry(0.17, 12, 10), new T.MeshBasicMaterial({ color: AMBER }), MAX_STIP); this.stippen.frustumCulled = false; this.stippen.count = 0;
    this.rand = new T.Mesh(new T.SphereGeometry(0.66, 28, 20), new T.MeshBasicMaterial({ side: T.BackSide }));
    this.scene.add(new T.HemisphereLight(0xffffff, 0x8a8f99, 1.35), zon, this.net, this.vaag, this.fel, this.stippen, this.rand);
    this.bind();
    this.ro = new ResizeObserver(() => this.maat()); this.ro.observe(this.el);
    this.io = new IntersectionObserver((r) => { this.zicht = r[r.length - 1].isIntersecting; }); this.io.observe(this.el);
    this.raf = requestAnimationFrame(this.tik);
  }

  /** Toont een beeld. Heeft het dezelfde vorm als het vorige, dan veranderen alleen kleuren, diktes en getallen. */
  toon(b: Beeld3): void {
    this.staand = this.rechtop();
    const vorm = b.lagen.map((l) => l.bollen.length).join('-') + this.staand, css = getComputedStyle(this.el), kleur = (naam: string, anders: string): T.Color => new T.Color(css.getPropertyValue(naam).trim() || anders);
    const { punten, koppen } = plaatsen(b, this.staand), P = (l: number, i: number): T.Vector3 => new T.Vector3(...punten[l][i]);
    const nieuw = vorm !== this.vorm; this.beeld = b;
    if (nieuw) {
      this.vorm = vorm; this.net.clear(); this.bollen.forEach((x) => x.mesh.material.dispose()); this.bollen = [];
      b.lagen.forEach((l, li) => l.bollen.forEach((q, i) => {
        const mesh = new T.Mesh(this.bol, new T.MeshStandardMaterial({ roughness: 0.42 })); mesh.position.copy(P(li, i)); mesh.scale.setScalar(b.klein ? 0.62 : 1);
        this.net.add(mesh); this.bollen.push({ mesh, kies: q.kies });
      }));
    }
    const leeg = kleur('--surface', '#fff'), vol = new T.Color(AMBER), min = new T.Color(ROOD), plus = new T.Color(BLAUW); let nr = 0; this.rand.visible = false;
    b.lagen.forEach((l, li) => l.bollen.forEach((q, i) => {
      this.bollen[nr++].mesh.material.color.copy(leeg).lerp(b.klein ? (q.min ? min : plus) : vol, Math.min(1, q.aan) ** 0.7);
      if (q.nu) { this.rand.visible = true; this.rand.position.copy(P(li, i)); this.rand.scale.setScalar(b.klein ? 0.75 : 1); this.rand.material.color.copy(kleur('--brand', '#0b5c77')); }
    }));
    this.lijnen(this.vaag, b.lijnen.filter((x) => !x.nu), P); this.lijnen(this.fel, b.lijnen.filter((x) => x.nu), P);
    this.routes = [...b.lijnen].sort((x, y) => Number(!!y.nu) - Number(!!x.nu) || y.dik - x.dik).slice(0, b.klein ? 60 : MAX_STIP).map((x) => ({ van: P(x.laag, x.van), naar: P(x.laag + 1, x.naar), laag: x.laag }));
    this.schrijf(b, P, koppen);
    if (nieuw && this.el.clientWidth) { this.pas(); this.doel = { ...this.hoek(), r: this.ver }; this.nu = { ...this.doel }; this.mid.copy(this.midDoel); }
  }
  private staand = false;
  private stand: 'schuin' | 'voren' | 'opzij' = 'schuin';

  private lijnen(mesh: T.InstancedMesh, l: Beeld3['lijnen'], P: (l: number, i: number) => T.Vector3): void {
    const m = new T.Matrix4(), q = new T.Quaternion(), kleur = new T.Color();
    if (mesh.instanceMatrix.count < l.length) { mesh.instanceMatrix = new T.InstancedBufferAttribute(new Float32Array(l.length * 16), 16); mesh.instanceColor = null; }
    l.forEach((x, i) => {
      const a = P(x.laag, x.van), d = P(x.laag + 1, x.naar).sub(a), lang = d.length(), dik = 0.018 + 0.1 * x.dik;
      m.compose(a.addScaledVector(d, 0.5), q.setFromUnitVectors(OP, d.normalize()), new T.Vector3(dik, lang, dik));
      mesh.setMatrixAt(i, m); mesh.setColorAt(i, kleur.set(x.v < 0 ? ROOD : BLAUW));
    });
    mesh.count = l.length; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  /** De teksten staan als gewone tekst boven het beeld: zo blijven ze scherp en volgen ze de kleuren van de site. */
  private schrijf(b: Beeld3, P: (l: number, i: number) => T.Vector3, koppen: [number, number, number][]): void {
    const uit: [soort: string, tekst: string, op: T.Vector3][] = [];
    b.lagen.forEach((l, li) => {
      uit.push(['kop', l.kop + '\n' + l.sub, new T.Vector3(...koppen[li])]);
      l.bollen.forEach((q, i) => { if (q.tekst) uit.push(['getal', q.tekst, P(li, i)]); if (q.naam) uit.push(['naam', q.naam, P(li, i).add(new T.Vector3(0, -0.95, 0))]); });
    });
    for (const x of b.lijnen) if (x.nu && x.tekst) uit.push(['gewicht', x.tekst, P(x.laag, x.van).lerp(P(x.laag + 1, x.naar), 0.45)]);
    while (this.labels.length > uit.length) this.labels.pop()!.el.remove();
    uit.forEach(([soort, tekst, op], i) => {
      const l = this.labels[i] ?? { el: this.tekst.appendChild(document.createElement('span')), op }; this.labels[i] = l;
      l.op = op; if (l.el.className !== soort) l.el.className = soort; if (l.el.textContent !== tekst) l.el.textContent = tekst;
    });
  }

  /* ---------- Camera en bediening ---------- */
  /** Is het vak hoger dan breed, dan staat het netwerk rechtop: zo blijft het groot genoeg om te lezen. */
  private rechtop(): boolean { const w = this.el.clientWidth, h = this.el.clientHeight; return w && h ? w < h * 1.1 : this.staand; }
  private maat(): void {
    const w = this.el.clientWidth, h = this.el.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    if (!this.beeld) return;
    if (this.staand !== this.rechtop()) { this.toon(this.beeld); return; }
    const schaal = this.doel.r / this.ver; this.pas(); this.doel.r = this.ver * schaal;
  }
  private hoek(): { th: number; ph: number } { return { schuin: { th: 0.4, ph: this.staand && this.beeld?.lagen.some((l) => l.vlak) ? 0.6 : 0.28 }, voren: { th: 0, ph: 0 }, opzij: this.staand ? { th: 0.3, ph: 1 } : { th: 1, ph: 0.2 } }[this.stand]; }
  /** Zoekt de plek van de camera waarbij alle bollen en namen precies in het vak passen. */
  private pas(): void {
    const { th, ph } = this.hoek(), w = this.el.clientWidth, h = this.el.clientHeight, half = Math.tan((this.cam.fov * Math.PI) / 360), cam = this.cam.clone(), v = new T.Vector3(), mid = new T.Vector3(), rechts = new T.Vector3(), op = new T.Vector3();
    const straal = this.beeld?.klein ? 0.45 : 0.75, punten = [...this.bollen.map((x) => ({ op: x.mesh.position, x: 0, y: 0, straal })), ...this.labels.filter((l) => l.el.className === 'kop' || l.el.className === 'naam').map((l) => ({ op: l.op, x: l.el.offsetWidth / 2, y: l.el.offsetHeight / 2, straal: 0 }))];
    let r = 20;
    for (let keer = 0; keer < 24; keer++) {
      cam.position.set(Math.cos(ph) * Math.sin(th), Math.sin(ph), Math.cos(ph) * Math.cos(th)).multiplyScalar(r).add(mid); cam.lookAt(mid); cam.updateMatrixWorld(); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (const p of punten) {
        v.copy(p.op).applyMatrix4(cam.matrixWorldInverse); const k = h / 2 / half / Math.max(1, -v.z), dx = p.x + p.straal * k, dy = p.y + p.straal * k;
        x0 = Math.min(x0, v.x * k - dx); x1 = Math.max(x1, v.x * k + dx); y0 = Math.min(y0, v.y * k - dy); y1 = Math.max(y1, v.y * k + dy);
      }
      const eenheid = (r * half * 2) / h;
      cam.matrixWorld.extractBasis(rechts, op, v); mid.addScaledVector(rechts, ((x0 + x1) / 2) * eenheid).addScaledVector(op, ((y0 + y1) / 2) * eenheid);
      r = Math.max(6, Math.min(120, r * Math.max((x1 - x0) / (w - 20), (y1 - y0) / (h - 20))));
    }
    this.ver = r; this.midDoel.copy(mid);
  }
  zoom(f: number): void { this.doel.r = Math.max(this.ver * 0.35, Math.min(this.ver * 1.8, this.doel.r * f)); }
  /** Schuin geeft diepte; van voren zie je de lagen naast elkaar; van opzij kijk je door de lagen heen. */
  kijk(van: 'schuin' | 'voren' | 'opzij'): void { this.stand = van; this.pas(); this.doel = { ...this.hoek(), r: this.ver }; this.nu.th = Math.atan2(Math.sin(this.nu.th), Math.cos(this.nu.th)); this.vanzelf = false; }
  get loopt(): boolean { return this.lopend; }
  set loopt(aan: boolean) { this.lopend = aan; this.tot = Infinity; }
  /** Eén laag verder: het voorbeeld stopt halverwege de volgende laag. */
  stap(): void {
    const L = (this.beeld?.lagen.length ?? 2) - 1, nu = Math.floor(this.fase + 0.49), volgend = (this.lopend && this.fase % 1 < 0.5 ? Math.floor(this.fase) : nu) % L; this.lopend = false;
    if (volgend < this.fase - 0.01) this.fase = 0;
    this.tot = volgend + 0.5; if (reducedMotion()) this.fase = this.tot;
  }
  /** Schuift het beeld mee met de vinger. */
  schuif(dx: number, dy: number): void {
    const k = (2 * this.doel.r * Math.tan((this.cam.fov * Math.PI) / 360)) / Math.max(1, this.el.clientHeight), e = this.cam.matrixWorld.elements;
    this.midDoel.x += (-dx * e[0] + dy * e[4]) * k; this.midDoel.y += (-dx * e[1] + dy * e[5]) * k; this.midDoel.z += (-dx * e[2] + dy * e[6]) * k; this.midDoel.clampLength(0, this.ver);
  }
  draai(dx: number, dy: number): void { this.doel.th -= dx * 0.008; this.doel.ph = Math.max(-1.4, Math.min(1.4, this.doel.ph + dy * 0.006)); }
  private bind(): void {
    const el = this.renderer.domElement, vingers = new Map<number, [number, number]>(); let knijp = 0, begin: [number, number] | null = null;
    el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); vingers.set(e.pointerId, [e.clientX, e.clientY]); knijp = 0; begin = vingers.size === 1 ? [e.clientX, e.clientY] : null; });
    el.addEventListener('pointermove', (e) => {
      const oud = vingers.get(e.pointerId);
      if (!oud) return;
      vingers.set(e.pointerId, [e.clientX, e.clientY]);
      if (begin && Math.hypot(e.clientX - begin[0], e.clientY - begin[1]) > 6) begin = null;
      if (vingers.size === 1) { if (begin) return; if (this.schuift || e.shiftKey || e.buttons === 2) this.schuif(e.clientX - oud[0], e.clientY - oud[1]); else this.draai(e.clientX - oud[0], e.clientY - oud[1]); return; }
      const [a, b] = [...vingers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (knijp && d) this.zoom(knijp / d); knijp = d;
      this.schuif((e.clientX - oud[0]) / 2, (e.clientY - oud[1]) / 2);
    });
    const los = (e: PointerEvent): void => { vingers.delete(e.pointerId); knijp = 0; if (begin && e.type === 'pointerup') this.tik_(e.clientX, e.clientY); begin = null; };
    el.addEventListener('pointerup', los); el.addEventListener('pointercancel', los);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('wheel', (e) => { e.preventDefault(); this.zoom(1 + Math.sign(e.deltaY) * 0.08); }, { passive: false });
  }
  /** Het neuron dat het dichtst bij de tik ligt, ruim genomen voor een vinger. */
  private tik_(x: number, y: number): void {
    const r = this.renderer.domElement.getBoundingClientRect(), v = new T.Vector3(); let best = 30, sleutel = '';
    for (const b of this.bollen) {
      if (!b.kies) continue;
      v.copy(b.mesh.position).project(this.cam);
      const d = Math.hypot(((v.x + 1) / 2) * r.width + r.left - x, ((1 - v.y) / 2) * r.height + r.top - y);
      if (d < best) { best = d; sleutel = b.kies; }
    }
    if (sleutel) this.kies(sleutel);
  }
  private tik = (tijd: number): void => {
    if (!this.el.isConnected) { this.ruimOp(); return; }
    this.raf = requestAnimationFrame(this.tik);
    const dt = Math.min(60, tijd - (this.vorige || tijd)); this.vorige = tijd;
    if (!this.zicht || !this.beeld) return;
    const rustig = reducedMotion(), k = rustig ? 1 : 0.16, { nu, doel } = this;
    for (const s of ['th', 'ph', 'r'] as const) nu[s] += (doel[s] - nu[s]) * k;
    if (this.vanzelf) doel.th += dt * 0.0004;
    const c = this.mid.lerp(this.midDoel, k);
    this.cam.position.set(c.x + nu.r * Math.cos(nu.ph) * Math.sin(nu.th), c.y + nu.r * Math.sin(nu.ph), c.z + nu.r * Math.cos(nu.ph) * Math.cos(nu.th)); this.cam.lookAt(c);
    /* Het voorbeeld gaat laag voor laag door het netwerk, met een korte rust aan het eind. */
    const m = new T.Matrix4(), rondes = this.beeld.lagen.length - 1 + 0.6; let n = 0;
    if (this.lopend) this.fase = (this.fase + dt / TEMPO) % rondes; else if (this.fase < this.tot && this.tot < Infinity) this.fase = Math.min(this.tot, this.fase + dt / TEMPO);
    const plek = this.fase;
    for (const r of this.routes) if (Math.floor(plek) === r.laag) this.stippen.setMatrixAt(n++, m.setPosition(r.van.clone().lerp(r.naar, plek - r.laag)));
    this.stippen.count = n; this.stippen.instanceMatrix.needsUpdate = true;
    this.renderer.render(this.scene, this.cam);
    const w = this.el.clientWidth, h = this.el.clientHeight, v = new T.Vector3();
    for (const l of this.labels) { v.copy(l.op).project(this.cam); l.el.style.transform = 'translate(' + (((v.x + 1) / 2) * w).toFixed(1) + 'px,' + (((1 - v.y) / 2) * h).toFixed(1) + 'px) translate(-50%,-50%)'; l.el.hidden = v.z > 1; }
  };
  private ruimOp(): void {
    this.weg = true; cancelAnimationFrame(this.raf); this.ro.disconnect(); this.io.disconnect();
    this.scene.traverse((o) => { if (o instanceof T.Mesh) { o.geometry.dispose(); (o.material as T.Material).dispose(); } });
    this.renderer.dispose(); this.renderer.forceContextLoss();
  }
}
