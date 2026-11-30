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


// États « après réussite » : la tablette s'allume, le tiroir s'ouvre…
const AFTER = {
  tablette: `<g filter="url(#sh)"><rect x="40" y="168" width="320" height="40" rx="6" fill="url(#gWood)"/></g>
    <g filter="url(#sh)" transform="rotate(-4 200 140)"><rect x="110" y="58" width="180" height="124" rx="12" fill="#1b1f27"/><rect x="120" y="68" width="160" height="104" rx="6" fill="#f4f1ff"/>
    <rect x="120" y="68" width="160" height="18" rx="6" fill="#5b3cc4"/><text x="200" y="81" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">▶ Message de Dr B. · 7 h 01</text>
    <circle cx="150" cy="118" r="20" fill="#f0c9a0"/><path d="M130 112 q2 -16 20 -16 q18 0 20 16 q-6 -7 -20 -7 q-14 0 -20 7z" fill="#3b2a20"/><circle cx="143" cy="118" r="5" fill="none" stroke="#222" stroke-width="2"/><circle cx="157" cy="118" r="5" fill="none" stroke="#222" stroke-width="2"/><path d="M142 129 q8 5 16 0" stroke="#7a3b2a" stroke-width="2" fill="none"/>
    <text x="178" y="106" font-size="9" fill="#2b1d4f" font-weight="700">« L'Approximateur</text><text x="178" y="118" font-size="9" fill="#2b1d4f" font-weight="700">a piraté l'horloge</text><text x="178" y="130" font-size="9" fill="#2b1d4f" font-weight="700">et le digicode…</text><text x="178" y="142" font-size="9" fill="#2b1d4f" font-weight="700">Vérifiez vos signes ! »</text>
    <rect x="130" y="156" width="140" height="5" rx="2" fill="#ddd"/><rect x="130" y="156" width="60" height="5" rx="2" fill="#ff5fa2"/></g>`,
  tiroir: `<g filter="url(#sh)"><rect x="60" y="40" width="280" height="60" rx="6" fill="#8a5226"/></g><g filter="url(#sh)"><polygon points="50,100 350,100 380,210 20,210" fill="#a8693a"/></g><polygon points="70,110 330,110 352,196 48,196" fill="#6b3c17"/>
    <g transform="rotate(-8 200 150)"><rect x="90" y="140" width="220" height="22" rx="3" fill="#ffd166" stroke="#c99a1a" stroke-width="2"/>${Array.from({ length: 22 }, (_, k) => `<line x1="${98 + k * 10}" y1="140" x2="${98 + k * 10}" y2="${k % 5 ? 147 : 152}" stroke="#7a5b00" stroke-width="1.5"/>`).join('')}</g>
    <g transform="rotate(10 260 130)"><rect x="230" y="112" width="70" height="44" fill="#fff" filter="url(#sh)"/><text x="265" y="132" text-anchor="middle" font-size="8" fill="#2b1d4f" font-family="Comic Sans MS, cursive">Casier x, y…</text><text x="265" y="146" text-anchor="middle" font-size="8" fill="#2b1d4f" font-family="Comic Sans MS, cursive">— B.</text></g>`,
  casiers: null,
  porte: `<g filter="url(#sh)"><rect x="120" y="10" width="140" height="190" rx="4" fill="#0e1420"/></g><polygon points="120,10 70,0 70,214 120,200" fill="#4d6a8a"/><rect x="130" y="20" width="120" height="180" fill="url(#gGlow)"/>
    <polygon points="150,200 230,200 280,260 100,260" fill="#fff6c2" opacity=".35"/><g filter="url(#sh)"><rect x="282" y="80" width="56" height="84" rx="6" fill="#222831"/></g><rect x="290" y="88" width="40" height="18" rx="3" fill="#032"/><text x="310" y="101" text-anchor="middle" font-family="monospace" font-size="9" fill="#39ff88">OUVERT</text>`,
};
AFTER.casiers = (PROP.casiers || '') + `<g filter="url(#sh)"><polygon points="206,90 236,82 236,140 206,142" fill="#d8e2ef"/></g><rect x="206" y="90" width="54" height="52" fill="#1d2b40"/><rect x="214" y="104" width="38" height="28" fill="#fff" transform="rotate(-6 233 118)"/><text x="233" y="122" text-anchor="middle" font-size="7" fill="#2b1d4f" transform="rotate(-6 233 118)">4 robots…</text>`;

export function sceneSVG(bg, prop, done = false) {
  const pr = (done && AFTER[prop]) || PROP[prop] || '';
  return `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" class="scene">${defs}${BG[bg] || BG.salle}${pr}</svg>`;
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

// ---------- Cinématique d'introduction (plans animés) ----------
const wrap = (inner, bg = BG.salle) => `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" class="scene">${defs}${bg}${inner}</svg>`;
const desk = `<g filter="url(#sh)"><rect x="-10" y="186" width="420" height="80" fill="url(#gWood)"/></g>`;
function sigmaBig(mood) {
  const eyes = mood === 'scared'
    ? `<circle cx="180" cy="104" r="15" fill="#fff"/><circle cx="220" cy="104" r="15" fill="#fff"/><circle cx="182" cy="106" r="4" fill="#0e2238"/><circle cx="218" cy="106" r="4" fill="#0e2238"/>
       <ellipse cx="200" cy="130" rx="7" ry="9" fill="#7cf7ff"/>
       <path d="M146 80 q-6 12 0 16 q6 -4 0 -16z" fill="#7fd3ff"><animate attributeName="opacity" values="1;0.3;1" dur="0.8s" repeatCount="indefinite"/></path>
       <path d="M254 74 q-6 12 0 16 q6 -4 0 -16z" fill="#7fd3ff"><animate attributeName="opacity" values="0.3;1;0.3" dur="0.8s" repeatCount="indefinite"/></path>`
    : mood === 'serious'
      ? `<circle cx="182" cy="106" r="8" fill="#7cf7ff"/><circle cx="218" cy="106" r="8" fill="#7cf7ff"/><path d="M168 90 l24 8" stroke="#7cf7ff" stroke-width="4" stroke-linecap="round"/><path d="M232 90 l-24 8" stroke="#7cf7ff" stroke-width="4" stroke-linecap="round"/><line x1="188" y1="130" x2="212" y2="130" stroke="#7cf7ff" stroke-width="4" stroke-linecap="round"/>`
      : `<g><circle cx="182" cy="106" r="9" fill="#7cf7ff"/><circle cx="218" cy="106" r="9" fill="#7cf7ff"/><animateTransform attributeName="transform" type="scale" values="1 1;1 1;1 0.1;1 1" keyTimes="0;0.85;0.9;1" dur="2.4s" repeatCount="indefinite" additive="sum"/></g><path d="M188 126 q12 8 24 -2" stroke="#7cf7ff" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const shake = mood === 'scared' ? '<animateTransform attributeName="transform" type="translate" values="0 0;-3 0;3 0;-2 0;0 0" dur="0.25s" repeatCount="indefinite"/>' : '';
  return `<g filter="url(#sh)">${shake}<rect x="140" y="64" width="120" height="160" rx="18" fill="#2b3a4a"/><rect x="152" y="76" width="96" height="70" rx="10" fill="#0e2238"/>${eyes}
    ${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${154 + c * 24}" y="${158 + r * 20}" width="18" height="14" rx="4" fill="${c === 3 ? '#ffd166' : '#5c7186'}"/>`).join('')).join('')}</g>`;
}
export const CINE = {
  clock: wrap(`<g filter="url(#sh)"><circle cx="200" cy="120" r="92" fill="#fff" stroke="#263238" stroke-width="10"/></g>
    ${Array.from({ length: 12 }, (_, k) => `<text x="${200 + 70 * Math.sin((k + 1) * Math.PI / 6)}" y="${126 - 70 * Math.cos((k + 1) * Math.PI / 6)}" text-anchor="middle" font-size="16" font-weight="800" fill="#263238">${k + 1}</text>`).join('')}
    <line x1="200" y1="120" x2="${200 + 45 * Math.sin((8 + 3 / 60) * Math.PI / 6)}" y2="${120 - 45 * Math.cos((8 + 3 / 60) * Math.PI / 6)}" stroke="#263238" stroke-width="8" stroke-linecap="round"/>
    <line x1="200" y1="120" x2="${200 + 68 * Math.sin(3 * Math.PI / 30)}" y2="${120 - 68 * Math.cos(3 * Math.PI / 30)}" stroke="#263238" stroke-width="5" stroke-linecap="round"/>
    <line x1="200" y1="130" x2="200" y2="44" stroke="#e63946" stroke-width="2"><animateTransform attributeName="transform" type="rotate" from="0 200 120" to="360 200 120" dur="60s" repeatCount="indefinite"/></line><circle cx="200" cy="120" r="7" fill="#e63946"/>
    <rect x="160" y="150" width="80" height="26" rx="6" fill="#263238"/><text x="200" y="169" text-anchor="middle" font-family="monospace" font-size="16" font-weight="700" fill="#ffd166">8:03</text>`),
  sigmaWake: wrap(desk + sigmaBig('wake')),
  coffee: wrap(`${desk}<g filter="url(#sh)"><path d="M150 110 h100 v70 a30 30 0 0 1 -30 30 h-40 a30 30 0 0 1 -30 -30z" fill="#fff"/><path d="M250 125 a24 24 0 0 1 0 48" stroke="#fff" stroke-width="12" fill="none"/></g>
    <ellipse cx="200" cy="112" rx="48" ry="9" fill="#5a3418"/><rect x="170" y="140" width="60" height="24" rx="5" fill="#ff5fa2"/><text x="200" y="157" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">π ≠ 3</text>
    ${[175, 200, 225].map((x, i) => `<path d="M${x} 100 q-10 -15 0 -30 q10 -15 0 -30" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"><animate attributeName="opacity" values="0;.85;0" dur="2s" begin="${i * 0.5}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 10;0 -12" dur="2s" begin="${i * 0.5}s" repeatCount="indefinite"/></path>`).join('')}`),
  tablet: wrap(`${desk}<g filter="url(#sh)" transform="rotate(-4 200 150)"><rect x="100" y="80" width="200" height="130" rx="14" fill="#1b1f27"/><rect x="112" y="92" width="176" height="106" rx="7" fill="#7cf7ff"><animate attributeName="fill" values="#7cf7ff;#c9fbff;#7cf7ff" dur="1.2s" repeatCount="indefinite"/></rect>
    <text x="200" y="140" text-anchor="middle" font-size="16" font-weight="800" fill="#0f2b46">1 NOUVEAU</text><text x="200" y="162" text-anchor="middle" font-size="16" font-weight="800" fill="#0f2b46">MESSAGE</text></g>`),
  keys: wrap(`${desk}<g filter="url(#sh)" transform="rotate(-12 200 170)"><circle cx="160" cy="150" r="22" fill="none" stroke="#c9c9c9" stroke-width="6"/>
    <rect x="170" y="150" width="90" height="46" rx="20" fill="#1d1d1f"/><circle cx="198" cy="173" r="6" fill="#444"/><circle cx="222" cy="173" r="6" fill="#444"/><circle cx="246" cy="173" r="5" fill="#e63946"/>
    <path d="M128 168 h-40 l-6 6 l6 6 h10 v-6 h6 v6 h8 v-6 h16z" fill="#d4d4d4"/><path d="M150 128 v-44 l6 -6 l6 6 v8 h-6 v6 h6 v8 h-6 v22z" fill="#e0c060"/></g>
`),
  sigmaScared: wrap(desk + sigmaBig('scared')),
  approx: `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" class="scene evil"><rect width="400" height="260" fill="#120000"/>
    ${Array.from({ length: 26 }, (_, k) => `<rect x="0" y="${k * 10}" width="400" height="2" fill="#ff1a1a" opacity=".08"/>`).join('')}
    <g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;-6 0;5 0;0 0;0 0" keyTimes="0;.7;.74;.78;.82;1" dur="1.6s" repeatCount="indefinite"/>
    <rect x="110" y="34" width="180" height="150" rx="16" fill="#2a0000" stroke="#ff2d2d" stroke-width="4"/>
    <text x="200" y="104" text-anchor="middle" font-family="monospace" font-size="42" font-weight="700" fill="#ff3b3b">π=3</text>
    <rect x="148" y="124" width="104" height="18" fill="#ff3b3b"/><rect x="164" y="124" width="12" height="18" fill="#2a0000"/><rect x="190" y="124" width="12" height="18" fill="#2a0000"/><rect x="216" y="124" width="12" height="18" fill="#2a0000"/>
    <circle cx="160" cy="62" r="8" fill="#ff3b3b"><animate attributeName="r" values="8;3;8" dur="1s" repeatCount="indefinite"/></circle><circle cx="240" cy="62" r="8" fill="#ff3b3b"><animate attributeName="r" values="8;3;8" dur="1s" repeatCount="indefinite"/></circle></g>
    <text x="200" y="222" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="#ff6b6b" letter-spacing="3">L'APPROXIMATEUR</text>
    <rect width="400" height="260" fill="#ff0000" opacity="0"><animate attributeName="opacity" values="0;0;.25;0;0" keyTimes="0;.7;.75;.8;1" dur="1.6s" repeatCount="indefinite"/></rect></svg>`,
  sigmaSerious: wrap(desk + sigmaBig('serious')),
};

// ---------- Décors des mondes 2 à 6 ----------
Object.assign(BG, {
  archives: `<rect width="400" height="260" fill="#3c2f5c"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${i * 82 + 6}" y="20" width="74" height="170" fill="#5b4785"/>${[0, 1, 2, 3].map((r) => `<rect x="${i * 82 + 10}" y="${28 + r * 40}" width="66" height="32" fill="#7a63ad"/>${[0, 1, 2, 3, 4].map((b) => `<rect x="${i * 82 + 13 + b * 12}" y="${30 + r * 40}" width="9" height="28" fill="${['#e9c46a', '#e76f51', '#8ab17d', '#9b8ec4', '#f4a261'][(b + r + i) % 5]}"/>`).join('')}`).join('')}`).join('')}<rect y="196" width="400" height="64" fill="#2a2140"/>`,
  horloges: `<rect width="400" height="260" fill="#16424a"/>${[40, 140, 260, 360].map((x, i) => `<circle cx="${x}" cy="${60 + (i % 2) * 30}" r="${26 + (i % 2) * 8}" fill="#e8f6f3" stroke="#0b2a30" stroke-width="5"/><line x1="${x}" y1="${60 + (i % 2) * 30}" x2="${x + 12 * Math.cos(i)}" y2="${60 + (i % 2) * 30 - 16}" stroke="#0b2a30" stroke-width="3"/>`).join('')}<rect y="196" width="400" height="64" fill="#0d2e33"/>`,
  collines: `<rect width="400" height="260" fill="#bfe8ff"/><circle cx="330" cy="50" r="24" fill="#fff3a3"/><path d="M0 170 q60 -80 130 -20 t140 -40 t130 30 v120 h-400z" fill="#7ccc4d"/><path d="M0 200 q80 -50 160 0 t240 -10 v70 h-400z" fill="#5aa83a"/>${[0, 1, 2].map((k) => `<path d="M${40 + k * 120} ${190 - k * 10} q30 -20 60 0" stroke="#3d7a26" stroke-width="2" fill="none" stroke-dasharray="4 3"/>`).join('')}`,
  tour: `<rect width="400" height="260" fill="#2c5fa0"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 73) % 400}" cy="${(i * 41) % 180}" r="1.4" fill="#fff" opacity=".7"/>`).join('')}<rect x="150" y="40" width="100" height="220" fill="#5b7fb5"/>${Array.from({ length: 8 }, (_, i) => `<path d="M150 ${60 + i * 26} q50 14 100 0" stroke="#3d5e8f" stroke-width="5" fill="none"/>`).join('')}<polygon points="140,40 200,0 260,40" fill="#e76f51"/>`,
  coeur: `<rect width="400" height="260" fill="#14000a"/>${Array.from({ length: 13 }, (_, k) => `<line x1="${k * 32}" y1="0" x2="${k * 32}" y2="260" stroke="#ff2d55" stroke-width="1" opacity=".18"/>`).join('')}${Array.from({ length: 9 }, (_, k) => `<line x1="0" y1="${k * 32}" x2="400" y2="${k * 32}" stroke="#ff2d55" stroke-width="1" opacity=".18"/>`).join('')}<circle cx="200" cy="130" r="90" fill="none" stroke="#ff2d55" stroke-width="2" opacity=".4"/>`,
});
const lines = (arr, x, y, size, color, family = 'Comic Sans MS, cursive', gap = 1.35) => arr.map((t, i) => `<text x="${x}" y="${y + i * size * gap}" text-anchor="middle" font-size="${size}" fill="${color}" font-family="${family}">${String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`).join('');
// Accessoires génériques avec texte : tableau, écran, parchemin, coffre, miroir, carte, panneau
export function propText(kind, txt = []) {
  switch (kind) {
    case 'board': return `<g filter="url(#sh)"><rect x="60" y="26" width="280" height="170" rx="6" fill="#2f5d50"/></g><rect x="68" y="34" width="264" height="154" fill="#3b7a68"/>${lines(txt, 200, 74, 17, '#eaf7ef')}`;
    case 'screen': return `<g filter="url(#sh)"><rect x="70" y="24" width="260" height="170" rx="14" fill="#1d1f22"/></g><rect x="84" y="38" width="232" height="142" rx="8" fill="url(#gScreen)"/>${lines(txt, 200, 74, 15, '#39ff88', 'monospace')}`;
    case 'parchment': return `<g filter="url(#sh)"><path d="M90 30 h220 q-10 85 0 170 h-220 q10 -85 0 -170z" fill="#f3e2b8"/></g>${lines(txt, 200, 74, 16, '#5a3418')}`;
    case 'safe': return `<g filter="url(#sh)"><rect x="100" y="30" width="200" height="170" rx="12" fill="#5f6b7a"/></g><circle cx="200" cy="115" r="52" fill="#3c4653" stroke="#c9d3dd" stroke-width="5"/>${Array.from({ length: 12 }, (_, k) => `<line x1="${200 + 40 * Math.cos(k * Math.PI / 6)}" y1="${115 + 40 * Math.sin(k * Math.PI / 6)}" x2="${200 + 48 * Math.cos(k * Math.PI / 6)}" y2="${115 + 48 * Math.sin(k * Math.PI / 6)}" stroke="#c9d3dd" stroke-width="3"/>`).join('')}<circle cx="200" cy="115" r="14" fill="#c9d3dd"/>${lines(txt, 200, 225, 14, '#fff', 'monospace')}`;
    case 'mirror': return `<g filter="url(#sh)"><ellipse cx="200" cy="112" rx="80" ry="96" fill="#c9a227"/></g><ellipse cx="200" cy="112" rx="68" ry="84" fill="#cfefff"/><line x1="20" y1="230" x2="200" y2="112" stroke="#ff5fa2" stroke-width="4"/><line x1="200" y1="112" x2="380" y2="40" stroke="#ff5fa2" stroke-width="4" stroke-dasharray="6 5"/>${lines(txt, 200, 120, 15, '#2b1d4f')}`;
    case 'map': return `<g filter="url(#sh)"><rect x="70" y="24" width="260" height="176" rx="6" fill="#fdf6e3"/></g>${[30, 50, 70, 90].map((r) => `<ellipse cx="200" cy="112" rx="${r * 1.4}" ry="${r * 0.8}" fill="none" stroke="#7ccc4d" stroke-width="2"/>`).join('')}<circle cx="200" cy="112" r="5" fill="#e63946"/>${lines(txt, 200, 196, 13, '#2b1d4f')}`;
    case 'panel': return `<g filter="url(#sh)"><rect x="110" y="24" width="180" height="180" rx="14" fill="#222831"/></g>${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<circle cx="${150 + c * 50}" cy="${64 + r * 50}" r="18" fill="${(r + c) % 2 ? '#ffd166' : '#3c4653'}"/>`).join('')).join('')}`;
    case 'scale': return `<g filter="url(#sh)"><rect x="190" y="60" width="20" height="130" fill="#8a6b4f"/><rect x="140" y="186" width="120" height="16" rx="6" fill="#6e5440"/></g><line x1="90" y1="70" x2="310" y2="60" stroke="#6e5440" stroke-width="8" stroke-linecap="round"/>${[95, 305].map((x, i) => `<line x1="${x}" y1="${70 - i * 10}" x2="${x - 30}" y2="${130 - i * 10}" stroke="#555"/><line x1="${x}" y1="${70 - i * 10}" x2="${x + 30}" y2="${130 - i * 10}" stroke="#555"/><path d="M${x - 40} ${130 - i * 10} h80 q-40 20 -80 0z" fill="#c9a227"/>`).join('')}${lines(txt, 200, 240, 14, '#fff')}`;
    case 'cubes': return `${[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [0, 2]].map(([c, r]) => `<g transform="translate(${130 + c * 46 - r * 0} ${150 - r * 46})"><polygon points="0,0 40,0 40,40 0,40" fill="#9ccbff" stroke="#2c5fa0" stroke-width="2"/><polygon points="0,0 16,-14 56,-14 40,0" fill="#c9e2ff" stroke="#2c5fa0" stroke-width="2"/><polygon points="40,0 56,-14 56,26 40,40" fill="#5f9ee0" stroke="#2c5fa0" stroke-width="2"/></g>`).join('')}`;
    default: return '';
  }
}
export function sceneText(bg, kind, txt) {
  return `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" class="scene">${defs}${BG[bg] || BG.salle}${propText(kind, txt)}</svg>`;
}
