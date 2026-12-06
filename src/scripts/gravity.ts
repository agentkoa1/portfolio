// Gravity switch: the homepage loses gravity. Every letter, the island nav, cards and
// lines become physics bodies and fall onto the bottom of the screen. Elements stay in
// the DOM flow; only `transform` moves them, so switching off restores everything exactly.
import type MatterNS from 'matter-js';

type Piece = { el: HTMLElement; body: MatterNS.Body; x0: number; y0: number; transition: string };

let Matter: typeof MatterNS | null = null;
let state: {
  engine: MatterNS.Engine;
  pieces: Piece[];
  split: { el: HTMLElement; html: string }[];
  overlay: HTMLElement;
  walls: MatterNS.Body[];
  raf: number;
  onResize: () => void;
  scrollY: number;
} | null = null;
let reducedOn = false;

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const SOLIDS = '.island, [data-gravity-zone] [data-g-solid], [data-gravity-zone] [data-row] .bg-placeholder.overflow-hidden';
const TEXTS = '[data-gravity-zone] :is(h1, h2, p)';
const shown = (el: Element) => el.getClientRects().length > 0 && !el.closest('[aria-hidden="true"]:not([data-g-solid])');

// Wrap every visible character in its own span (words kept together so lines wrap the same).
function splitText(el: HTMLElement, skip: Set<Element>) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => {
      for (let p = n.parentElement; p && p !== el; p = p.parentElement) if (skip.has(p)) return NodeFilter.FILTER_REJECT;
      return n.textContent!.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const node of nodes) {
    // One wrapper per text node, so flex parents (e.g. the tag line) still see a single item.
    const frag = document.createElement('span');
    for (const part of node.textContent!.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) { frag.append(part); continue; }
      const word = document.createElement('span');
      word.className = 'g-word';
      for (const ch of part) {
        const c = document.createElement('span');
        c.className = 'g-char';
        c.textContent = ch;
        word.append(c);
      }
      frag.append(word);
    }
    node.replaceWith(frag);
  }
}

export async function enable() {
  if (state || reducedOn) return;
  if (reduced()) return dropSimple(true);
  if (!Matter) { const mod: any = await import('matter-js'); Matter = mod.default ?? mod; }
  const { Engine, Bodies, Composite, Mouse, MouseConstraint } = Matter!;

  const root = document.documentElement;
  const W = innerWidth, H = innerHeight;

  // 1. Split text.
  const solids = [...document.querySelectorAll<HTMLElement>(SOLIDS)].filter(shown);
  const skip = new Set<Element>(solids);
  const texts = [...document.querySelectorAll<HTMLElement>(TEXTS)].filter((el) => shown(el) && !solids.some((s) => s.contains(el)));
  const split = texts.map((el) => ({ el, html: el.innerHTML }));
  texts.forEach((el) => splitText(el, skip));

  // 2. Measure (only what is on screen or above it; things below the fold stay put).
  const chars = texts.flatMap((el) => [...el.querySelectorAll<HTMLElement>('.g-char')]);
  const engine = Engine.create({ enableSleeping: true });
  engine.gravity.y = 1.1;
  const pieces: Piece[] = [];
  const fontSize = new Map<Element, number>();

  const add = (el: HTMLElement, r: DOMRect, h: number, opts: MatterNS.IChamferableBodyDefinition) => {
    if (r.top > H || r.width < 1) return;
    const x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
    const body = Bodies.rectangle(x0, y0, Math.max(r.width, 2), Math.max(h, 2), opts);
    pieces.push({ el, body, x0, y0, transition: el.style.transition });
  };

  for (const el of solids) {
    const r = el.getBoundingClientRect();
    add(el, r, r.height, { restitution: 0.2, friction: 0.5, density: 0.002, chamfer: { radius: Math.min(8, r.height / 2 - 0.1) } });
  }
  for (const el of chars) {
    const p = el.parentElement!.parentElement!;
    if (!fontSize.has(p)) fontSize.set(p, parseFloat(getComputedStyle(p).fontSize));
    const r = el.getBoundingClientRect();
    // The glyph is smaller than its line box; a tighter body lets letters rest on each other.
    add(el, r, fontSize.get(p)! * 0.78, { restitution: 0.35, friction: 0.3, density: 0.001 });
  }

  // 3. Floor and walls, matched to the viewport.
  const T = 200;
  const walls = [
    Bodies.rectangle(W / 2, H + T / 2, W * 3, T, { isStatic: true }),
    Bodies.rectangle(-T / 2, 0, T, H * 6, { isStatic: true }),
    Bodies.rectangle(W + T / 2, 0, T, H * 6, { isStatic: true }),
  ];
  Composite.add(engine.world, [...walls, ...pieces.map((p) => p.body)]);

  // 4. Grab-and-throw layer (sits above the page, below the switch cards).
  const overlay = document.createElement('div');
  overlay.className = 'g-overlay';
  document.body.append(overlay);
  const mouse = Mouse.create(overlay);
  // Matter blocks page wheel scrolling on the mouse element; scrolling is locked anyway.
  Composite.add(engine.world, MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2, render: { visible: false } } as any }));

  pieces.forEach((p) => { p.el.style.transition = 'none'; p.el.style.willChange = 'transform'; });
  const scrollY = window.scrollY;
  root.classList.add('g-on');

  // Little random nudge so the fall feels alive, not like one sheet dropping.
  pieces.forEach((p) => Matter!.Body.setAngularVelocity(p.body, (Math.random() - 0.5) * 0.04));

  let last = performance.now();
  const tick = (now: number) => {
    // Fixed 1/60s steps driven by real time, so slow frames don't turn into slow motion.
    let acc = Math.min(now - last, 100);
    last = now;
    while (acc > 0) { Engine.update(engine, Math.min(acc, 1000 / 60)); acc -= 1000 / 60; }
    for (const p of pieces) {
      const b = p.body;
      if (b.isSleeping) continue;
      p.el.style.transform = `translate(${b.position.x - p.x0}px, ${b.position.y - p.y0}px) rotate(${b.angle}rad)`;
    }
    state!.raf = requestAnimationFrame(tick);
  };

  const onResize = () => {
    const w = innerWidth, h = innerHeight;
    Matter!.Body.setPosition(walls[0], { x: w / 2, y: h + T / 2 });
    Matter!.Body.setPosition(walls[2], { x: w + T / 2, y: 0 });
    pieces.forEach((p) => Matter!.Sleeping.set(p.body, false));
  };
  addEventListener('resize', onResize);

  state = { engine, pieces, split, overlay, walls, raf: requestAnimationFrame(tick), onResize, scrollY };
}

// Float everything back to where it started, then restore the DOM.
export async function disable() {
  if (reducedOn) return dropSimple(false);
  if (!state) return;
  const s = state;
  cancelAnimationFrame(s.raf);
  removeEventListener('resize', s.onResize);
  s.overlay.remove();

  const from = s.pieces.map((p) => ({ dx: p.body.position.x - p.x0, dy: p.body.position.y - p.y0, a: p.body.angle }));
  const D = 800;
  const ease = (t: number) => 1 - Math.pow(1 - t, 4);
  await new Promise<void>((done) => {
    const t0 = performance.now();
    const step = (now: number) => {
      s.pieces.forEach((p, i) => {
        // Slight stagger so letters lift back in a wave.
        const t = Math.min(Math.max((now - t0 - (i % 40) * 4) / D, 0), 1);
        const k = 1 - ease(t);
        const f = from[i];
        p.el.style.transform = `translate(${f.dx * k}px, ${f.dy * k}px) rotate(${f.a * k}rad)`;
      });
      if (now - t0 < D + 160) requestAnimationFrame(step);
      else done();
    };
    requestAnimationFrame(step);
  });
  reset();
}

// Instant restore (also used when leaving the page).
export function reset() {
  if (reducedOn) { dropSimple(false, true); return; }
  if (!state) return;
  const s = state;
  state = null;
  cancelAnimationFrame(s.raf);
  removeEventListener('resize', s.onResize);
  s.overlay.remove();
  Matter?.Engine.clear(s.engine);
  s.pieces.forEach((p) => { p.el.style.transform = ''; p.el.style.willChange = ''; p.el.style.transition = p.transition; if (p.el.getAttribute('style') === '') p.el.removeAttribute('style'); });
  s.split.forEach(({ el, html }) => { el.innerHTML = html; });
  document.documentElement.classList.remove('g-on');
}

// Reduced motion: a short fade-and-drop, no physics.
function dropSimple(on: boolean, instant = false) {
  reducedOn = on;
  const els = [...document.querySelectorAll<HTMLElement>('.island, [data-gravity-zone]')];
  els.forEach((el) => {
    el.style.transition = instant ? 'none' : 'translate 300ms ease, opacity 300ms ease';
    el.style.translate = on ? '0 24px' : '';
    el.style.opacity = on ? '0.15' : '';
  });
}
