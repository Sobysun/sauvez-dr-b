// Sauvez Dr B. ! — boucle de jeu, interface, sauvegarde.
import { World } from './scene3d.js';
import { level1 } from './levels/level1.js';
import { LIBRARY } from './levels/library.js';
import * as Store from './engine/state.js';
import { codeFrom, normId } from './engine/rng.js';
import { wrongLine, rightLine, lockedLine, missingToolLine, TOOLS } from './engine/sigma.js';
import { AV, NAMES } from './engine/avatars.js';
import { evaluate } from './engine/calc.js';
import { fmt } from './engine/num.js';
import { measureWidget, liarsWidget, pipesWidget } from './puzzles/widgets.js';

const LEVELS = { 1: level1 };
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- Rendu des maths ----------
function math(html) {
  const k = window.katex; if (!k) return html;
  const r = (t, d) => { try { return k.renderToString(t, { displayMode: d, throwOnError: false }); } catch { return t; } };
  return html.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => r(t, true)).replace(/\$([^$\n]+?)\$/g, (_, t) => r(t, false));
}
const val = (x, g) => (typeof x === 'function' ? x(g) : x);

// ---------- État ----------
let S = null, L = null, G = null, world = null, busy = false;
let lastTick = performance.now();
const persist = () => { if (S) Store.save(S); };

function toast(msg, ms = 2200) { const t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => (t.hidden = true), ms); }

// ---------- Dialogues ----------
function say(lines) {
  return new Promise((resolve) => {
    const list = lines.slice(); const box = $('dialog');
    const next = () => {
      const l = list.shift();
      if (!l) { box.hidden = true; box.onclick = null; resolve(); return; }
      const [who, text] = l; const t = val(text, G);
      $('dav').innerHTML = AV[who] || AV.narr; $('dname').textContent = NAMES[who] ?? '';
      $('dtext').innerHTML = math(esc(t).replace(/\$([^$]+)\$/g, (m) => m));
      if (who === 'goal') setGoal(t);
      box.hidden = false; box.style.animation = 'none'; void box.offsetWidth; box.style.animation = '';
    };
    box.onclick = next; next();
  });
}

// ---------- Progression ----------
const pkey = (p) => p.id;
function currentStep() {
  for (const k of ['crayon', 'sigma']) if (!S.tools.includes(L.pickups[k].tool)) return { type: 'pickup', key: k, ...L.pickups[k] };
  const p = L.puzzles.find((q) => !S.solved[q.id]);
  return p ? { type: 'puzzle', ...p } : { type: 'end', scene: 'couloir', obj: 'ecran' };
}
function setGoal(text) { $('goal').textContent = text ? '🎯 ' + text : ''; }
function goalFor(step) {
  if (step.type === 'pickup') return step.key === 'crayon' ? 'Fouille le bureau de Dr B.' : 'Regarde sous la pile de copies.';
  if (step.type === 'end') return 'Ouvre la dernière porte, au bout du couloir.';
  return `${step.title}`;
}
function refresh() {
  const step = currentStep();
  const sceneOK = !step.scene || step.scene === world.curName;
  world.setMarker(sceneOK ? step.obj : (world.curName === 'salle' ? 'porte' : null));
  setGoal(sceneOK ? goalFor(step) : (world.curName === 'salle' ? 'Direction le couloir du sous-sol (porte du fond).' : 'Retourne dans la salle de TD.'));
  // Navigation entre scènes
  const couloirOpen = !!S.solved['1.8'];
  const nav = $('bNav'); nav.hidden = !couloirOpen;
  nav.textContent = world.curName === 'salle' ? '⬇ Sous-sol' : '⬆ Salle de TD';
  // Outils
  const tb = $('tools'); tb.innerHTML = '';
  S.tools.forEach((t) => { const b = document.createElement('button'); b.textContent = TOOLS[t].icon; b.title = TOOLS[t].name; if (refresh.fresh === t) b.classList.add('new'); b.onclick = () => (t === 'sigma' ? openCalc() : toast(`${TOOLS[t].name} : ${TOOLS[t].desc}`, 3500)); tb.appendChild(b); });
  refresh.fresh = null;
  $('bCalc').hidden = !S.tools.includes('sigma');
}
function giveTool(t) { if (!S.tools.includes(t)) { S.tools.push(t); refresh.fresh = t; toast(`${TOOLS[t].icon} ${TOOLS[t].name} ajouté à l'inventaire`); } }

async function onPick(obj) {
  if (busy || !$('modal').hidden || !$('dialog').hidden) return;
  const step = currentStep();
  if (obj === 'porte' && world.curName === 'salle' && S.solved['1.8']) { goScene('couloir'); return; }
  // Objets à ramasser
  for (const k in L.pickups) {
    const pk = L.pickups[k];
    if (pk.obj === obj && pk.scene === world.curName) {
      if (S.tools.includes(pk.tool)) { toast('Déjà pris.'); return; }
      if (step.type === 'pickup' && step.key !== k && k === 'sigma') { await say([['narr', 'Une pile de copies. Quelque chose clignote dessous… mais d\'abord, il te faut de quoi écrire.']]); return; }
      busy = true; world.focus(obj); giveTool(pk.tool); persist(); refresh(); await say(pk.lines); busy = false; world.home(); refresh(); return;
    }
  }
  if (obj === 'ecran') { if (step.type === 'end') return finishLevel(); await say([['approx', 'Accès refusé. Il vous faut un badge. Et un cerveau. Surtout un cerveau.']]); return; }
  const p = L.puzzles.find((q) => q.obj === obj && q.scene === world.curName && (!S.solved[q.id] || true));
  const candidates = L.puzzles.filter((q) => q.obj === obj && q.scene === world.curName);
  if (!candidates.length) return;
  const open = candidates.find((q) => !S.solved[q.id]);
  if (!open) { toast('Énigme déjà résolue ✔'); return; }
  if (step.type !== 'puzzle' || step.id !== open.id) { await say([['sigma', step.type === 'pickup' ? 'Trouvez d\'abord ce qu\'il y a sur le bureau.' : lockedLine()]]); return; }
  const miss = (open.needs || []).find((t) => !S.tools.includes(t));
  if (miss) { await say([['sigma', missingToolLine(miss)]]); return; }
  world.focus(obj); setTimeout(() => openPuzzle(open), 450); void p;
}

function goScene(name) { world.load(name); S.scene = name; persist(); refresh(); }

// ---------- Modales ----------
function openModal(html, onClose) {
  world && world.setMarker(null);
  $('mcontent').innerHTML = html; $('modal').hidden = false; $('mcontent').scrollTop = 0;
  $('mclose').onclick = () => closeModal(onClose);
}
function ask(msg, yes = 'Oui', no = 'Annuler') {
  return new Promise((res) => {
    openModal(`<h2>Confirmation</h2><p>${esc(msg)}</p><div class="actions"><button class="btn warn" id="qy">${yes}</button><button class="btn alt" id="qn">${no}</button></div>`, () => res(false));
    $('qy').onclick = () => { closeModal(); res(true); }; $('qn').onclick = () => { closeModal(); res(false); };
  });
}
function closeModal(cb) { $('modal').hidden = true; $('mcontent').innerHTML = ''; if (world) { world.home(); if (S) refresh(); } cb && cb(); }

function openPuzzle(p) {
  const hintsSeen = S.hints[p.id] || 0;
  const html = `<span class="chip">${esc(LIBRARY[p.notion]?.title || 'Énigme')}</span><h2>${esc(p.title)}</h2>
    <div class="story">${math(val(p.story, G))}</div><div class="stmt">${math(val(p.statement, G))}</div>
    <div id="pw"></div>
    ${p.inputs ? `<form class="inputs" id="pf">${p.inputs.map((i) => `<label>${esc(i.label)}<input name="${i.key}" ${i.kind === 'time' ? 'type="text" placeholder="7 h 25"' : 'inputmode="decimal" autocomplete="off"'}></label>`).join('')}</form>` : ''}
    <div class="actions">${p.inputs ? '<button class="btn go" id="pv">Valider</button>' : ''}<button class="btn alt" id="ph">💡 Indice (<span id="hc">${hintsSeen}</span>/3)</button><button class="btn alt" id="pl">📚 Fiche</button></div>
    <div class="hints" id="hs"></div><div id="fb"></div>`;
  openModal(html);
  const hs = $('hs'); for (let i = 0; i < hintsSeen; i++) hs.insertAdjacentHTML('beforeend', `<div class="hint">${math(esc(val(p.hints[i], G)))}</div>`);
  $('ph').onclick = () => {
    const n = S.hints[p.id] || 0; if (n >= 3) { toast('Plus d\'indice. Il reste la fiche de la bibliothèque.'); return; }
    S.hints[p.id] = n + 1; persist(); $('hc').textContent = n + 1;
    hs.insertAdjacentHTML('beforeend', `<div class="hint">${math(esc(val(p.hints[n], G)))}</div>`);
  };
  $('pl').onclick = () => openFiche(p.notion, () => openPuzzle(p));
  const pw = $('pw');
  const submit = (values) => checkAnswer(p, values);
  if (p.kind === 'measure') pw.appendChild(measureWidget(G, S.tools).el);
  if (p.kind === 'liars') pw.appendChild(liarsWidget(G, (i) => submit({ pick: i })).el);
  if (p.kind === 'pipes') pw.appendChild(pipesWidget(G, () => submit({ solved: true })).el);
  if (p.inputs) {
    const form = $('pf');
    const go = (e) => { e && e.preventDefault(); const v = {}; new FormData(form).forEach((x, k) => (v[k] = x)); submit(v); };
    form.onsubmit = go; $('pv').onclick = go;
  }
}

function feedback(kind, text, who = 'sigma') {
  $('fb').innerHTML = `<div class="feedback ${kind}"><div class="av">${AV[who]}</div><div class="bubble">${esc(text)}</div></div>`;
  $('fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

async function checkAnswer(p, values) {
  if (p.check(values, G)) {
    S.solved[p.id] = true;
    if (p.reward) giveTool(p.reward);
    if (p.carnet) S.carnet = { ...(S.carnet || {}), ...p.carnet(G) };
    persist();
    feedback('good', rightLine(S.settings.gentle));
    setTimeout(async () => {
      closeModal(); refresh();
      await say(p.success || []);
      if (p.unlockScene) { await say([['goal', 'La porte du sous-sol est ouverte.']]); }
      refresh();
    }, 900);
  } else {
    S.errors[p.id] = (S.errors[p.id] || 0) + 1; persist();
    const part = p.partial && p.partial(values, G);
    feedback('bad', part || wrongLine(S.errors[p.id], S.settings.gentle));
  }
}

// ---------- Carnet, bibliothèque, calculatrice, menu ----------
function openCarnet() {
  const entries = Object.values(S.carnet || {});
  openModal(`<h2>📓 Carnet</h2><div class="list">${entries.length ? entries.map((e) => `<div class="item">${esc(e)}</div>`).join('') : '<div class="item">Rien pour l\'instant. Les résultats importants s\'inscriront ici.</div>'}</div>
    <h3>Bloc-notes</h3>${S.tools.includes('crayon') ? `<textarea class="notes" id="notes" placeholder="Vos calculs, vos idées…">${esc(S.notes || '')}</textarea>` : '<p>Il vous faut un crayon.</p>'}`, () => {});
  const n = $('notes'); if (n) n.oninput = () => { S.notes = n.value; persist(); };
}
function unlockedNotions() {
  const set = new Set(); for (const p of L.puzzles) { set.add(p.notion); if (!S.solved[p.id]) break; } return set;
}
function openLibrary() {
  const un = unlockedNotions();
  openModal(`<h2>📚 Bibliothèque</h2><p>Une fiche s'ajoute à chaque nouvelle notion rencontrée.</p><div class="list">${Object.entries(LIBRARY).map(([k, f]) => un.has(k) ? `<button class="item link" data-k="${k}">📄 ${esc(f.title)}</button>` : `<div class="item locked">🔒 Fiche pas encore trouvée</div>`).join('')}</div>`);
  document.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => openFiche(b.dataset.k, openLibrary)));
}
function openFiche(k, back) {
  const f = LIBRARY[k]; if (!f) return;
  openModal(`<h2>${esc(f.title)}</h2><div class="fiche">${math(f.body)}</div><div class="actions" style="margin-top:12px"><button class="btn alt" id="fb2">← Retour</button></div>`);
  $('fb2').onclick = () => back();
}
function openCalc() {
  if (!S.tools.includes('sigma')) return;
  const keys = ['7', '8', '9', '÷', '(', '4', '5', '6', '×', ')', '1', '2', '3', '−', '^', '0', ',', 'π', '+', '√(', 'ln(', 'exp(', 'sin(', 'cos(', 'tan(', 'ans', 'e', 'C', '⌫', '='];
  openModal(`<h2>🧮 SIGMA</h2><div class="calc"><div class="screen"><div class="hist" id="ch"></div><div id="cr">0</div></div>
    <input id="ci" autocomplete="off" placeholder="ex. ln(26/21)/10"><div class="keys">${keys.map((k) => `<button data-k="${k}" class="${k === '=' ? 'eq' : ''}">${k}</button>`).join('')}</div>
    <div class="actions" style="margin-top:8px"><button class="btn alt" id="cdeg">Angles : ${S.deg === false ? 'radians' : 'degrés'}</button></div></div>`);
  const inp = $('ci'), res = $('cr'), hist = $('ch'); let ans = S.ans || 0;
  const run = () => { try { const v = evaluate(inp.value, { deg: S.deg !== false, ans }); ans = v; S.ans = v; res.textContent = fmt(v, 8); hist.insertAdjacentHTML('beforeend', `<div>${esc(inp.value)} = ${fmt(v, 8)}</div>`); hist.scrollTop = 1e6; inp.value = ''; } catch (e) { res.textContent = e.message; } };
  inp.onkeydown = (e) => { if (e.key === 'Enter') run(); };
  document.querySelectorAll('.calc [data-k]').forEach((b) => (b.onclick = () => {
    const k = b.dataset.k;
    if (k === '=') return run(); if (k === 'C') { inp.value = ''; return; } if (k === '⌫') { inp.value = inp.value.slice(0, -1); return; }
    inp.value += k;
  }));
  $('cdeg').onclick = () => { S.deg = S.deg === false; persist(); openCalc(); };
}
let installEvt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; });
function openMenu() {
  const done = S.completed.includes(1);
  openModal(`<h2>☰ Menu</h2><div class="list">
    <div class="item"><b>${esc(S.name)}</b> · n° ${esc(S.id)}<br>Énigmes résolues : ${Object.keys(S.solved).length} · Indices : ${Object.values(S.hints).reduce((a, b) => a + b, 0)}</div>
    ${done ? '<button class="item link" id="mCert">🏅 Mon certificat</button>' : ''}
    <button class="item link" id="mCode">💾 Code de sauvegarde (changer d'appareil)</button>
    ${installEvt ? '<button class="item link" id="mInst">📲 Installer l\'application</button>' : ''}
    <button class="item link" id="mGentle">${S.settings.gentle ? '😏 Rendre son mordant à SIGMA' : '🙂 SIGMA adouci'}</button>
    <button class="item link" id="mHelp">❓ Comment jouer</button>
    <button class="item link" id="mReset">🗑 Recommencer à zéro</button></div>`);
  if (done) $('mCert').onclick = openCert;
  $('mCode').onclick = () => { const c = Store.exportCode(S); openModal(`<h2>💾 Code de sauvegarde</h2><p>Copiez ce code et gardez-le (mail, notes…). Sur un autre appareil : écran d'accueil → « Restaurer avec un code ».</p><div class="codebox" id="cb">${c}</div><div class="actions" style="margin-top:10px"><button class="btn go" id="cc">Copier</button></div>`); $('cc').onclick = async () => { try { await navigator.clipboard.writeText(c); toast('Copié !'); } catch { toast('Sélectionnez le code et copiez-le.'); } }; };
  if (installEvt) $('mInst').onclick = async () => { installEvt.prompt(); installEvt = null; closeModal(); };
  $('mGentle').onclick = () => { S.settings.gentle = !S.settings.gentle; persist(); toast(S.settings.gentle ? 'SIGMA sera plus douce.' : 'SIGMA retrouve son mordant.'); openMenu(); };
  $('mHelp').onclick = () => openModal(`<h2>❓ Comment jouer</h2><div class="fiche"><p>Touchez les objets du décor pour les examiner. Glissez pour regarder autour de vous. Le losange jaune indique l'objectif.</p><p>Chaque énigme se résout par le calcul : prévoyez papier, crayon et calculatrice (ou SIGMA, dans le jeu). Vos données sont personnelles : celles de vos voisins sont différentes.</p><p>Bloqué ? Les indices (3 par énigme) puis la bibliothèque. La progression est sauvegardée automatiquement.</p></div>`);
  $('mReset').onclick = async () => { if (await ask('Effacer toute la progression sur cet appareil ?', 'Effacer')) { Store.wipe(); location.reload(); } };
}
function certCode(level) {
  const hints = Object.entries(S.hints).filter(([k]) => k.startsWith(level + '.')).reduce((a, [, b]) => a + b, 0);
  return { hints, code: codeFrom(`${normId(S.id)}|${level}|${hints}|${LEVELS[level].answerKey(LEVELS[level].gen(S.id))}`) };
}
function openCert() {
  const { hints, code } = certCode(1);
  openModal(`<div class="cert"><div style="font-size:13px;letter-spacing:.2em">CERTIFICAT</div><h3>Sauvez Dr B. !</h3><p>Ce certificat atteste que</p><div class="who">${esc(S.name)}</div><div>n° étudiant ${esc(S.id)}</div>
    <p>a terminé le <b>Niveau 1 — ${esc(L.title)}</b><br>avec ${hints} indice${hints > 1 ? 's' : ''}.</p><div class="code">${code}</div><p style="font-size:12px">Code de vérification · à présenter à Dr B.</p></div>
    <div class="actions" style="margin-top:12px"><button class="btn go" id="cpr">🖨 Imprimer / PDF</button></div><p style="font-size:12px;opacity:.7">Astuce : une capture d'écran suffit aussi.</p>`);
  $('cpr').onclick = () => { try { window.print(); } catch { toast('Impression indisponible ici : faites une capture d\'écran.'); } };
}
async function finishLevel() {
  busy = true; world.focus('ecran');
  await say(L.outro); busy = false;
  if (!S.completed.includes(1)) { S.completed.push(1); persist(); }
  openCert(); refresh();
}

// ---------- Démarrage ----------
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;

function startScreen() {
  $('logo').innerHTML = AV.sigma;
  const save = Store.load(); const body = $('startbody');
  const iosWarn = isIOS && !standalone ? `<div class="warnbox">📱 <b>Sur iPhone</b> : installez d'abord le jeu (bouton Partager ⎋ puis « Sur l'écran d'accueil ») et jouez depuis l'icône. Safari et l'application ne partagent pas la sauvegarde.</div>` : '';
  if (save) {
    body.innerHTML = `<div class="menu">${iosWarn}<button class="btn go" id="sCont">Continuer — ${esc(save.name)}</button><button class="btn alt" id="sNew">Nouvelle partie</button><button class="btn alt" id="sRest">Restaurer avec un code</button></div>`;
    $('sCont').onclick = () => launch(save);
    $('sNew').onclick = async () => { if (await ask('Une partie existe déjà sur cet appareil. L\'effacer pour recommencer ?', 'Effacer')) { Store.wipe(); startScreen(); } };
  } else {
    body.innerHTML = `<form id="sf">${iosWarn}<label>Prénom et nom<input name="name" required autocomplete="name" maxlength="60"></label>
      <label>Numéro étudiant<input name="id" required inputmode="numeric" autocomplete="off" maxlength="20"></label>
      <div class="err" id="serr"></div><button class="btn go">Commencer</button><button type="button" class="btn alt" id="sRest">Restaurer avec un code</button>
      <p class="small">Votre numéro sert à générer vos données personnelles et votre certificat. Rien n'est envoyé : tout reste sur cet appareil.</p></form>`;
    $('sf').onsubmit = (e) => {
      e.preventDefault(); const f = new FormData(e.target); const name = String(f.get('name')).trim(), id = normId(f.get('id'));
      if (name.length < 3) { $('serr').textContent = 'Indiquez votre prénom et votre nom.'; return; }
      if (!/^[A-Z0-9]{4,20}$/.test(id)) { $('serr').textContent = 'Numéro étudiant : 4 à 20 chiffres ou lettres.'; return; }
      const s = Store.newState(name, id); s.levelVersions[1] = level1.version; Store.save(s); launch(s);
    };
  }
  $('sRest').onclick = () => {
    body.innerHTML = `<div class="menu"><label>Code de sauvegarde<textarea id="rc" class="notes" style="min-height:90px"></textarea></label><div class="err" id="rerr"></div><button class="btn go" id="rgo">Restaurer</button><button class="btn alt" id="rback">Retour</button></div>`;
    $('rback').onclick = startScreen;
    $('rgo').onclick = () => { try { const s = Store.importCode($('rc').value); Store.save(s); launch(s); } catch (e) { $('rerr').textContent = e.message; } };
  };
}

async function launch(state) {
  S = state; L = LEVELS[S.level] || level1; G = L.gen(S.id);
  $('start').hidden = true; $('hud').hidden = false;
  $('lvlnum').textContent = `Niveau ${L.n}`; $('lvltitle').textContent = L.title;
  if (!world) world = new World($('world'), onPick);
  world.load(S.scene && S.solved['1.8'] ? S.scene : 'salle');
  refresh();
  if (!S.seen.intro1) { busy = true; await say(L.intro); busy = false; S.seen.intro1 = true; persist(); refresh(); }
}

$('bCarnet').onclick = openCarnet; $('bLib').onclick = openLibrary; $('bMenu').onclick = openMenu; $('bCalc').onclick = openCalc;
$('bNav').onclick = () => goScene(world.curName === 'salle' ? 'couloir' : 'salle');
setInterval(() => { const now = performance.now(); if (S && !document.hidden) { S.playMs = (S.playMs || 0) + (now - lastTick); } lastTick = now; }, 15000);
document.addEventListener('visibilitychange', () => { lastTick = performance.now(); persist(); });

if ('serviceWorker' in navigator && location.protocol === 'https:' && location.hostname.endsWith('github.io')) {
  const hadCtrl = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadCtrl) toast('Nouvelle version du jeu disponible : fermez et rouvrez l\'application.', 6000); });
}
startScreen();
// Accès pour les tests automatiques
window.__sdb = { get S() { return S; }, get G() { return G; }, onPick, openPuzzle: (id) => openPuzzle(L.puzzles.find((p) => p.id === id)) };
