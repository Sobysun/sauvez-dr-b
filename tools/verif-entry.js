// Source du vérificateur hors ligne (le fichier HTML construit reste hors du dépôt).
import { codeFrom, normId } from '../js/engine/rng.js';
// Code du certificat = empreinte(n° étudiant, monde, indices du monde, étoiles du monde)
const check = (id, level, hints, stars, code) => level >= 1 && level <= 6 && codeFrom(`SDB|${normId(id)}|${level}|${hints}|${stars}`) === String(code).trim().toUpperCase().replace(/\s/g, '');
const $ = (i) => document.getElementById(i);
$('go').onclick = () => {
  const ok = check($('id').value, +$('lvl').value, +$('h').value, +$('st').value, $('code').value);
  $('res').innerHTML = ok ? '<span class="ok">✔ Authentique</span>' : '<span class="bad">✘ Ne correspond pas</span> (vérifiez le numéro, le monde, les indices et les étoiles).';
};
$('gob').onclick = () => {
  const rows = $('batch').value.split(/\n/).map((l) => l.trim()).filter(Boolean).map((l) => {
    const [id, lvl, h, st, code] = l.split(/[;,\t]/).map((x) => x.trim());
    const ok = check(id, +lvl, +h, +st, code || '');
    return `<tr><td>${id}</td><td>${lvl}</td><td>${h}</td><td>${st}</td><td>${code}</td><td class="${ok ? 'ok' : 'bad'}">${ok ? '✔' : '✘'}</td></tr>`;
  });
  $('bres').innerHTML = `<table><tr><th>N°</th><th>Monde</th><th>Indices</th><th>Étoiles</th><th>Code</th><th></th></tr>${rows.join('')}</table>`;
};
