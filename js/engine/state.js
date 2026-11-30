// Sauvegarde locale + code de sauvegarde transférable.
import { hash53 } from './rng.js';

const KEY = 'sauvez-dr-b/save-2026-11-30';
// Réinitialisation générale du 30/11/2026 : les anciennes parties de test sont effacées.
try { Object.keys(localStorage).filter((k) => k.startsWith('sauvez-dr-b/save') && k !== KEY).forEach((k) => localStorage.removeItem(k)); } catch {}
export const GAME_VERSION = '1.0.0';

export function newState(name, id) {
  return {
    v: 1, name, id, created: Date.now(),
    level: 1,                 // niveau en cours
    levelVersions: {},        // niveau -> version du générateur utilisée
    solved: {},               // "1.3" -> true
    hints: {},                // "1.3" -> nombre d'indices vus
    errors: {},               // "1.3" -> nombre d'erreurs
    tools: [],                // outils trouvés
    seen: {},                 // dialogues déjà vus
    completed: [],            // niveaux terminés
    playMs: 0,
    settings: { gentle: false, sound: true },
  };
}

export function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); return s && s.v === 1 ? s : null; }
  catch { return null; }
}
export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; }
}
export function wipe() { try { localStorage.removeItem(KEY); } catch {} }

function b64e(str) { return btoa(unescape(encodeURIComponent(str))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function b64d(str) { str = str.replace(/-/g, '+').replace(/_/g, '/'); while (str.length % 4) str += '='; return decodeURIComponent(escape(atob(str))); }

export function exportCode(state) {
  const body = b64e(JSON.stringify(state));
  const chk = (hash53(body) % 46656).toString(36).padStart(3, '0').toUpperCase();
  return `SDB-${chk}-${body}`;
}
export function importCode(code) {
  const m = String(code || '').trim().replace(/\s+/g, '').match(/^SDB-([0-9A-Z]{3})-(.+)$/);
  if (!m) throw new Error('Code illisible : il doit commencer par SDB-.');
  const chk = (hash53(m[2]) % 46656).toString(36).padStart(3, '0').toUpperCase();
  if (chk !== m[1]) throw new Error('Code abîmé : une partie a dû être mal copiée.');
  const s = JSON.parse(b64d(m[2]));
  if (!s || s.v !== 1) throw new Error('Version de sauvegarde inconnue.');
  return s;
}
