// Sauvez Dr B. ! — carte de progression façon « saga », environnements 2D, sauvegarde.
import { level1 } from './levels/level1.js';
import { level2 } from './levels/level2.js';
import { level3 } from './levels/level3.js';
import { level4 } from './levels/level4.js';
import { level5 } from './levels/level5.js';
import { level6 } from './levels/level6.js';
import { LIBRARY } from './levels/library.js';
import * as Store from './engine/state.js';
import { codeFrom, normId, ALPHA } from './engine/rng.js';
import { wrongLine, rightLine, TOOLS } from './engine/sigma.js';
import { AV, NAMES } from './engine/avatars.js';
import { evaluate } from './engine/calc.js';
import { fmt } from './engine/num.js';
import { keypad } from './engine/keypad.js';
import { sfx, setSound } from './engine/sound.js';
import { sceneSVG, sceneText, WORLDS, CINE } from './art.js';
import { measureWidget, liarsWidget, pipesWidget, magicWidget, lightsWidget } from './puzzles/widgets.js';
import { PROF_HASH } from './config.js';
import { ANSWERS, lightsSolution } from './levels/answers.js';
import { ROBOTS } from './puzzles/liars.js';
const isProf = () => !!(S && S.prof);

level1.keys = (g) => ({ K1: g.K1, K2: g.K2, K3: g.K3, K4: g.K4 });
const LEVELS = { 1: level1, 2: level2, 3: level3, 4: level4, 5: level5, 6: level6 };
const NW = 6;
const ALL = Object.values(LEVELS).flatMap((l) => l.puzzles);
const worldOf = (pid) => +String(pid).split('.')[0];
const WBG = { 1: 'salle', 2: 'archives', 3: 'horloges', 4: 'collines', 5: 'tour', 6: 'coeur' };
// Valeurs d'un monde : la chaîne part du monde 1, avec les essais « officiels » de la partie.
function genWorld(n, att = S.att) {
  let prev = {};
  for (let k = 1; k < n; k++) prev = LEVELS[k].keys(LEVELS[k].gen(S.id, S.att, prev), prev);
  return LEVELS[n].gen(S.id, att, prev);
}
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const val = (x, g) => (typeof x === 'function' ? x(g) : x);
// Texte de dialogue : **gras** et retours à la ligne
const rich = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
function math(html) {
  const k = window.katex; if (!k) return html;
  const r = (t, d) => { try { return k.renderToString(t, { displayMode: d, throwOnError: false }); } catch { return t; } };
  return html.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => r(t, true)).replace(/\$([^$\n]+?)\$/g, (_, t) => r(t, false));
}

let S = null, L = null, G = null;
const persist = () => { if (S) Store.save(S); };
function toast(msg, ms = 2200) { const t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => (t.hidden = true), ms); }
const show = (id) => { ['map', 'env'].forEach((s) => ($(s).hidden = s !== id)); if (id !== 'env' && typeof keepAwake === 'function') keepAwake(false); };

// ---------- Étoiles ----------
function starsFor(id) {
  if (!S.solved[id]) return 0;
  const h = S.hints[id] || 0, e = (S.errorsAtSolve && S.errorsAtSolve[id]) ?? S.errors[id] ?? 0;
  return h === 0 && e <= 1 ? 3 : h <= 1 && e <= 3 ? 2 : 1;
}
const totalStars = () => ALL.reduce((a, p) => a + starsFor(p.id), 0);
const worldStars = (n) => LEVELS[n].puzzles.reduce((a, p) => a + starsFor(p.id), 0);
const worldHints = (n) => LEVELS[n].puzzles.reduce((a, p) => a + (S.hints[p.id] || 0), 0);

// ---------- Dialogues ----------
function say(lines, bgArt) {
  return new Promise((resolve) => {
    const list = lines.slice(); const box = $('dialog');
    let bg = null;
    if (bgArt && list.length) { bg = document.createElement('div'); bg.className = 'introbg'; bg.innerHTML = bgArt; document.body.appendChild(bg); }
    const next = () => {
      sfx('tap');
      const l = list.shift();
      if (!l) { box.hidden = true; box.onclick = null; if (bg) bg.remove(); resolve(); return; }
      const [who, text] = l;
      $('dav').innerHTML = AV[who] || AV.narr; $('dname').textContent = NAMES[who] ?? '';
      $('dtext').innerHTML = rich(val(text, G));
      box.hidden = false; box.style.animation = 'none'; void box.offsetWidth; box.style.animation = '';
    };
    box.onclick = next;
    $('dskip').onclick = (e) => { e.stopPropagation(); list.length = 0; next(); };
    next();
  });
}

// ---------- Cinématique ----------
function cinematic(shots) {
  return new Promise((resolve) => {
    const ov = document.createElement('div'); ov.className = 'cine';
    ov.innerHTML = '<div class="cart"></div><div class="cbub"><div class="cav"></div><div class="cbody"><div class="cname"></div><div class="ctext"></div><div class="dnext">Toucher pour continuer ▸</div></div></div><button class="dskip">Passer ⏭</button>';
    document.body.appendChild(ov);
    let i = -1, timer = null, typing = null;
    const end = () => { clearTimeout(timer); clearInterval(typing); ov.remove(); resolve(); };
    const next = () => {
      clearTimeout(timer); clearInterval(typing);
      i++; if (i >= shots.length) return end();
      const sh = shots[i];
      ov.classList.toggle('evil', !!sh.evil);
      const art = ov.querySelector('.cart'); art.innerHTML = CINE[sh.art] || ''; art.style.animation = 'none'; void art.offsetWidth; art.style.animation = '';
      ov.querySelector('.cav').innerHTML = AV[sh.who] || AV.narr; ov.querySelector('.cname').textContent = NAMES[sh.who] ?? '';
      const tx = ov.querySelector('.ctext'); const html = rich(sh.text);
      if (sh.sfx) sfx(sh.sfx); else sfx('tap');
      if (sh.evil) { // effet machine à écrire
        const plain = sh.text; let n = 0; tx.innerHTML = '';
        typing = setInterval(() => { n += 2; tx.innerHTML = rich(plain.slice(0, n)).replace(/\*\*/g, ''); if (n % 6 === 0) sfx('type'); if (n >= plain.length) { clearInterval(typing); tx.innerHTML = html; } }, 28);
      } else tx.innerHTML = html;
      if (sh.auto) timer = setTimeout(next, sh.auto);
    };
    ov.onclick = (e) => { if (e.target.classList.contains('dskip')) return end(); next(); };
    next();
  });
}

// ---------- Carte ----------
const NODE_GAP = 108;
function mapNodes() {
  const nodes = [];
  for (let w = 1; w <= NW; w++) { LEVELS[w].puzzles.forEach((p, i) => nodes.push({ world: w, id: p.id, label: i + 1, p })); nodes.push({ world: w, id: 'boss' + w, label: '★', boss: true }); }
  return nodes;
}
function currentId() {
  for (let w = 1; w <= NW; w++) { const p = LEVELS[w].puzzles.find((q) => !S.solved[q.id]); if (p) return p.id; if (!S.completed.includes(w)) return 'boss' + w; }
  return null;
}
const curWorld = () => { const c = currentId(); return c ? (c.startsWith('boss') ? +c.slice(4) : worldOf(c)) : NW; };
function renderMap(scrollToCurrent = true) {
  show('map'); curPad = null; L = LEVELS[curWorld()]; G = genWorld(L.n); // retour aux valeurs « officielles » de la partie
  $('mapAv').innerHTML = AV.sigma; $('mapName').textContent = S.name + (isProf() ? ' · 🎓 MODE PROF' : '');
  $('mapStars').textContent = `★ ${totalStars()} / ${ALL.length * 3}`;
  const nodes = mapNodes(); const inner = $('mapInner');
  const W = Math.min(window.innerWidth, 520);
  const worldsY = {}; let y = 150; const pos = []; let cw = 0;
  nodes.forEach((n, i) => {
    if (n.world !== cw) { y += cw ? 160 : 40; worldsY[n.world] = { start: y - 90 }; cw = n.world; }
    pos.push({ x: W / 2 + Math.sin(i * 0.95) * (W * 0.27), y }); y += NODE_GAP; worldsY[n.world].end = y;
  });
  const H = y + 120, flip = (yy) => H - yy;
  let html = '';
  WORLDS.forEach((w) => {
    const r = worldsY[w.n]; if (!r) return;
    const top = flip(r.end + 50), bottom = flip(r.start - 40);
    html += `<div class="world" style="top:${top}px;height:${bottom - top}px;background:linear-gradient(${w.c2},${w.c1})"></div>`;
    html += `<div class="wbanner" style="top:${bottom - 70}px"><small>Monde ${w.n}</small>${esc(w.name)}</div>`;
    for (let k = 0; k < 3; k++) html += `<div class="deco" style="left:${k % 2 ? 6 : 80}%;top:${top + 70 + k * ((bottom - top - 160) / 3)}px">${w.deco}</div>`;
  });
  const pts = pos.map((p) => `${p.x.toFixed(1)},${flip(p.y)}`).join(' ');
  html += `<svg class="path" viewBox="0 0 ${W} ${H}" style="height:${H}px"><polyline points="${pts}" fill="none" stroke="rgba(0,0,0,.15)" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 6)"/><polyline points="${pts}" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 24"/></svg>`;
  const curId = currentId();
  nodes.forEach((n, i) => {
    const x = pos[i].x, yy = flip(pos[i].y);
    const solved = (n.p && S.solved[n.id]) || (n.boss && S.completed.includes(n.world));
    const unlocked = !n.locked && (solved || n.id === curId || isProf());
    let cls = 'node' + (n.boss ? ' boss' : '') + (solved ? ' done' : unlocked ? '' : ' locked') + (n.id === curId ? ' cur' : '');
    const label = unlocked || solved ? n.label : '🔒';
    const st = n.p && solved ? `<span class="stars">${'⭐'.repeat(starsFor(n.id))}${'☆'.repeat(3 - starsFor(n.id))}</span>` : '';
    const tag = n.id === curId ? `<span class="tag">${esc(n.p ? n.p.title : 'Dernière porte')}</span>` : '';
    html += `<button class="${cls}" data-id="${n.id}" style="left:${x}px;top:${yy}px">${label}${st}${tag}</button>`;
    if (n.id === curId) html += `<div class="token" style="left:${x}px;top:${yy}px">${AV.sigma}</div>`;
  });
  inner.style.height = `${H}px`; inner.innerHTML = html;
  inner.querySelectorAll('.node').forEach((b) => (b.onclick = () => onNode(b.dataset.id)));
  renderTools();
  if (!introduceNewTools.busy && S.tools.some((t) => !(S.toolSeen || []).includes(t))) { introduceNewTools.busy = true; setTimeout(() => introduceNewTools().then(() => (introduceNewTools.busy = false)), 500); }
  if (scrollToCurrent) {
    const cur = inner.querySelector('.node.cur') || inner.querySelector('.node.boss');
    const sc = $('mapScroll');
    requestAnimationFrame(() => { sc.scrollTop = cur ? cur.offsetTop - sc.clientHeight * 0.6 : sc.scrollHeight; });
  }
}
function renderTools() {
  const tb = $('tools'); tb.innerHTML = '';
  S.tools.filter((t) => t !== 'sigma').forEach((t) => { const b = document.createElement('button'); b.textContent = TOOLS[t].icon; b.title = TOOLS[t].name; b.onclick = () => toolBubble(t); tb.appendChild(b); });
}
// Bulle d'explication d'un outil (à la première obtention, puis à chaque toucher)
function toolBubble(t, isNew = false) {
  return new Promise((resolve) => {
    const T = TOOLS[t]; const ov = document.createElement('div'); ov.className = 'toolbub';
    ov.innerHTML = `<div class="tbox">${isNew ? '<div class="tnew">Nouvel outil !</div>' : ''}<div class="thead"><span class="tic">${T.icon}</span><b>${esc(T.name)}</b></div>
      <p><span class="tl">À quoi ça sert</span>${rich(T.use)}</p><p><span class="tl">Quand l'utiliser</span>${rich(T.when)}</p>
      <div class="actions">${t === 'sigma' ? '<button class="btn alt" id="tcalc">Ouvrir la calculatrice</button>' : t === 'crayon' ? '<button class="btn alt" id="tnote">Ouvrir le carnet</button>' : ''}<button class="btn" id="tok">Compris</button></div></div>`;
    document.body.appendChild(ov); sfx(isNew ? 'tool' : 'tap');
    const close = () => { ov.remove(); resolve(); };
    ov.querySelector('#tok').onclick = close; ov.onclick = (e) => { if (e.target === ov) close(); };
    if (ov.querySelector('#tcalc')) ov.querySelector('#tcalc').onclick = () => { close(); openCalc(); };
    if (ov.querySelector('#tnote')) ov.querySelector('#tnote').onclick = () => { close(); openCarnet(); };
  });
}
async function introduceNewTools() {
  S.toolSeen = S.toolSeen || [];
  for (const t of S.tools) if (!S.toolSeen.includes(t)) {
    if ($('map').hidden || !$('win').hidden || !$('dialog').hidden || !$('modal').hidden) return; // jamais par-dessus une énigme : on réessaiera au retour sur la carte
    await toolBubble(t, true); S.toolSeen.push(t); persist();
  }
}
function giveTool(t) { if (!S.tools.includes(t)) S.tools.push(t); }

async function onNode(id) {
  sfx('tap');
  if (id.startsWith('boss')) {
    const w = +id.slice(4);
    if (S.completed.includes(w)) return openCert(w);
    if (currentId() === id || isProf()) return finishLevel(w);
    toast('🔒 Résolvez d\'abord toutes les énigmes du monde.'); return;
  }
  const p = ALL.find((q) => q.id === id);
  if (!isProf() && !S.solved[id] && id !== currentId()) { toast(worldOf(id) > curWorld() ? '🔒 Terminez d\'abord le monde précédent.' : '🔒 Finissez d\'abord l\'énigme précédente.'); return; }
  const miss = (p.needs || []).find((t) => !S.tools.includes(t));
  if (miss && !isProf()) { toast(`Il vous manque : ${TOOLS[miss].name}`); return; }
  const w = worldOf(id);
  if (w > 1 && !S.seen['intro' + w] && LEVELS[w].intro) { L = LEVELS[w]; await say(LEVELS[w].intro, sceneText(WBG[w], '', [])); S.seen['intro' + w] = true; persist(); }
  openEnv(p);
}

// ---------- Environnement d'une énigme ----------
function openEnv(p) {
  L = LEVELS[worldOf(p.id)];
  if (!openEnv.same) {
    if (S.solved[p.id]) { // énigme déjà réussie : entraînement avec de nouvelles valeurs, sans toucher à la suite
      S.prac[p.id] = (S.prac[p.id] || 0) + 1; G = genWorld(L.n, { ...S.att, [p.id]: 'p' + S.prac[p.id] });
    } else { // nouvel essai : nouvelles valeurs à chaque réouverture
      if (S.opened[p.id]) S.att[p.id] = ((S.att[p.id] || 0) + 1) % 32;
      S.opened[p.id] = true; G = genWorld(L.n);
    }
    persist();
  }
  openEnv.same = false; curPuzzle = p; keepAwake(true);
  sfx('open'); if ($('env').hidden && !openEnv.noPush) history.pushState({ e: 1 }, ''); openEnv.noPush = false; show('env');
  const idx = L.puzzles.indexOf(p) + 1;
  $('eNum').textContent = `Monde ${L.n} · Énigme ${idx}`; $('eTitle').textContent = p.title;
  $('eCalc').hidden = false; curPad = null;
  $('eScene').innerHTML = p.art ? p.art(G) : sceneSVG(p.scene, p.obj);
  const done = !!S.solved[p.id], card = $('eCard');
  const notes = (S.postits && S.postits[p.id]) || [];
  card.innerHTML = `
    <div class="drawers"><button data-d="enigme" class="on">📜 Énigme</button><button data-d="postit">🗒️ Post-it</button><button data-d="aide">💡 Aide</button>${isProf() ? '<button data-d="sol" class="dsol">🔑 Solution</button>' : ''}</div>
    <div class="dpane" id="dp-enigme">
      <div class="story2"><span class="sav">${AV[p.storyWho || 'sigma']}</span><span>${math(rich(val(p.story, G)))}</span></div>
      <span class="chip">${esc(LIBRARY[p.notion]?.title || 'Énigme')}</span>${done ? `<span class="goalstars">${'⭐'.repeat(starsFor(p.id))}</span>` : '<span class="goalstars">⭐⭐⭐ = sans indice</span>'}
      <div class="stmt">${math(val(p.statement, G))}</div><div id="pw"></div>
    </div>
    <div class="dpane" id="dp-postit" hidden>
      <p class="phelp">L'essentiel pour résoudre, sans chercher dans l'énoncé.</p>
      <div class="postits">${(p.postits ? p.postits(G) : []).map((t, k) => `<div class="pi" style="--r:${(k % 3 - 1) * 1.6}deg">${math(t)}</div>`).join('')}
      ${notes.map((t, k) => `<div class="pi mine" style="--r:${(k % 2 ? 1 : -1) * 1.4}deg">${esc(t)}<button class="pdel" data-k="${k}" aria-label="Retirer">✕</button></div>`).join('')}</div>
      ${S.tools.includes('crayon') ? '<div class="padd"><input id="pinput" maxlength="80" placeholder="Écrire mon post-it… (ex. Δ = 49)"><button class="btn" id="padd">Coller ✏️</button></div>' : ''}
    </div>
    <div class="dpane" id="dp-aide" hidden>
      <div class="aidebtns"><button class="pill" id="ph">💡 Indice ${S.hints[p.id] || 0}/3</button><button class="pill" id="pl">📚 Fiche</button>${S.tools.includes('crayon') ? '<button class="pill" id="pn">📓 Carnet</button>' : ''}</div>
      <p class="phelp">Un indice coûte une étoile. La fiche est gratuite, comme la calculatrice 🧮 (en haut à droite).</p>
      <div id="hs"></div>
    </div>
    ${isProf() ? `<div class="dpane" id="dp-sol" hidden>${profSolution(p)}</div>` : ''}
    <div class="answer"><div id="fb"></div><div id="kpw"></div></div>`;
  const panes = ['enigme', 'postit', 'aide'].concat(isProf() ? ['sol'] : []);
  const open = (d) => { panes.forEach((x) => ($('dp-' + x).hidden = x !== d)); card.querySelectorAll('.drawers button').forEach((b) => b.classList.toggle('on', b.dataset.d === d)); sfx('tap'); };
  card.querySelectorAll('.drawers button').forEach((b) => (b.onclick = () => open(b.dataset.d)));
  const hs = $('hs');
  for (let i = 0; i < (S.hints[p.id] || 0); i++) hs.insertAdjacentHTML('beforeend', `<div class="hint">${math(esc(val(p.hints[i], G)))}</div>`);
  $('ph').onclick = () => {
    const n = S.hints[p.id] || 0; if (n >= 3) { toast('Plus d\'indice : ouvrez la fiche.'); return; }
    if (!S.solved[p.id]) { S.hints[p.id] = n + 1; persist(); }
    sfx('tap'); $('ph').textContent = `💡 Indice ${n + 1}/3`;
    hs.insertAdjacentHTML('beforeend', `<div class="hint">${math(esc(val(p.hints[n], G)))}</div>`);
  };
  $('pl').onclick = () => openFiche(p.notion);
  if ($('pn')) $('pn').onclick = openCarnet;
  const addNote = () => { const v = $('pinput').value.trim(); if (!v) return; S.postits = S.postits || {}; (S.postits[p.id] = S.postits[p.id] || []).push(v); persist(); sfx('tool'); reopen('postit'); };
  if ($('padd')) { $('padd').onclick = addNote; $('pinput').onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') addNote(); }; }
  card.querySelectorAll('.pdel').forEach((b) => (b.onclick = () => { S.postits[p.id].splice(+b.dataset.k, 1); persist(); reopen('postit'); }));
  const reopen = (d) => { const keep = curPad; openEnvSame(p, d); void keep; };
  $('eBack').onclick = () => { sfx('tap'); if (history.state && history.state.e) history.back(); else renderMap(); };
  const submit = (v) => checkAnswer(p, v);
  if (p.kind === 'measure') $('pw').appendChild(measureWidget(G, S.tools).el);
  if (p.kind === 'liars') {
    $('pw').appendChild(liarsWidget(G, (i) => submit({ pick: i }), p.data ? G[p.data] : G.e4, p.names, p.word).el);
    $('eScene').querySelectorAll('.rb').forEach((r) => (r.onclick = () => submit({ pick: +r.dataset.i })));
  }
  if (p.kind === 'pipes') $('pw').appendChild(pipesWidget(G, () => submit({ solved: true }), p.data ? G[p.data] : G.e8).el);
  if (p.kind === 'magic') $('pw').appendChild(magicWidget(G[p.data], () => submit({ solved: true })).el);
  if (p.kind === 'lights') $('pw').appendChild(lightsWidget(G[p.data], () => submit({ solved: true })).el);
  if (p.inputs) { curPad = keypad(p.inputs, submit); $('kpw').appendChild(curPad.el); card.querySelectorAll('.dpane, .drawers').forEach((d) => d.addEventListener('click', () => curPad && curPad.collapse())); } else card.querySelector('.answer').classList.add('empty');
  if ($('profOk')) $('profOk').onclick = () => submit({ testSkip: true });
  if (done) $('fb').innerHTML = '<div class="hint small">✔ Déjà résolue : vous pouvez la refaire pour vous entraîner.</div>';
}
// Tiroir « Solution » du mode prof : réponses attendues, démarche (indices), validation directe.
function profSolution(p) {
  let ans = '';
  const A = ANSWERS[p.id] ? ANSWERS[p.id](G) : {};
  if (p.inputs) ans = `<ul class="dl">${p.inputs.map((f) => `<li>${esc(f.label)} : <b>${esc(String(A[f.key] ?? '?'))}</b></li>`).join('')}</ul>`;
  else if (p.kind === 'liars') ans = `<p>Complice (le seul qui ment) : <b>${esc((p.names || ROBOTS)[A.pick])}</b></p>`;
  else if (p.kind === 'magic') { const m = G[p.data]; ans = `<table class="soltab">${[0, 1, 2].map((r) => `<tr>${[0, 1, 2].map((c) => `<td class="${m.given[r * 3 + c] ? 'giv' : ''}">${m.grid[r * 3 + c]}</td>`).join('')}</tr>`).join('')}</table><p class="phelp">Somme magique : ${m.sum}.</p>`; }
  else if (p.kind === 'lights') { const s = lightsSolution(G[p.data]) || []; ans = `<p>Toucher les cases marquées ● (dans n'importe quel ordre) :</p><table class="soltab">${[0, 1, 2].map((r) => `<tr>${[0, 1, 2].map((c) => `<td>${s[r * 3 + c] ? '●' : ''}</td>`).join('')}</tr>`).join('')}</table>`; }
  else if (p.kind === 'pipes') { const d = p.data ? G[p.data] : G.e8; ans = `<p>Position finale des dalles :</p>${pipesSVG(d)}`; }
  else if (p.kind === 'measure') ans = '<p>Voir la réponse ci-dessus.</p>';
  const method = p.hints.map((h) => `<li>${math(esc(val(h, G)))}</li>`).join('');
  return `<p class="lab">Réponse attendue</p>${ans}<p class="lab">Démarche (les 3 indices)</p><ol class="steps">${method}</ol><button class="btn" id="profOk">✔ Valider l'énigme (prof)</button>`;
}
function pipesSVG({ W, H, r0, r1, solution }) {
  const c = 34; let g = '';
  solution.forEach((row, y) => row.forEach((m, x) => {
    const cx = x * c + c / 2, cy = y * c + c / 2;
    g += `<rect x="${x * c + 1}" y="${y * c + 1}" width="${c - 2}" height="${c - 2}" rx="5" fill="#f3eefc"/>`;
    [[1, 0, -1], [2, 1, 0], [4, 0, 1], [8, -1, 0]].forEach(([b, dx, dy]) => { if (m & b) g += `<line x1="${cx}" y1="${cy}" x2="${cx + dx * c / 2}" y2="${cy + dy * c / 2}" stroke="#6a3fd0" stroke-width="7" stroke-linecap="round"/>`; });
  }));
  return `<svg class="schema" viewBox="-30 0 ${W * c + 60} ${H * c}" style="max-width:280px">${g}<text x="-28" y="${r0 * c + c / 2 + 4}" font-size="11" font-weight="700">IN</text><text x="${W * c + 2}" y="${r1 * c + c / 2 + 4}" font-size="11" font-weight="700">OUT</text></svg>`;
}
// Réaffiche la même énigme sur un tiroir donné, sans toucher à l'historique.
function openEnvSame(p, d) {
  const st = history.state; openEnv.noPush = true; openEnv.same = true;
  openEnv(p); if (d) document.querySelector(`.drawers [data-d="${d}"]`).click();
  void st;
}

function checkAnswer(p, values) {
  const testPass = isProf() && values.testSkip;
  if (testPass || p.check(values, G)) {
    const first = !S.solved[p.id];
    if (first) {
      S.solved[p.id] = true; S.errorsAtSolve = S.errorsAtSolve || {}; S.errorsAtSolve[p.id] = S.errors[p.id] || 0;
      if (p.reward) giveTool(p.reward);
      if (p.carnet) S.carnet = { ...(S.carnet || {}), ...p.carnet(G) };
      persist();
    }
    winScreen(p, first);
  } else {
    sfx('wrong');
    if (!S.solved[p.id]) { S.errors[p.id] = (S.errors[p.id] || 0) + 1; persist(); }
    const part = p.partial && p.partial(values, G);
    $('fb').innerHTML = `<div class="fb bad">${AV.sigma}<span>${esc(part || wrongLine(S.errors[p.id] || 1, S.settings.gentle))}</span></div>`;
    $('fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function confetti() {
  const colors = ['#ff5fa2', '#ffc93c', '#2ecc9a', '#7d5cf0', '#4fc3f7'];
  for (let i = 0; i < 40; i++) {
    const c = document.createElement('div'); c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = colors[i % colors.length];
    c.style.animationDuration = 1.6 + Math.random() * 1.6 + 's'; c.style.animationDelay = Math.random() * 0.4 + 's';
    document.body.appendChild(c); setTimeout(() => c.remove(), 3800);
  }
}
function winScreen(p, first) {
  sfx('win'); confetti();
  const n = starsFor(p.id) || 1, w = $('win'); w.hidden = false;
  const story = first && p.success ? p.success.map(([who, t]) => `<div class="say">${AV[who] || AV.narr}<span>${rich(val(t, G))}</span></div>`).join('') : `<div class="say">${AV.sigma}<span>${esc(rightLine(S.settings.gentle))}</span></div>`;
  w.innerHTML = `<div class="winbox"><div class="winart">${p.art ? p.art(G) : sceneSVG(p.scene, p.obj, true)}</div><h2>${n === 3 ? 'Parfait !' : n === 2 ? 'Bravo !' : 'Réussi !'}</h2><div class="bigstars"><span>⭐</span><span>⭐</span><span>⭐</span></div>
    <div class="winstory">${story}</div>
    ${first && p.reward ? `<div class="reward">Nouvel outil : ${TOOLS[p.reward].icon} ${TOOLS[p.reward].name}</div>` : ''}
    <button class="bigbtn" id="wgo">Continuer</button></div>`;
  [...w.querySelectorAll('.bigstars span')].forEach((s, i) => { if (i < n) setTimeout(() => { s.classList.add('on'); sfx('star'); }, 350 + i * 280); });
  if (first && p.reward) setTimeout(() => sfx('tool'), 1300);
  $('wgo').onclick = () => { w.hidden = true; sfx('tap'); renderMap(); };
}

// ---------- Carnet, bibliothèque, calculatrice, menu ----------
let modalCb = null;
function openModal(html, onClose) {
  if ($('modal').hidden) history.pushState({ m: 1 }, '');
  $('mcontent').innerHTML = html + '<button class="bigbtn alt mfoot" id="mfoot">Fermer</button>'; $('modal').hidden = false; modalCb = onClose || null;
  $('mclose').onclick = $('mfoot').onclick = () => closeModal();
  $('modal').onclick = (e) => { if (e.target === $('modal')) closeModal(); };
}
function closeModal(cb, fromPop = false) {
  if ($('modal').hidden) return;
  $('modal').hidden = true; $('mcontent').innerHTML = '';
  const c = cb || modalCb; modalCb = null; if (c) c();
  if (!fromPop && history.state && history.state.m) { ignorePop = true; history.back(); }
}
let ignorePop = false;
window.addEventListener('popstate', () => {
  if (ignorePop) { ignorePop = false; return; }
  if (!$('modal').hidden) { closeModal(null, true); return; }
  if (!$('env').hidden) { renderMap(); }
});
function ask(msg, yes = 'Oui') {
  return new Promise((res) => {
    openModal(`<h2>Confirmation</h2><p>${esc(msg)}</p><div class="actions"><button class="btn warn" id="qy">${yes}</button><button class="btn alt" id="qn">Annuler</button></div>`, () => res(false));
    $('qy').onclick = () => { modalCb = null; closeModal(); res(true); }; $('qn').onclick = () => { modalCb = null; closeModal(); res(false); };
  });
}
function openCarnet() {
  const entries = Object.values(S.carnet || {});
  openModal(`<h2>📓 Carnet</h2><div class="list">${entries.length ? entries.map((e) => `<div class="item">${esc(e)}</div>`).join('') : '<div class="item">Rien pour l\'instant. Les résultats importants s\'inscriront ici.</div>'}</div>
    <h3>Bloc-notes</h3>${S.tools.includes('crayon') ? `<textarea class="notes" id="notes" placeholder="Vos calculs, vos idées…">${esc(S.notes || '')}</textarea>` : '<p>Il vous faut un crayon.</p>'}`);
  const n = $('notes'); if (n) n.oninput = () => { S.notes = n.value; persist(); };
}
function unlockedNotions() { const set = new Set(); for (const p of ALL) { set.add(p.notion); if (!S.solved[p.id]) break; } return set; }
function openLibrary() {
  const un = unlockedNotions();
  openModal(`<h2>📚 Bibliothèque</h2><p>Une fiche s'ajoute à chaque nouvelle notion rencontrée.</p><div class="list">${Object.entries(LIBRARY).map(([k, f]) => un.has(k) ? `<button class="item link" data-k="${k}">📄 ${esc(f.title)}</button>` : '<div class="item locked">🔒 Fiche pas encore trouvée</div>').join('')}</div>`);
  document.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => openFiche(b.dataset.k, openLibrary)));
}
function openFiche(k, back) {
  const f = LIBRARY[k]; if (!f) return;
  openModal(`<h2>${esc(f.title)}</h2><div class="fiche">${math(f.body)}</div>${back ? '<div class="actions"><button class="btn alt" id="fb2">← Retour</button></div>' : ''}`);
  if (back) $('fb2').onclick = () => back();
}
let curPad = null;
let curPuzzle = null;

// ---------- Anti-triche : quitter l'appli pendant une énigme = nouvelles valeurs ----------
// (Une page web ne peut pas bloquer les captures d'écran ; on masque l'énigme hors de l'appli
// et on la relance avec d'autres valeurs au retour.)
const inPuzzle = () => !isProf() && curPuzzle && !$('env').hidden && $('win').hidden && !S.solved[curPuzzle.id];
let wakeLock = null;
async function keepAwake(on) { // l'écran ne s'éteint pas pendant qu'on réfléchit
  try {
    if (on && !wakeLock && 'wakeLock' in navigator && document.visibilityState === 'visible') { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => (wakeLock = null)); }
    if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch { wakeLock = null; }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    document.body.classList.add('veil');
    if (inPuzzle()) { S.left = curPuzzle.id; persist(); }
    return;
  }
  document.body.classList.remove('veil');
  if (S.left) {
    const p = ALL.find((q) => q.id === S.left); S.left = null; persist();
    if (p && !S.solved[p.id] && !$('env').hidden) {
      document.querySelectorAll('.toolbub').forEach((b) => b.remove());
      if (!$('modal').hidden) closeModal();
      openEnv.noPush = true; openEnv(p);
      toast('Vous avez quitté l\'énigme : nouvelles valeurs !', 3500); sfx('wrong');
    }
  }
  if (!$('env').hidden) keepAwake(true);
});
function openCalc() {
  const keys = ['7', '8', '9', '÷', '(', '4', '5', '6', '×', ')', '1', '2', '3', '−', '^', '0', ',', 'π', '+', '√(', 'ln(', 'exp(', 'sin(', 'cos(', 'tan(', 'ans', 'e', 'C', '⌫', '='];
  openModal(`<h2>🧮 SIGMA</h2><div class="calc"><div class="cscreen"><div class="hist" id="ch"></div><div id="cr">0</div></div>
    <input id="ci" autocomplete="off" inputmode="none" placeholder="ex. ln(26/21)/10"><div class="keys">${keys.map((k) => `<button data-k="${k}" class="${k === '=' ? 'eq' : ''}">${k}</button>`).join('')}</div>
    <div class="actions">${curPad ? `<button class="btn" id="cuse">↵ Mettre le résultat dans « ${esc(curPad.label())} »</button>` : ''}<button class="btn alt" id="cdeg">Angles : ${S.deg === false ? 'radians' : 'degrés'}</button></div></div>`);
  const inp = $('ci'), res = $('cr'), hist = $('ch'); let ans = S.ans || 0;
  const run = () => { try { const v = evaluate(inp.value, { deg: S.deg !== false, ans }); ans = v; S.ans = v; S.ansShown = true; res.textContent = fmt(v, 8); hist.insertAdjacentHTML('beforeend', `<div>${esc(inp.value)} = ${fmt(v, 8)}</div>`); hist.scrollTop = 1e6; inp.value = ''; } catch (e) { res.textContent = e.message; } };
  inp.onkeydown = (e) => { if (e.key === 'Enter') run(); };
  document.querySelectorAll('.calc [data-k]').forEach((b) => (b.onclick = () => {
    sfx('key'); const k = b.dataset.k;
    if (k === '=') return run(); if (k === 'C') { inp.value = ''; return; } if (k === '⌫') { inp.value = inp.value.slice(0, -1); return; }
    inp.value += k;
  }));
  $('cdeg').onclick = () => { S.deg = S.deg === false; persist(); openCalc(); };
  if ($('cuse')) $('cuse').onclick = () => {
    if (!S.ansShown) { toast('Faites d\'abord un calcul.'); return; }
    curPad.put(fmt(ans, 6).replace('−', '−')); closeModal(); toast('Résultat placé dans la réponse. Vérifiez l\'arrondi demandé !', 3000);
  };
}
let installEvt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; });
function openMenu() {
  const done = S.completed.length > 0;
  openModal(`<h2>☰ Menu</h2><div class="list">
    <div class="item"><b>${esc(S.name)}</b> · n° ${esc(S.id)}<br>Énigmes résolues : ${Object.keys(S.solved).length} · Étoiles : ${totalStars()}</div>
    ${S.completed.slice().sort((a, b) => a - b).map((w) => `<button class="item link" data-cert="${w}">🏅 Certificat — Monde ${w}</button>`).join('')}
    <button class="item link" id="mCode">💾 Code de sauvegarde (changer d'appareil)</button>
    ${installEvt ? '<button class="item link" id="mInst">📲 Installer l\'application</button>' : ''}
    <button class="item link" id="mSnd">${S.settings.sound === false ? '🔈 Activer les sons' : '🔇 Couper les sons'}</button>
    <button class="item link" id="mGentle">${S.settings.gentle ? '😏 Rendre son mordant à SIGMA' : '🙂 SIGMA adouci'}</button>
    <button class="item link" id="mHelp">❓ Comment jouer</button>
    <button class="item link" id="mProf">${isProf() ? '🎓 Quitter le mode prof' : '🎓 Mode prof'}</button>
    <button class="item link" id="mReset">🗑 Recommencer à zéro</button></div>`);
  void done; document.querySelectorAll('[data-cert]').forEach((b) => (b.onclick = () => openCert(+b.dataset.cert)));
  $('mCode').onclick = () => { const c = Store.exportCode(S); openModal(`<h2>💾 Code de sauvegarde</h2><p>Copiez ce code et gardez-le. Sur un autre appareil : écran d'accueil → « Restaurer avec un code ».</p><div class="codebox">${c}</div><div class="actions"><button class="btn" id="cc">Copier</button></div>`); $('cc').onclick = async () => { try { await navigator.clipboard.writeText(c); toast('Copié !'); } catch { toast('Sélectionnez le code et copiez-le.'); } }; };
  if (installEvt) $('mInst').onclick = async () => { installEvt.prompt(); installEvt = null; closeModal(); };
  $('mSnd').onclick = () => { S.settings.sound = S.settings.sound === false; setSound(S.settings.sound); persist(); openMenu(); };
  $('mGentle').onclick = () => { S.settings.gentle = !S.settings.gentle; persist(); toast(S.settings.gentle ? 'SIGMA sera plus douce.' : 'SIGMA retrouve son mordant.'); openMenu(); };
  $('mHelp').onclick = () => openModal('<h2>❓ Comment jouer</h2><div class="fiche"><p>Avancez sur la carte case par case. Chaque case est une énigme qui se résout par le calcul : prévoyez papier, crayon et calculatrice (ou SIGMA, dans le jeu).</p><p>⭐⭐⭐ si vous réussissez sans indice et avec au plus une erreur. Vos données sont personnelles : celles de vos voisins sont différentes.</p><p>Bloqué ? Les indices (3 par énigme), puis la bibliothèque. La progression est sauvegardée automatiquement.</p></div>');
  $('mProf').onclick = () => {
    if (isProf()) { S.prof = false; persist(); closeModal(); renderMap(false); toast('Mode prof désactivé.'); return; }
    openModal(`<h3>🎓 Mode prof</h3><p>Toutes les énigmes ouvertes, et un tiroir « Solution » dans chaque énigme.</p><input id="profCode" class="field" placeholder="Code prof" autocomplete="off" autocapitalize="characters"><div class="actions"><button class="btn" id="profGo">Activer</button></div><div id="profErr"></div>`);
    $('profCode').onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') $('profGo').click(); };
    $('profGo').onclick = () => {
      if (codeFrom('PROF|' + $('profCode').value.trim().toUpperCase()) !== PROF_HASH) { $('profErr').innerHTML = '<p class="bad">Code incorrect.</p>'; sfx('wrong'); return; }
      S.prof = true; S.tools = [...new Set([...S.tools, ...Object.keys(TOOLS)])]; persist(); closeModal(); renderMap(false); toast('🎓 Mode prof activé.'); sfx('win');
    };
  };
  $('mReset').onclick = async () => { if (await ask('Effacer toute la progression sur cet appareil ?', 'Effacer')) { Store.wipe(); location.reload(); } };
}
// Code du certificat : empreinte du n° étudiant, du monde, du nombre d'indices et des étoiles du monde.
function certCode(level) {
  const hints = worldHints(level), stars = worldStars(level);
  return { hints, stars, code: codeFrom(`SDB|${normId(S.id)}|${level}|${hints}|${stars}`) };
}
function openCert(level = 1) {
  const { hints, stars, code } = certCode(level); const lv = LEVELS[level];
  const last = level === NW;
  openModal(`<div class="cert"><div style="font-size:13px;letter-spacing:.2em">CERTIFICAT</div><h3>Sauvez Dr B. !</h3><p>Ce certificat atteste que</p><div class="who">${esc(S.name)}</div><div>n° étudiant ${esc(S.id)}</div>
    <p>a terminé le <b>Monde ${level} — ${esc(lv.title)}</b>${last ? '<br>et <b>libéré Dr B.</b>' : ''}<br>avec ${hints} indice${hints > 1 ? 's' : ''} et ${stars} étoile${stars > 1 ? 's' : ''} sur ${lv.puzzles.length * 3}.</p><div class="code">${code}</div><p style="font-size:12px">Code de vérification · à présenter à Dr B.</p></div>
    <div class="actions"><button class="btn" id="cpr">🖨 Imprimer / PDF</button></div><p style="font-size:12px;opacity:.7">Une capture d'écran suffit aussi.</p>`);
  $('cpr').onclick = () => { try { window.print(); } catch { toast('Impression indisponible : faites une capture d\'écran.'); } };
}
async function finishLevel(level) {
  L = LEVELS[level]; G = genWorld(level);
  await say(L.outro, level === 1 ? sceneSVG('couloir', 'ecran') : sceneText(WBG[level], '', []));
  if (level === NW && L.epilogue && ALL.reduce((a, p) => a + (S.hints[p.id] || 0), 0) < 10) await say(L.epilogue, sceneText('coeur', '', []));
  if (!S.completed.includes(level)) { S.completed.push(level); S.level = Math.min(NW, level + 1); persist(); confetti(); sfx('win'); }
  renderMap(false); openCert(level);
}

// ---------- Démarrage ----------
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
function startScreen() {
  $('start').hidden = false; $('logo').innerHTML = AV.sigma;
  const save = Store.load(); const body = $('startbody');
  const iosWarn = isIOS && !standalone ? '<div class="warnbox">📱 <b>Sur iPhone</b> : installez d\'abord le jeu (Partager ⎋ puis « Sur l\'écran d\'accueil ») et jouez depuis l\'icône. Safari et l\'application ne partagent pas la sauvegarde.</div>' : '';
  if (save) {
    body.innerHTML = `<div class="menu">${iosWarn}<button class="bigbtn" id="sCont">Jouer — ${esc(save.name)}</button><button class="bigbtn ghost" id="sNew">Nouvelle partie</button><button class="bigbtn ghost" id="sRest">Restaurer avec un code</button></div>`;
    $('sCont').onclick = () => launch(save);
    $('sNew').onclick = async () => { if (await ask('Une partie existe déjà sur cet appareil. L\'effacer pour recommencer ?', 'Effacer')) { Store.wipe(); startScreen(); } };
  } else {
    body.innerHTML = `<form id="sf">${iosWarn}<label>Prénom et nom<input name="name" required autocomplete="name" maxlength="60"></label>
      <label>Numéro étudiant<input name="id" required inputmode="numeric" autocomplete="off" maxlength="20"></label>
      <div class="err" id="serr"></div><button class="bigbtn">C'est parti !</button><button type="button" class="bigbtn ghost" id="sRest">Restaurer avec un code</button>
      <p class="small">Votre numéro sert à générer vos données personnelles et votre certificat. Rien n'est envoyé : tout reste sur cet appareil.</p></form>`;
    $('sf').onsubmit = (e) => {
      e.preventDefault(); const f = new FormData(e.target); const name = String(f.get('name')).trim(), id = normId(f.get('id'));
      if (name.length < 3) { $('serr').textContent = 'Indiquez votre prénom et votre nom.'; return; }
      if (!/^[A-Z0-9]{4,20}$/.test(id)) { $('serr').textContent = 'Numéro étudiant : 4 à 20 chiffres ou lettres.'; return; }
      const s = Store.newState(name, id); s.levelVersions[1] = level1.version; Store.save(s); launch(s);
    };
  }
  $('sRest').onclick = () => {
    body.innerHTML = '<div class="menu"><label>Code de sauvegarde<textarea id="rc" rows="4"></textarea></label><div class="err" id="rerr"></div><button class="bigbtn" id="rgo">Restaurer</button><button class="bigbtn ghost" id="rback">Retour</button></div>';
    $('rback').onclick = startScreen;
    $('rgo').onclick = () => { try { const s = Store.importCode($('rc').value); Store.save(s); launch(s); } catch (e) { $('rerr').textContent = e.message; } };
  };
}
async function launch(state) {
  S = state; S.att = S.att || {}; S.opened = S.opened || {}; S.prac = S.prac || {}; S.seen = S.seen || {}; L = level1; G = genWorld(1); setSound(S.settings.sound !== false);
  $('start').hidden = true;
  if (!S.seen.intro1) {
    await cinematic(L.introCine);
    giveTool('crayon'); giveTool('sigma'); sfx('tool');
    S.seen.intro1 = true; persist();
  }
  renderMap();
}
$('bCarnet').onclick = openCarnet; $('bCalcMap').onclick = openCalc; $('bLib').onclick = openLibrary; $('bMenu').onclick = openMenu; $('eCalc').onclick = openCalc;
// Sur téléphone, la barre d'adresse qui apparaît/disparaît déclenche des « resize » en hauteur :
// on ne redessine la carte que si la largeur change vraiment (sinon tout clignote).
let rz, lastW = window.innerWidth; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (Math.abs(window.innerWidth - lastW) < 2) return; lastW = window.innerWidth; if (S && !$('map').hidden) renderMap(false); }, 200); });
if ('serviceWorker' in navigator && location.hostname.endsWith('github.io')) {
  const hadCtrl = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadCtrl) toast('Nouvelle version du jeu : fermez et rouvrez l\'application.', 6000); });
}
startScreen();
window.__sdb = { get S() { return S; }, get G() { return G; }, onNode, ALL, checkAnswer, closeModal };
