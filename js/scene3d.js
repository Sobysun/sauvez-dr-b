// Décors 3D procéduraux (low-poly) avec Three.js. Aucun fichier externe : tout est modélisé ici.
import * as THREE from 'three';

const mat = (color, opts = {}) => new THREE.MeshLambertMaterial({ color, flatShading: true, ...opts });
const box = (w, h, d, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.castShadow = o.receiveShadow = true; return o; };
const cyl = (rt, rb, h, m, seg = 12) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.castShadow = o.receiveShadow = true; return o; };
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const plane = (w, h, tex, emissive = false) => new THREE.Mesh(new THREE.PlaneGeometry(w, h),
  emissive ? new THREE.MeshBasicMaterial({ map: tex }) : new THREE.MeshLambertMaterial({ map: tex }));

// ---------- Mobilier et personnages ----------
function chair(m) {
  const g = new THREE.Group();
  g.add(at(box(0.42, 0.04, 0.42, m), 0, 0.45, 0));
  g.add(at(box(0.42, 0.42, 0.04, m), 0, 0.68, 0.2));
  const leg = mat(0x333a44);
  [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]].forEach(([x, z]) => g.add(at(cyl(0.015, 0.015, 0.45, leg, 6), x, 0.225, z)));
  return g;
}
function table(w, d, top, leg) {
  const g = new THREE.Group();
  g.add(at(box(w, 0.04, d, top), 0, 0.74, 0));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(at(box(0.04, 0.72, 0.04, leg), sx * (w / 2 - 0.05), 0.36, sz * (d / 2 - 0.05))));
  return g;
}
function robot(color, i) {
  const g = new THREE.Group();
  const body = mat(color), dark = mat(0x2b2f36), eye = new THREE.MeshBasicMaterial({ color: 0x7cf7ff });
  const kinds = i % 4;
  g.add(at(cyl(0.22, 0.28, 0.12, dark, 10), 0, 0.06, 0));
  if (kinds === 0) { g.add(at(box(0.42, 0.55, 0.32, body), 0, 0.45, 0)); g.add(at(box(0.34, 0.3, 0.3, body), 0, 0.9, 0)); }
  else if (kinds === 1) { g.add(at(cyl(0.2, 0.24, 0.6, body, 10), 0, 0.42, 0)); g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), body), 0, 0.86, 0)); }
  else if (kinds === 2) { g.add(at(box(0.5, 0.42, 0.36, body), 0, 0.38, 0)); g.add(at(box(0.3, 0.22, 0.26, body), 0, 0.74, 0)); g.add(at(cyl(0.01, 0.01, 0.3, dark, 4), 0, 1.0, 0)); g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), eye), 0, 1.16, 0)); }
  else { g.add(at(cyl(0.16, 0.26, 0.7, body, 6), 0, 0.47, 0)); g.add(at(box(0.3, 0.24, 0.28, body), 0, 0.94, 0)); }
  const hy = kinds === 1 ? 0.88 : kinds === 2 ? 0.76 : kinds === 0 ? 0.92 : 0.96;
  g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), eye), -0.08, hy, 0.15));
  g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), eye), 0.08, hy, 0.15));
  // bras
  g.add(at(box(0.07, 0.36, 0.07, dark), -0.3, 0.5, 0)); g.add(at(box(0.07, 0.36, 0.07, dark), 0.3, 0.5, 0));
  return g;
}

// ---------- Textures dessinées ----------
const boardTex = () => canvasTex(1024, 340, (g, w, h) => {
  g.fillStyle = '#f4f6f2'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#2251a3'; g.fillStyle = '#2251a3'; g.lineWidth = 3;
  g.font = 'italic 40px Georgia'; g.fillText('TD n°4 — Second degré', 320, 60);
  g.font = '34px Georgia'; g.fillText('f(x) = ax² + bx + c', 60, 140); g.fillText('Δ = b² − 4ac', 60, 200);
  g.fillStyle = '#b3261e'; g.font = 'bold 36px Georgia'; g.fillText('π ≈ 3 !!  — L\'Approximateur', 520, 230);
  g.beginPath(); g.moveTo(520, 245); g.lineTo(940, 245); g.strokeStyle = '#b3261e'; g.stroke();
  g.fillStyle = '#2251a3'; g.font = '30px Georgia'; g.fillText('∫ ... (à suivre)', 60, 290);
});
const clockTex = () => canvasTex(256, 256, (g) => {
  g.fillStyle = '#fff'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill();
  g.lineWidth = 10; g.strokeStyle = '#222'; g.stroke();
  g.fillStyle = '#111'; g.font = 'bold 22px monospace'; g.textAlign = 'center';
  for (let k = 1; k <= 12; k++) { const a = k * Math.PI / 6; g.fillText(k, 128 + 92 * Math.sin(a), 136 - 92 * Math.cos(a)); }
  g.fillStyle = '#0b3'; g.fillRect(70, 150, 116, 34); g.fillStyle = '#9f9'; g.font = '20px monospace'; g.fillText('f(t)=?', 128, 174);
  g.strokeStyle = '#111'; g.lineWidth = 6; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 50); g.moveTo(128, 128); g.lineTo(175, 128); g.stroke();
});
const planTex = () => canvasTex(512, 384, (g, w, h) => {
  g.fillStyle = '#e9f0f7'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#9bb'; g.lineWidth = 1; for (let x = 0; x < w; x += 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = '#1b3b6f'; g.lineWidth = 6; g.beginPath(); g.moveTo(90, 300); g.lineTo(250, 110); g.lineTo(430, 290); g.stroke();
  g.fillStyle = '#c0392b'; [[90, 300, 'A'], [250, 110, 'B'], [430, 290, 'C']].forEach(([x, y, l]) => { g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); g.font = 'bold 30px sans-serif'; g.fillText(l, x + 12, y - 12); });
  g.fillStyle = '#1b3b6f'; g.font = 'bold 28px sans-serif'; g.fillText('PLAN DU SOUS-SOL', 120, 40);
});
const label = (txt, w = 256, h = 64, bg = '#1d2733', fg = '#ffd166', font = 'bold 30px sans-serif') => canvasTex(w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2);
});
const screenTex = (lines) => canvasTex(512, 320, (g, w, h) => {
  g.fillStyle = '#04140a'; g.fillRect(0, 0, w, h); g.fillStyle = '#39ff88'; g.font = '26px monospace';
  lines.forEach((l, k) => g.fillText(l, 24, 50 + k * 40));
});

// ---------- Scènes ----------
function buildSalle() {
  const S = new THREE.Group(); const hot = {}; const views = {};
  const W = 12, D = 9, H = 3.2;
  const wall = mat(0xf1e9da), floor = mat(0x9fb1c1), ceil = mat(0xfafafa);
  const f = box(W, 0.1, D, floor); at(f, 0, -0.05, 0); S.add(f);
  S.add(at(box(W, 0.1, D, ceil), 0, H, 0));
  S.add(at(box(W, H, 0.1, wall), 0, H / 2, -D / 2)); S.add(at(box(W, H, 0.1, wall), 0, H / 2, D / 2));
  S.add(at(box(0.1, H, D, wall), -W / 2, H / 2, 0)); S.add(at(box(0.1, H, D, wall), W / 2, H / 2, 0));
  // plinthes
  const pl = mat(0x5b6470); S.add(at(box(W, 0.12, 0.12, pl), 0, 0.06, -D / 2 + 0.06)); S.add(at(box(W, 0.12, 0.12, pl), 0, 0.06, D / 2 - 0.06));
  // fenêtres
  const glass = new THREE.MeshBasicMaterial({ color: 0xbfe3ff });
  for (let z = -2.6; z <= 2.6; z += 2.6) { S.add(at(box(0.05, 1.4, 1.8, glass), -W / 2 + 0.06, 1.7, z)); S.add(at(box(0.08, 1.5, 0.08, mat(0x777777)), -W / 2 + 0.08, 1.7, z)); }
  // néons
  const neon = new THREE.MeshBasicMaterial({ color: 0xffffff });
  [[-3, -2], [3, -2], [-3, 2], [3, 2]].forEach(([x, z]) => S.add(at(box(1.2, 0.04, 0.3, neon), x, H - 0.04, z)));
  // tableau
  const board = plane(4.4, 1.46, boardTex()); at(board, 0, 1.65, -D / 2 + 0.07); S.add(board);
  S.add(at(box(4.6, 1.6, 0.04, mat(0x8a8f96)), 0, 1.65, -D / 2 + 0.04));
  // plan punaisé
  const plan = plane(1.1, 0.82, planTex()); at(plan, -3.55, 1.6, -D / 2 + 0.07); S.add(plan); hot.plan = plan;
  // horloge
  const clock = new THREE.Group(); clock.add(cyl(0.3, 0.3, 0.06, mat(0x222222), 24)); const face = new THREE.Mesh(new THREE.CircleGeometry(0.27, 24), new THREE.MeshBasicMaterial({ map: clockTex() })); face.position.y = 0.031; face.rotation.x = -Math.PI / 2; clock.add(face);
  clock.rotation.x = Math.PI / 2; at(clock, 0, 2.75, -D / 2 + 0.09); S.add(clock); hot.horloge = clock;
  // bureau de Dr B.
  const desk = new THREE.Group(); const wood = mat(0x8b5a2b), wood2 = mat(0x6e4420);
  desk.add(at(box(2, 0.06, 0.85, wood), 0, 0.76, 0)); desk.add(at(box(0.06, 0.73, 0.8, wood2), -0.95, 0.37, 0)); desk.add(at(box(0.06, 0.73, 0.8, wood2), 0.95, 0.37, 0)); desk.add(at(box(1.9, 0.6, 0.04, wood2), 0, 0.45, -0.38));
  const drawer = new THREE.Group(); drawer.add(box(0.6, 0.18, 0.04, mat(0xa06a35))); drawer.add(at(box(0.16, 0.03, 0.04, mat(0xd4d4d4)), 0, 0, 0.03)); at(drawer, 0.55, 0.62, 0.43); desk.add(drawer); hot.tiroir = drawer;
  // objets du bureau
  const pot = new THREE.Group(); pot.add(cyl(0.06, 0.05, 0.13, mat(0x3a6ea5), 10)); [[-0.02, 0x2a9d8f], [0.02, 0xe9c46a], [0, 0xe76f51]].forEach(([x, c], k) => { const p = cyl(0.008, 0.008, 0.2, mat(c), 6); at(p, x, 0.08, (k - 1) * 0.02); p.rotation.z = x * 6; pot.add(p); });
  at(pot, -0.75, 0.86, 0.1); desk.add(pot); hot.pot = pot;
  const copies = new THREE.Group(); for (let k = 0; k < 6; k++) { const c = box(0.3, 0.012, 0.42, mat(0xffffff)); at(c, (k % 2) * 0.01, 0.8 + k * 0.013, 0); c.rotation.y = (k - 3) * 0.04; copies.add(c); }
  at(copies, -0.35, 0, 0.05); desk.add(copies); hot.copies = copies;
  const tab = new THREE.Group(); tab.add(box(0.36, 0.02, 0.26, mat(0x1a1a1a))); const scr = plane(0.32, 0.22, label('🔒 PIN', 256, 176, '#0e2238', '#7cf7ff', 'bold 44px sans-serif'), true); scr.rotation.x = -Math.PI / 2; scr.position.y = 0.012; tab.add(scr);
  const note = plane(0.08, 0.08, label('?', 64, 64, '#ffe066', '#333', 'bold 40px sans-serif')); note.rotation.x = -Math.PI / 2; at(note, 0.15, 0.013, 0.1); tab.add(note);
  at(tab, 0.35, 0.8, 0.05); desk.add(tab); hot.tablette = tab;
  const mug = new THREE.Group(); mug.add(cyl(0.045, 0.04, 0.1, mat(0xffffff), 12)); const cof = new THREE.Mesh(new THREE.CircleGeometry(0.04, 12), mat(0x3b2412)); cof.rotation.x = -Math.PI / 2; cof.position.y = 0.045; mug.add(cof);
  at(mug, 0.8, 0.84, 0.15); desk.add(mug);
  const plate = plane(0.4, 0.1, label('Dr B.', 256, 64, '#20262e', '#f1f1f1')); at(plate, 0, 0.62, 0.435); desk.add(plate);
  at(desk, 1.6, 0, -3.1); S.add(desk);
  // tables et chaises
  const top = mat(0xc9d6df), leg = mat(0x4a5563), seat = mat(0x2a9d8f);
  for (let r = 0; r < 3; r++) for (let c = -1; c <= 1; c += 2) {
    const t = table(2.2, 0.7, top, leg); at(t, c * 2.3, 0, -0.9 + r * 1.6); S.add(t);
    [-0.5, 0.5].forEach((dx) => { const ch = chair(seat); at(ch, c * 2.3 + dx, 0, -0.9 + r * 1.6 + 0.55); S.add(ch); });
  }
  // casiers
  const lockers = new THREE.Group(); const lm = mat(0x6c8ebf), ld = mat(0x2e3a4d);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const l = box(0.06, 0.5, 0.5, lm); at(l, 0, 0.5 + i * 0.55, -0.85 + j * 0.56); lockers.add(l); lockers.add(at(box(0.02, 0.1, 0.05, ld), -0.04, 0.5 + i * 0.55, -0.85 + j * 0.56 + 0.17)); }
  lockers.add(at(box(0.4, 1.75, 2.3, mat(0x50627a)), 0.22, 0.98, 0));
  at(lockers, W / 2 - 0.5, 0, 0.6); S.add(lockers); hot.casiers = lockers;
  // robots
  const robots = new THREE.Group(); [0xe76f51, 0xe9c46a, 0x8ab17d, 0x9b8ec4].forEach((c, k) => { const r = robot(c, k); at(r, k * 0.85, 0, 0); r.rotation.y = Math.PI + (k - 1.5) * 0.15; robots.add(r); });
  at(robots, 1.2, 0, 3.4); S.add(robots); hot.robots = robots;
  // porte + digicode
  const door = new THREE.Group(); door.add(box(1.05, 2.15, 0.08, mat(0x4d6a8a))); door.add(at(box(0.08, 0.04, 0.1, mat(0xcccccc)), 0.4, 0, -0.06));
  const sign = plane(0.8, 0.18, label('SOUS-SOL', 256, 58, '#c0392b', '#fff')); sign.rotation.y = Math.PI; at(sign, 0, 1.25, -0.05); door.add(sign);
  const pad = new THREE.Group(); pad.add(box(0.2, 0.3, 0.05, mat(0x222831))); const pscr = plane(0.16, 0.08, label('ERREUR', 128, 64, '#300', '#f55', 'bold 26px monospace'), true); pscr.rotation.y = Math.PI; at(pscr, 0, 0.08, -0.03); pad.add(pscr);
  at(pad, -0.85, 0.2, 0); door.add(pad);
  at(door, -3.8, 1.075, D / 2 - 0.06); S.add(door); hot.porte = door;
  // vues
  views.start = { pos: [0.9, 1.65, 1.6], target: [1.2, 0.9, -3.2] };
  // éclairage
  S.add(new THREE.HemisphereLight(0xfffaf0, 0x9aa8b8, 2.4));
  S.add(new THREE.AmbientLight(0xffffff, 0.35));
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.2); sun.position.set(-6, 7, 3); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 25 }); S.add(sun);
  return { group: S, hot, views, bg: 0xdfe6ec };
}

function buildCouloir() {
  const S = new THREE.Group(); const hot = {}; const views = {};
  const W = 3.4, L = 16, H = 3;
  const wall = mat(0x9aa0a6), floor = mat(0x555b61);
  S.add(at(box(W, 0.1, L, floor), 0, -0.05, -L / 2 + 2));
  S.add(at(box(W, 0.1, L, mat(0x6b7178)), 0, H, -L / 2 + 2));
  S.add(at(box(0.1, H, L, wall), -W / 2, H / 2, -L / 2 + 2)); S.add(at(box(0.1, H, L, wall), W / 2, H / 2, -L / 2 + 2));
  S.add(at(box(W, H, 0.1, wall), 0, H / 2, 2));
  // tuyaux
  const pipe = mat(0xb87333), pipe2 = mat(0x3d5a80);
  [-1.2, -0.9].forEach((x, k) => { const p = cyl(0.06, 0.06, L, k ? pipe2 : pipe, 8); p.rotation.x = Math.PI / 2; at(p, x, H - 0.25, -L / 2 + 2); S.add(p); });
  // lampes
  const lamp = new THREE.MeshBasicMaterial({ color: 0xfff1b8 });
  for (let z = 0; z > -13; z -= 4) { S.add(at(box(0.5, 0.05, 0.25, lamp), 0.5, H - 0.03, z)); const pl = new THREE.PointLight(0xffe7a8, 6, 7); pl.position.set(0.5, H - 0.4, z); S.add(pl); }
  // carton
  const carton = new THREE.Group(); carton.add(box(0.7, 0.45, 0.5, mat(0xc49a6c))); carton.add(at(box(0.72, 0.02, 0.06, mat(0xd9c39a)), 0, 0.23, 0));
  const ct = plane(0.3, 0.15, label('FRAGILE ?', 256, 128, '#c49a6c', '#5a3', 'bold 38px sans-serif')); at(ct, 0, 0.05, 0.252); carton.add(ct);
  at(carton, -0.9, 0.225, -2.2); carton.rotation.y = 0.3; S.add(carton); hot.carton = carton;
  // terminal
  const term = new THREE.Group(); term.add(at(table(1.1, 0.6, mat(0x7a7f86), mat(0x333)), 0, 0, 0)); const mon = box(0.55, 0.42, 0.1, mat(0x1d1f22)); at(mon, 0, 1.0, -0.1); term.add(mon);
  const ms = plane(0.5, 0.36, screenTex(['> JOURNAL', 'x  y', '...', '> prolonger', '  jusqu\'a x=20']), true); at(ms, 0, 1.0, -0.045); term.add(ms);
  at(term, 1.05, 0, -5.2); term.rotation.y = -Math.PI / 2; S.add(term); hot.terminal = term;
  // trousseaux
  const badges = new THREE.Group(); badges.add(box(0.05, 0.7, 1.1, mat(0x8c7b6b)));
  [-0.35, 0, 0.35].forEach((z, k) => { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 14), mat(0xd4af37)); ring.rotation.y = Math.PI / 2; at(ring, 0.05, 0.15, z); badges.add(ring);
    for (let b = 0; b < 3; b++) { const c = box(0.01, 0.12, 0.08, mat([0xe63946, 0x457b9d, 0x2a9d8f][k])); at(c, 0.06, 0.0 - b * 0.02, z + (b - 1) * 0.04); badges.add(c); }
    const t = plane(0.18, 0.08, label(`T${k + 1}`, 128, 64, '#222', '#fff')); t.rotation.y = Math.PI / 2; at(t, 0.04, -0.22, z); badges.add(t); });
  at(badges, -W / 2 + 0.08, 1.5, -8.2); S.add(badges); hot.badges = badges;
  // porte finale et écran
  const fd = new THREE.Group(); fd.add(box(1.4, 2.4, 0.1, mat(0x2d3142))); const scr = plane(1.0, 0.6, screenTex(['ACCES REFUSE', 'Badge requis', '', '-- L\'Approximateur']), true); at(scr, 0, 0.2, 0.06); fd.add(scr);
  at(fd, 0, 1.2, -13.6); S.add(fd); hot.ecran = fd;
  views.start = { pos: [0, 1.65, 1.2], target: [0, 1.3, -8] };
  S.add(new THREE.HemisphereLight(0xdde6f0, 0x444444, 1.6));
  return { group: S, hot, views, bg: 0x1d2228 };
}

// ---------- Moteur de rendu ----------
export class World {
  constructor(canvas, onPick) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.r.outputColorSpace = THREE.SRGBColorSpace;
    this.cam = new THREE.PerspectiveCamera(62, 1, 0.05, 60);
    this.scene = new THREE.Scene();
    this.defs = { salle: buildSalle, couloir: buildCouloir };
    this.cache = {}; this.onPick = onPick; this.marker = this.makeMarker();
    this.yaw = 0; this.pitch = 0; this.tween = null; this.clock = new THREE.Clock();
    this.ray = new THREE.Raycaster(); this.ptr = new THREE.Vector2();
    this.bindInput(canvas); this.resize(); window.addEventListener('resize', () => this.resize());
    this.r.setAnimationLoop(() => this.frame());
  }
  makeMarker() {
    const g = new THREE.Group();
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.09), new THREE.MeshBasicMaterial({ color: 0xffd166 }));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.012, 6, 24), new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.7 }));
    ring.rotation.x = Math.PI / 2; ring.position.y = -0.18; g.add(m, ring); g.visible = false; return g;
  }
  load(name) {
    if (!this.cache[name]) this.cache[name] = this.defs[name]();
    const s = this.cache[name];
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(s.bg); this.scene.fog = new THREE.Fog(s.bg, 12, 30);
    this.scene.add(s.group); this.scene.add(this.marker); this.cur = s; this.curName = name;
    const v = s.views.start; this.base = { pos: new THREE.Vector3(...v.pos), target: new THREE.Vector3(...v.target) };
    this.cam.position.copy(this.base.pos); this.yaw = 0; this.pitch = 0; this.lookTarget = this.base.target.clone(); this.applyLook();
  }
  setMarker(objName) {
    this.scene.updateMatrixWorld(true);
    const o = objName && this.cur && this.cur.hot[objName];
    if (!o) { this.marker.visible = false; return; }
    const b = new THREE.Box3().setFromObject(o); const c = b.getCenter(new THREE.Vector3());
    this.marker.position.set(c.x, b.max.y + 0.3, c.z); this.markerY = b.max.y + 0.3; this.marker.visible = true;
  }
  focus(objName) {
    this.scene.updateMatrixWorld(true);
    const o = this.cur.hot[objName]; if (!o) return;
    const b = new THREE.Box3().setFromObject(o); const c = b.getCenter(new THREE.Vector3());
    const size = b.getSize(new THREE.Vector3()).length();
    const dir = this.cam.position.clone().sub(c).setY(0).normalize();
    const dist = Math.max(1.1, size * 1.4);
    const pos = c.clone().add(dir.multiplyScalar(dist)); pos.y = Math.max(1.2, c.y + 0.5);
    this.tweenTo(pos, c);
  }
  home() { this.tweenTo(this.base.pos.clone(), this.base.target.clone()); }
  tweenTo(pos, target) {
    this.tween = { t: 0, p0: this.cam.position.clone(), p1: pos, l0: this.lookTarget.clone(), l1: target }; this.yaw = 0; this.pitch = 0;
  }
  applyLook() {
    const dir = this.lookTarget.clone().sub(this.cam.position);
    const e = new THREE.Spherical().setFromVector3(dir);
    e.theta += this.yaw; e.phi = Math.min(Math.PI - 0.2, Math.max(0.2, e.phi - this.pitch));
    this.cam.lookAt(this.cam.position.clone().add(new THREE.Vector3().setFromSpherical(e)));
  }
  bindInput(el) {
    let down = null, moved = 0;
    el.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, yaw: this.yaw, pitch: this.pitch }; moved = 0; });
    el.addEventListener('pointermove', (e) => {
      if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; moved = Math.max(moved, Math.hypot(dx, dy));
      if (moved > 6 && !this.tween) { this.yaw = Math.max(-1.6, Math.min(1.6, down.yaw + dx * 0.005)); this.pitch = Math.max(-0.6, Math.min(0.6, down.pitch - dy * 0.004)); }
    });
    el.addEventListener('pointerup', (e) => { if (down && moved < 8) this.pick(e); down = null; });
    el.addEventListener('pointercancel', () => { down = null; });
  }
  pick(e) {
    const r = this.r.domElement.getBoundingClientRect();
    this.ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(this.ptr, this.cam);
    const hits = this.ray.intersectObjects(this.cur.group.children, true);
    for (const h of hits) {
      let o = h.object;
      while (o) { const name = Object.keys(this.cur.hot).find((k) => this.cur.hot[k] === o); if (name) { this.onPick(name); return; } o = o.parent; }
    }
  }
  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = w < h ? 75 : 60; this.cam.updateProjectionMatrix();
  }
  frame() {
    const dt = Math.min(0.05, this.clock.getDelta()), t = this.clock.elapsedTime;
    if (this.tween) {
      const tw = this.tween; tw.t = Math.min(1, tw.t + dt / 0.8); const k = tw.t < 0.5 ? 2 * tw.t * tw.t : 1 - Math.pow(-2 * tw.t + 2, 2) / 2;
      this.cam.position.lerpVectors(tw.p0, tw.p1, k); this.lookTarget.lerpVectors(tw.l0, tw.l1, k);
      if (tw.t >= 1) this.tween = null;
    }
    if (this.marker.visible) { this.marker.rotation.y += dt * 1.8; this.marker.position.y = this.markerY + Math.sin(t * 3) * 0.05; }
    if (this.cur && this.cur.hot.robots) this.cur.hot.robots.children.forEach((r, k) => { r.position.y = Math.abs(Math.sin(t * 2 + k)) * 0.03; });
    this.applyLook();
    this.r.render(this.scene, this.cam);
  }
}
