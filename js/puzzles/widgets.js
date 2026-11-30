// Énigmes interactives : plan mesurable (règle, rapporteur), interrogatoire, circuit.
import { ROBOTS, sayText } from './liars.js';
import { rot, solved } from './pipes.js';

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1).replace('.', ',');

// ---------- Plan du sous-sol ----------
export function measureWidget(g, tools, onLog) {
  const SCALE = 2; // 1 cm sur le plan = 2 m
  const { L1, L2, th, rot: rdeg } = g.e7;
  const phi = (90 - th / 2 + rdeg) * Math.PI / 180, ph2 = phi + th * Math.PI / 180;
  const B = [0, 0], A = [L1 / SCALE * Math.cos(phi), L1 / SCALE * Math.sin(phi)], C = [L2 / SCALE * Math.cos(ph2), L2 / SCALE * Math.sin(ph2)];
  const xs = [A[0], B[0], C[0]], ys = [A[1], B[1], C[1]];
  const minX = Math.min(...xs) - 2.5, maxX = Math.max(...xs) + 2.5, minY = Math.min(...ys) - 2.5, maxY = Math.max(...ys) + 3.5;
  const wrap = document.createElement('div'); wrap.className = 'measure';
  const bar = document.createElement('div'); bar.className = 'toolpick';
  const svg = el('svg', { viewBox: `${minX} ${minY} ${maxX - minX} ${maxY - minY}`, class: 'plan' });
  // quadrillage
  for (let x = Math.ceil(minX); x <= maxX; x++) el('line', { x1: x, y1: minY, x2: x, y2: maxY, class: 'grid' }, svg);
  for (let y = Math.ceil(minY); y <= maxY; y++) el('line', { x1: minX, y1: y, x2: maxX, y2: y, class: 'grid' }, svg);
  el('polyline', { points: `${A} ${B} ${C}`, class: 'path' }, svg);
  const pts = { A, B, C };
  for (const k in pts) { el('circle', { cx: pts[k][0], cy: pts[k][1], r: 0.35, class: 'pt' }, svg); const t = el('text', { x: pts[k][0] + 0.5, y: pts[k][1] - 0.5, class: 'ptl' }, svg); t.textContent = k; }
  // échelle
  const sx = minX + 0.6, sy = maxY - 1;
  el('line', { x1: sx, y1: sy, x2: sx + 1, y2: sy, class: 'scale' }, svg);
  const st = el('text', { x: sx + 1.3, y: sy + 0.35, class: 'scalet' }, svg); st.textContent = '1 cm ↔ 2 m';
  const layer = el('g', {}, svg);
  let mode = null, sel = [];
  const log = document.createElement('div'); log.className = 'mlog';
  const hint = document.createElement('div'); hint.className = 'mhint';
  const setMode = (m) => { mode = m; sel = []; [...bar.children].forEach((b) => b.classList.toggle('on', b.dataset.m === m)); hint.textContent = m === 'regle' ? 'Touchez deux points.' : m === 'rapporteur' ? 'Touchez trois points : un côté, le sommet, l\'autre côté.' : ''; };
  [['regle', '📏 Règle'], ['rapporteur', '📐 Rapporteur']].forEach(([m, lbl]) => {
    const b = document.createElement('button'); b.textContent = lbl; b.dataset.m = m; b.disabled = !tools.includes(m);
    b.onclick = () => setMode(m); bar.appendChild(b);
  });
  svg.addEventListener('click', (e) => {
    if (!mode) { hint.textContent = 'Choisissez d\'abord un outil.'; return; }
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    let best = null, bd = 2.2; for (const k in pts) { const d = Math.hypot(p.x - pts[k][0], p.y - pts[k][1]); if (d < bd) { bd = d; best = k; } }
    if (!best || sel.includes(best)) return;
    sel.push(best);
    if (mode === 'regle' && sel.length === 2) {
      const [P, Q] = sel.map((k) => pts[k]); const d = Math.hypot(P[0] - Q[0], P[1] - Q[1]);
      el('line', { x1: P[0], y1: P[1], x2: Q[0], y2: Q[1], class: 'mline' }, layer);
      const t = el('text', { x: (P[0] + Q[0]) / 2 + 0.3, y: (P[1] + Q[1]) / 2 - 0.3, class: 'mtxt' }, layer); t.textContent = `${f1(d)} cm`;
      const line = `${sel[0]}${sel[1]} = ${f1(d)} cm sur le plan`; onLog && onLog(line); log.insertAdjacentHTML('beforeend', `<div>📏 ${line}</div>`); sel = [];
    }
    if (mode === 'rapporteur' && sel.length === 3) {
      const [P, V, Q] = sel.map((k) => pts[k]);
      const a1 = Math.atan2(P[1] - V[1], P[0] - V[0]), a2 = Math.atan2(Q[1] - V[1], Q[0] - V[0]);
      let ang = Math.abs(a1 - a2) * 180 / Math.PI; if (ang > 180) ang = 360 - ang;
      const r = 1.6; el('path', { d: `M ${V[0] + r * Math.cos(a1)} ${V[1] + r * Math.sin(a1)} A ${r} ${r} 0 0 ${((a2 - a1 + 2 * Math.PI) % (2 * Math.PI)) < Math.PI ? 1 : 0} ${V[0] + r * Math.cos(a2)} ${V[1] + r * Math.sin(a2)}`, class: 'marc' }, layer);
      const t = el('text', { x: V[0] + 2 * Math.cos((a1 + a2) / 2), y: V[1] + 2 * Math.sin((a1 + a2) / 2), class: 'mtxt' }, layer); t.textContent = `${Math.round(ang)}°`;
      const line = `angle ${sel.join('')} = ${Math.round(ang)}°`; onLog && onLog(line); log.insertAdjacentHTML('beforeend', `<div>📐 ${line}</div>`); sel = [];
    }
  });
  wrap.append(bar, hint, svg, log);
  return { el: wrap };
}

// ---------- Interrogatoire ----------
export function liarsWidget(g, onPick, data = g.e4, names = ROBOTS, word = 'le complice') {
  const wrap = document.createElement('div'); wrap.className = 'liars';
  const colors = ['#e76f51', '#e9c46a', '#8ab17d', '#9b8ec4'];
  data.stmts.forEach((s, i) => {
    const b = document.createElement('button'); b.className = 'robotcard'; b.style.setProperty('--c', colors[i]);
    b.innerHTML = `<span class="rface">◉◉</span><b>${names[i]}</b><span>« ${sayText(s, i, names).replace(/([Ll])e complice/g, (m, l) => (l === 'L' ? word[0].toUpperCase() + word.slice(1) : word)).replace(/complices/g, word.replace(/^le |^la /, '') + 's')} »</span>`;
    b.onclick = () => onPick(i); wrap.appendChild(b);
  });
  return { el: wrap };
}

// ---------- Circuit ----------
export function pipesWidget(g, onSolved, data = g.e8) {
  const { W, H, r0, r1 } = data; const tiles = data.tiles.map((r) => r.slice());
  const wrap = document.createElement('div'); wrap.className = 'pipes';
  const svg = el('svg', { viewBox: `-1 0 ${W + 2} ${H}`, class: 'pipesvg' });
  el('rect', { x: -1, y: r0 + 0.35, width: 1, height: 0.3, class: 'io' }, svg); el('rect', { x: W, y: r1 + 0.35, width: 1, height: 0.3, class: 'io' }, svg);
  const tIn = el('text', { x: -0.95, y: r0 + 0.25, class: 'iot' }, svg); tIn.textContent = 'IN';
  const tOut = el('text', { x: W + 0.05, y: r1 + 0.25, class: 'iot' }, svg); tOut.textContent = 'OUT';
  let done = false;
  const paint = (gT, m) => {
    while (gT.childNodes.length > 1) gT.removeChild(gT.lastChild);
    el('circle', { cx: 0.5, cy: 0.5, r: 0.11, class: 'tp' }, gT);
    if (m & 1) el('rect', { x: 0.39, y: 0, width: 0.22, height: 0.5, class: 'tp' }, gT);
    if (m & 2) el('rect', { x: 0.5, y: 0.39, width: 0.5, height: 0.22, class: 'tp' }, gT);
    if (m & 4) el('rect', { x: 0.39, y: 0.5, width: 0.22, height: 0.5, class: 'tp' }, gT);
    if (m & 8) el('rect', { x: 0, y: 0.39, width: 0.5, height: 0.22, class: 'tp' }, gT);
  };
  const draw = () => {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const gT = el('g', { class: 'tile', transform: `translate(${x} ${y})`, 'data-x': x, 'data-y': y }, svg);
      el('rect', { x: 0.03, y: 0.03, width: 0.94, height: 0.94, rx: 0.08, class: 'tbg' }, gT);
      paint(gT, tiles[y][x]);
      gT.addEventListener('click', () => {
        if (done) return; tiles[y][x] = rot(tiles[y][x]); paint(gT, tiles[y][x]);
        if (solved(tiles, r0, r1)) { done = true; svg.classList.add('ok'); setTimeout(() => onSolved(), 600); }
      });
    }
  };
  draw(); wrap.appendChild(svg);
  return { el: wrap };
}

// ---------- Carré magique : toucher une case pour faire défiler les nombres ----------
export function magicWidget(data, onSolved) {
  const { grid, given, nums, sum } = data; const cur = grid.map((v, i) => (given[i] ? v : null));
  const wrap = document.createElement('div'); wrap.className = 'magic';
  const g = document.createElement('div'); g.className = 'mgrid'; wrap.appendChild(g);
  const info = document.createElement('p'); info.className = 'mhint'; wrap.appendChild(info);
  const ok = () => { if (cur.some((v) => v == null)) return false; const L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]; return new Set(cur).size === 9 && L.every((l) => l.reduce((a, i) => a + cur[i], 0) === sum); };
  const draw = () => {
    g.innerHTML = '';
    cur.forEach((v, i) => { const b = document.createElement('button'); b.className = 'mcell' + (given[i] ? ' given' : ''); b.textContent = v ?? ''; if (!given[i]) b.onclick = () => { const free = nums; const k = v == null ? 0 : (free.indexOf(v) + 1); cur[i] = k >= free.length ? null : free[k]; draw(); }; g.appendChild(b); });
    info.textContent = `Toucher une case vide pour faire défiler : ${nums.join(', ')}. Chaque ligne, colonne et diagonale doit valoir ${sum}.`;
    if (ok()) { g.classList.add('ok'); setTimeout(onSolved, 500); }
  };
  draw(); return { el: wrap };
}

// ---------- Interrupteurs (« lights out ») ----------
export function lightsWidget(data, onSolved) {
  const n = data.n; const st = data.start.slice(); let done = false;
  const wrap = document.createElement('div'); wrap.className = 'lights';
  const g = document.createElement('div'); g.className = 'lgrid'; g.style.gridTemplateColumns = `repeat(${n}, 1fr)`; wrap.appendChild(g);
  const draw = () => {
    g.innerHTML = '';
    st.forEach((v, i) => { const b = document.createElement('button'); b.className = 'lamp' + (v ? ' on' : ''); b.onclick = () => { if (done) return; const r = Math.floor(i / n), c = i % n; [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < n && cc >= 0 && cc < n) st[rr * n + cc] ^= 1; }); draw(); if (st.every((x) => !x)) { done = true; g.classList.add('ok'); setTimeout(onSolved, 500); } }; g.appendChild(b); });
  };
  draw(); return { el: wrap };
}
