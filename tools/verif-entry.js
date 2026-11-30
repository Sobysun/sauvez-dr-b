import { genLevel1, answerKey1, L1_IDS } from '../js/levels/level1-gen.js';
import { codeFrom, normId, ALPHA } from '../js/engine/rng.js';
const LEVELS = { 1: [genLevel1, answerKey1, L1_IDS] };
// Code du certificat : « clé d'essais » (une lettre par énigme) + « - » + empreinte
const check = (id, level, hints, code) => {
  const [gen, key, ids] = LEVELS[level]; const m = String(code).trim().toUpperCase().replace(/\s/g, '').match(/^([A-Z2-9]+)-([A-Z2-9]{8})$/);
  if (!m || m[1].length !== ids.length) return false;
  const att = {}; ids.forEach((pid, i) => (att[pid] = ALPHA.indexOf(m[1][i])));
  return codeFrom(`${normId(id)}|${level}|${hints}|${key(gen(id, att))}`) === m[2];
};
const $ = (i) => document.getElementById(i);
$('go').onclick = () => {
  const id = $('id').value, lvl = +$('lvl').value, h = +$('h').value, code = $('code').value.trim().toUpperCase();
  if (!LEVELS[lvl]) { $('res').innerHTML = '<span class="bad">Niveau pas encore disponible.</span>'; return; }
  const ok = check(id, lvl, h, code);
  $('res').innerHTML = ok ? '<span class="ok">✔ Authentique</span>' : '<span class="bad">✘ Ne correspond pas</span> (vérifiez le numéro, le niveau et le nombre d\'indices).';
};
$('gob').onclick = () => {
  const rows = $('batch').value.split(/\n/).map((l) => l.trim()).filter(Boolean).map((l) => {
    const [id, lvl, h, code] = l.split(/[;,\t]/).map((x) => x.trim());
    const ok = LEVELS[+lvl] && check(id, +lvl, +h, code);
    return `<tr><td>${id}</td><td>${lvl}</td><td>${h}</td><td>${code}</td><td class="${ok ? 'ok' : 'bad'}">${ok ? '✔' : '✘'}</td></tr>`;
  });
  $('bres').innerHTML = `<table><tr><th>N°</th><th>Niveau</th><th>Indices</th><th>Code</th><th></th></tr>${rows.join('')}</table>`;
};
