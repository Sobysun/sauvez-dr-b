import { genLevel1, answerKey1 } from '../js/levels/level1-gen.js';
import { codeFrom, normId } from '../js/engine/rng.js';
const LEVELS = { 1: [genLevel1, answerKey1] };
const expected = (id, level, hints) => { const [gen, key] = LEVELS[level]; return codeFrom(`${normId(id)}|${level}|${hints}|${key(gen(id))}`); };
const $ = (i) => document.getElementById(i);
$('go').onclick = () => {
  const id = $('id').value, lvl = +$('lvl').value, h = +$('h').value, code = $('code').value.trim().toUpperCase();
  if (!LEVELS[lvl]) { $('res').innerHTML = '<span class="bad">Niveau pas encore disponible.</span>'; return; }
  const ok = expected(id, lvl, h) === code;
  $('res').innerHTML = ok ? '<span class="ok">✔ Authentique</span>' : '<span class="bad">✘ Ne correspond pas</span> (vérifiez le numéro, le niveau et le nombre d\'indices).';
};
$('gob').onclick = () => {
  const rows = $('batch').value.split(/\n/).map((l) => l.trim()).filter(Boolean).map((l) => {
    const [id, lvl, h, code] = l.split(/[;,\t]/).map((x) => x.trim());
    const ok = LEVELS[+lvl] && expected(id, +lvl, +h) === String(code).toUpperCase();
    return `<tr><td>${id}</td><td>${lvl}</td><td>${h}</td><td>${code}</td><td class="${ok ? 'ok' : 'bad'}">${ok ? '✔' : '✘'}</td></tr>`;
  });
  $('bres').innerHTML = `<table><tr><th>N°</th><th>Niveau</th><th>Indices</th><th>Code</th><th></th></tr>${rows.join('')}</table>`;
};
