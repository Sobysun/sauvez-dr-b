// Générateur pseudo-aléatoire déterministe : mêmes identifiant + version => mêmes valeurs.

// Hachage 53 bits (cyrb53), non cryptographique mais stable sur tous les navigateurs.
export function hash53(str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

// Code lisible (sans 0/O/1/I) à partir d'un hachage.
export const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function codeFrom(str, len = 8) {
  let h = hash53(str), h2 = hash53(str, 77), out = '';
  for (let i = 0; i < len; i++) {
    const src = i < 6 ? h : h2;
    out += ALPHA[Math.floor(src / Math.pow(32, i % 6)) % 32];
  }
  return out;
}

export class Rng {
  constructor(seedStr) { this.s = hash53(seedStr) % 4294967296; }
  next() { // mulberry32
    let t = (this.s += 0x6D2B79F5) >>> 0;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  int(a, b) { return a + Math.floor(this.next() * (b - a + 1)); }
  pick(arr) { return arr[Math.floor(this.next() * arr.length)]; }
  real(a, b, dec = 2) { const p = Math.pow(10, dec); return Math.round((a + this.next() * (b - a)) * p) / p; }
  shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
}

export function normId(id) { return String(id || '').trim().toUpperCase().replace(/\s+/g, ''); }
