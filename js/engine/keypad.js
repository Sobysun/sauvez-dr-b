// Clavier « de jeu » avec afficheurs LCD (remplace le clavier du téléphone).
import { sfx } from './sound.js';

export function keypad(fields, onSubmit) {
  const vals = Object.fromEntries(fields.map((f) => [f.key, '']));
  let cur = fields[0].key;
  const wrap = document.createElement('div'); wrap.className = 'kp closed';
  const lcds = document.createElement('div'); lcds.className = 'lcds';
  const hasTime = fields.some((f) => f.kind === 'time');
  const render = () => {
    lcds.innerHTML = fields.map((f) => `<button type="button" class="lcd ${f.key === cur ? 'on' : ''}" data-k="${f.key}"><span class="ll">${f.label}</span><span class="lv">${vals[f.key] || '<i>✎ toucher</i>'}</span></button>`).join('') + '<button type="button" class="kpt" aria-label="Clavier">⌨</button>';
    lcds.querySelector('.kpt').onclick = () => { wrap.classList.toggle('closed'); sfx('tap'); };
    lcds.querySelectorAll('.lcd').forEach((b) => (b.onclick = () => { cur = b.dataset.k; wrap.classList.remove('closed'); sfx('tap'); render(); }));
  };
  const keys = ['7', '8', '9', '⌫', '4', '5', '6', '−', '1', '2', '3', hasTime ? 'h' : '/', ',', '0', 'next', 'OK'];
  const pad = document.createElement('div'); pad.className = 'keys';
  keys.forEach((k) => {
    const b = document.createElement('button'); b.type = 'button';
    b.className = k === 'OK' ? 'ok' : k === 'next' ? 'nx' : ['⌫', '−', '/', 'h', ','].includes(k) ? 'op' : '';
    b.textContent = k === 'next' ? (fields.length > 1 ? 'Suivant' : '±') : k;
    b.onclick = () => press(k); pad.appendChild(b);
  });
  function press(k) {
    let v = vals[cur];
    if (k === 'OK') { sfx('tap'); onSubmit({ ...vals }); return; }
    sfx('key');
    if (k === '⌫') v = v.slice(0, -1);
    else if (k === 'next') { if (fields.length > 1) { const i = fields.findIndex((f) => f.key === cur); cur = fields[(i + 1) % fields.length].key; render(); return; } v = v.startsWith('−') ? v.slice(1) : '−' + v; }
    else if (k === '−') v = v ? (v.startsWith('−') ? v.slice(1) : '−' + v) : '−';
    else if (k === 'h') v = v.includes('h') ? v : v + ' h ';
    else if (v.length < 14) v += k;
    vals[cur] = v; render();
  }
  const onKey = (e) => {
    if (!document.body.contains(wrap)) { window.removeEventListener('keydown', onKey); return; }
    const m = { Backspace: '⌫', Enter: 'OK', '-': '−', '.': ',', ',': ',', Tab: 'next', h: 'h', '/': '/' };
    const k = /^[0-9]$/.test(e.key) ? e.key : m[e.key];
    if (k) { e.preventDefault(); wrap.classList.remove('closed'); press(k); }
  };
  window.addEventListener('keydown', onKey);
  render(); wrap.append(lcds, pad);
  return { el: wrap, clear: () => { for (const k in vals) vals[k] = ''; render(); }, put: (txt) => { vals[cur] = String(txt).slice(0, 14); wrap.classList.remove('closed'); render(); }, label: () => fields.find((f) => f.key === cur).label, collapse: () => wrap.classList.add('closed') };
}
