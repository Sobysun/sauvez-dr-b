// Illustrations SVG originales (style « flat » avec ombres douces). viewBox 400 × 260.
const defs = `<defs>
  <linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9c7"/><stop offset="1" stop-color="#f6cf9a"/></linearGradient>
  <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd3ff"/><stop offset="1" stop-color="#c9efff"/></linearGradient>
  <linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9773e"/><stop offset="1" stop-color="#8a5226"/></linearGradient>
  <linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a4c"/><stop offset="1" stop-color="#9d6434"/></linearGradient>
  <linearGradient id="gCor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4a63"/><stop offset="1" stop-color="#1c2538"/></linearGradient>
  <linearGradient id="gMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fb4cf"/><stop offset="1" stop-color="#5f7896"/></linearGradient>
  <linearGradient id="gScreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d3b2a"/><stop offset="1" stop-color="#05170f"/></linearGradient>
  <radialGradient id="gGlow"><stop offset="0" stop-color="#fff6c2" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c2" stop-opacity="0"/></radialGradient>
  <filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#3a1d00" flood-opacity=".28"/></filter>
</defs>`;

const BG = {
  salle: `<rect width="400" height="260" fill="url(#gWall)"/>
    <rect x="18" y="22" width="92" height="110" rx="6" fill="#fff" opacity=".9"/><rect x="24" y="28" width="80" height="98" rx="3" fill="url(#gSky)"/>
    <circle cx="80" cy="52" r="12" fill="#fff3a3"/><path d="M30 104 q20 -14 40 0 t40 0 v22 h-80z" fill="#7bd389"/><line x1="64" y1="28" x2="64" y2="126" stroke="#fff" stroke-width="4"/>
    <rect x="250" y="16" width="140" height="78" rx="4" fill="#2f5d50"/><rect x="254" y="20" width="132" height="70" rx="2" fill="#3b7a68"/>
    <text x="264" y="44" fill="#eaf7ef" font-family="Comic Sans MS, cursive" font-size="13">Δ = b² − 4ac</text><text x="264" y="68" fill="#ffd1d1" font-family="Comic Sans MS, cursive" font-size="12">π = 3 !! —A.</text>
    <rect y="196" width="400" height="64" fill="url(#gFloor)"/>${[0, 1, 2, 3, 4, 5].map((i) => `<line x1="${i * 80}" y1="196" x2="${i * 80 - 30}" y2="260" stroke="#7d4a20" stroke-width="2" opacity=".5"/>`).join('')}
    <rect y="190" width="400" height="8" fill="#e2a663"/>`,
  couloir: `<rect width="400" height="260" fill="url(#gCor)"/>
    <polygon points="0,0 140,70 260,70 400,0" fill="#2a3650"/><polygon points="0,260 140,180 260,180 400,260" fill="#4a3b33"/>
    <polygon points="0,0 140,70 140,180 0,260" fill="#34435f"/><polygon points="400,0 260,70 260,180 400,260" fill="#30405a"/>
    <rect x="140" y="70" width="120" height="110" fill="#1a2233"/><rect x="178" y="98" width="44" height="82" fill="#0e1420" stroke="#59708f" stroke-width="2"/>
    <line x1="0" y1="18" x2="140" y2="84" stroke="#c07a3a" stroke-width="7"/><line x1="400" y1="26" x2="260" y2="90" stroke="#4d7fb0" stroke-width="6"/>
    ${[60, 120, 200].map((y, k) => `<ellipse cx="200" cy="${76 + k * 2}" rx="${30 - k * 8}" ry="4" fill="#fff6c2" opacity=".8"/>`).join('')}
    <circle cx="200" cy="90" r="70" fill="url(#gGlow)" opacity=".35"/>`,
};

const PROP = {
  tablette: `<g filter="url(#sh)"><rect x="40" y="168" width="320" height="40" rx="6" fill="url(#gWood)"/></g>
    <g filter="url(#sh)" transform="rotate(-4 200 140)"><rect x="120" y="70" width="160" height="110" rx="12" fill="#1b1f27"/><rect x="130" y="80" width="140" height="90" rx="6" fill="#0f2b46"/>
    <rect x="182" y="104" width="36" height="30" rx="6" fill="#7cf7ff"/><path d="M188 104 v-8 a12 12 0 0 1 24 0 v8" stroke="#7cf7ff" stroke-width="5" fill="none"/><circle cx="200" cy="118" r="4" fill="#0f2b46"/>
    <text x="200" y="158" text-anchor="middle" fill="#7cf7ff" font-family="monospace" font-size="12">PIN : _ _ _ _</text></g>
    <g transform="rotate(8 300 90)"><rect x="268" y="58" width="58" height="56" fill="#ffe066" filter="url(#sh)"/><text x="297" y="80" text-anchor="middle" font-family="Comic Sans MS, cursive" font-size="9" fill="#5a4500">a × 10ⁿ</text><text x="297" y="96" text-anchor="middle" font-family="Comic Sans MS, cursive" font-size="9" fill="#5a4500">— B.</text></g>`,
  tiroir: `<g filter="url(#sh)"><rect x="60" y="60" width="280" height="150" rx="8" fill="url(#gWood)"/><rect x="80" y="80" width="240" height="110" rx="6" fill="#a8693a" stroke="#6b3c17" stroke-width="3"/></g>
    ${[150, 250].map((x) => `<g><circle cx="${x}" cy="128" r="30" fill="#e8e8e8" stroke="#555" stroke-width="4"/>${Array.from({ length: 12 }, (_, k) => `<line x1="${x + 22 * Math.cos(k * Math.PI / 6)}" y1="${128 + 22 * Math.sin(k * Math.PI / 6)}" x2="${x + 27 * Math.cos(k * Math.PI / 6)}" y2="${128 + 27 * Math.sin(k * Math.PI / 6)}" stroke="#555" stroke-width="2"/>`).join('')}<circle cx="${x}" cy="128" r="9" fill="#555"/><line x1="${x}" y1="128" x2="${x}" y2="106" stroke="#e63946" stroke-width="4" stroke-linecap="round"/></g>`).join('')}
    <rect x="160" y="168" width="80" height="12" rx="6" fill="#d9d9d9"/><rect x="250" y="40" width="96" height="30" rx="4" fill="#fff" transform="rotate(5 300 55)"/><text x="298" y="60" text-anchor="middle" font-size="10" fill="#b3261e" font-family="Comic Sans MS, cursive" transform="rotate(5 300 55)">= les racines</text>`,
  casiers: `<g filter="url(#sh)"><rect x="70" y="20" width="260" height="190" rx="6" fill="#3f5a80"/></g>
    ${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<g><rect x="${82 + c * 62}" y="${30 + r * 60}" width="54" height="52" rx="4" fill="url(#gMetal)"/><rect x="${90 + c * 62}" y="${38 + r * 60}" width="20" height="4" fill="#3f5a80"/><rect x="${90 + c * 62}" y="${46 + r * 60}" width="20" height="4" fill="#3f5a80"/><circle cx="${126 + c * 62}" cy="${62 + r * 60}" r="4" fill="#ffd166"/><text x="${109 + c * 62}" y="${76 + r * 60}" text-anchor="middle" font-size="9" fill="#1d2b40" font-weight="700">?${c + 1}</text></g>`).join('')).join('')}`,
  robots: [0, 1, 2, 3].map((i) => {
    const x = 60 + i * 93, c = ['#e76f51', '#e9c46a', '#8ab17d', '#9b8ec4'][i];
    return `<g class="rb" data-i="${i}" filter="url(#sh)"><line x1="${x}" y1="${70 + (i % 2) * 8}" x2="${x}" y2="${88}" stroke="#555" stroke-width="3"/><circle cx="${x}" cy="${68 + (i % 2) * 8}" r="5" fill="#e63946"/>
      <rect x="${x - 30}" y="88" width="60" height="50" rx="${i % 2 ? 25 : 10}" fill="${c}"/><rect x="${x - 22}" y="98" width="44" height="22" rx="7" fill="#1d2733"/><circle cx="${x - 10}" cy="109" r="5" fill="#7cf7ff"/><circle cx="${x + 10}" cy="109" r="5" fill="#7cf7ff"/>
      <rect x="${x - 34}" y="140" width="68" height="${i === 2 ? 42 : 52}" rx="8" fill="${c}"/><rect x="${x - 14}" y="150" width="28" height="14" rx="3" fill="#1d2733"/><rect x="${x - 44}" y="146" width="10" height="34" rx="5" fill="#555"/><rect x="${x + 34}" y="146" width="10" height="34" rx="5" fill="#555"/>
      <rect x="${x - 24}" y="${i === 2 ? 182 : 192}" width="48" height="12" rx="4" fill="#444"/></g>`;
  }).join(''),
  horloge: `<g filter="url(#sh)"><circle cx="200" cy="112" r="86" fill="#fff" stroke="#263238" stroke-width="10"/></g>
    ${Array.from({ length: 12 }, (_, k) => `<text x="${200 + 66 * Math.sin(k * Math.PI / 6 + Math.PI / 6)}" y="${118 - 66 * Math.cos(k * Math.PI / 6 + Math.PI / 6)}" text-anchor="middle" font-size="15" font-weight="700" fill="#263238">${k + 1}</text>`).join('')}
    <rect x="150" y="128" width="100" height="30" rx="5" fill="url(#gScreen)"/><text x="200" y="149" text-anchor="middle" font-family="monospace" font-size="15" fill="#39ff88">f(t) = ?</text>
    <line x1="200" y1="112" x2="200" y2="56" stroke="#263238" stroke-width="6" stroke-linecap="round"/><line x1="200" y1="112" x2="240" y2="100" stroke="#263238" stroke-width="5" stroke-linecap="round"/><circle cx="200" cy="112" r="7" fill="#e63946"/>`,
  plan: `<g filter="url(#sh)"><rect x="80" y="26" width="240" height="170" rx="4" fill="#eaf2fb"/></g>
    ${Array.from({ length: 11 }, (_, k) => `<line x1="${80 + k * 24}" y1="26" x2="${80 + k * 24}" y2="196" stroke="#c9d9ea"/>`).join('')}${Array.from({ length: 8 }, (_, k) => `<line x1="80" y1="${26 + k * 24}" x2="320" y2="${26 + k * 24}" stroke="#c9d9ea"/>`).join('')}
    <polyline points="120,170 190,64 290,160" fill="none" stroke="#1b3b6f" stroke-width="6" stroke-linejoin="round"/>${[[120, 170, 'A'], [190, 64, 'B'], [290, 160, 'C']].map(([x, y, l]) => `<circle cx="${x}" cy="${y}" r="7" fill="#c0392b"/><text x="${x + 9}" y="${y - 8}" font-weight="700" fill="#c0392b">${l}</text>`).join('')}
    <circle cx="96" cy="38" r="6" fill="#e63946"/><circle cx="304" cy="38" r="6" fill="#2a9d8f"/><text x="200" y="46" text-anchor="middle" font-weight="800" fill="#1b3b6f" font-size="14">PLAN DU SOUS-SOL</text>`,
  porte: `<g filter="url(#sh)"><rect x="120" y="10" width="140" height="190" rx="4" fill="#4d6a8a"/></g><rect x="132" y="22" width="116" height="80" rx="3" fill="#5b7ba0"/><rect x="132" y="112" width="116" height="78" rx="3" fill="#5b7ba0"/>
    <rect x="148" y="36" width="84" height="22" rx="3" fill="#c0392b"/><text x="190" y="52" text-anchor="middle" fill="#fff" font-weight="800" font-size="12">SOUS-SOL</text><rect x="236" y="104" width="10" height="26" rx="4" fill="#ddd"/>
    <g filter="url(#sh)"><rect x="282" y="80" width="56" height="84" rx="6" fill="#222831"/></g><rect x="290" y="88" width="40" height="18" rx="3" fill="#300"/><text x="310" y="101" text-anchor="middle" font-family="monospace" font-size="9" fill="#f55">ERREUR</text>
    ${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${292 + c * 13}" y="${114 + r * 14}" width="10" height="10" rx="2" fill="#5c7186"/>`).join('')).join('')}<path d="M340 90 l12 -8 l-6 12 l14 -4" stroke="#ffd166" stroke-width="3" fill="none"/>`,
  carton: `<g filter="url(#sh)"><polygon points="90,110 200,80 310,110 200,140" fill="#d9a066"/><polygon points="90,110 200,140 200,220 90,190" fill="#c48a4f"/><polygon points="310,110 200,140 200,220 310,190" fill="#b07a42"/></g>
    <polygon points="90,110 140,70 250,40 200,80" fill="#e3b27c" opacity=".9"/><rect x="220" y="150" width="70" height="40" fill="#fff" transform="skewY(-15)"/><text x="232" y="230" font-size="11" fill="#b3261e" font-family="Comic Sans MS, cursive" transform="skewY(-15)">V max ?</text>`,
  terminal: `<g filter="url(#sh)"><rect x="100" y="24" width="200" height="150" rx="16" fill="#d8d2c0"/><rect x="160" y="174" width="80" height="18" fill="#bdb6a2"/><rect x="120" y="190" width="160" height="16" rx="4" fill="#cfc8b4"/></g>
    <rect x="116" y="38" width="168" height="118" rx="10" fill="url(#gScreen)"/><text x="128" y="62" font-family="monospace" font-size="11" fill="#39ff88">&gt; JOURNAL.LOG</text><text x="128" y="82" font-family="monospace" font-size="11" fill="#39ff88">x  2  4  6  8 ...</text><text x="128" y="100" font-family="monospace" font-size="11" fill="#39ff88">y  ...</text><text x="128" y="128" font-family="monospace" font-size="11" fill="#39ff88">&gt; x = 20 ? _</text>`,
  badges: `<g filter="url(#sh)"><rect x="70" y="30" width="260" height="160" rx="8" fill="#8c6b4f"/></g><rect x="80" y="40" width="240" height="140" rx="4" fill="#a7825f"/>
    ${[0, 1, 2].map((k) => { const x = 125 + k * 75, c = ['#e63946', '#457b9d', '#2a9d8f'][k]; return `<circle cx="${x}" cy="62" r="6" fill="#555"/><circle cx="${x}" cy="82" r="16" fill="none" stroke="#d4af37" stroke-width="5"/>${[0, 1, 2, 3].map((b) => `<rect x="${x - 26 + b * 13}" y="${98 + (b % 2) * 6}" width="11" height="32" rx="3" fill="${c}" transform="rotate(${(b - 1.5) * 10} ${x} 96)"/>`).join('')}<rect x="${x - 18}" y="146" width="36" height="20" rx="4" fill="#222"/><text x="${x}" y="161" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">T${k + 1}</text>`; }).join('')}`,
  ecran: `<g filter="url(#sh)"><rect x="70" y="20" width="260" height="170" rx="10" fill="#111"/></g><rect x="82" y="32" width="236" height="146" rx="6" fill="#300"/>
    <text x="200" y="98" text-anchor="middle" font-family="monospace" font-size="36" fill="#f55">π = 3</text><rect x="140" y="118" width="120" height="14" fill="#f55"/><rect x="160" y="118" width="12" height="14" fill="#300"/><rect x="228" y="118" width="12" height="14" fill="#300"/><text x="200" y="164" text-anchor="middle" font-family="monospace" font-size="11" fill="#f99">L'APPROXIMATEUR</text>`,
};

export function sceneSVG(bg, prop) {
  return `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" class="scene">${defs}${BG[bg] || BG.salle}${PROP[prop] || ''}</svg>`;
}

// Mondes de la carte : couleurs et petits décors
export const WORLDS = [
  { n: 1, name: 'Le bureau de Dr B.', c1: '#ffcf8b', c2: '#ffb36b', deco: '📚' },
  { n: 2, name: 'La salle des archives', c1: '#c7b8ff', c2: '#9f8cf2', deco: '🗄️' },
  { n: 3, name: 'Le couloir des horloges', c1: '#8fe0d0', c2: '#4fc1ae', deco: '⏱️' },
  { n: 4, name: 'Les collines', c1: '#b7e88c', c2: '#7ccc4d', deco: '⛰️' },
  { n: 5, name: 'La tour en spirale', c1: '#9ccbff', c2: '#5fa3f0', deco: '🗼' },
  { n: 6, name: 'Le cœur de l\'Approximateur', c1: '#ff9c9c', c2: '#e85d75', deco: '💾' },
];
