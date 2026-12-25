// What you see through each open window, one small picture per calendar month. viewBox 0 0 60 80.
const g = (id, a, b) => `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const dots = (pts, r, c) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');

const S = [
  // January: snow under the moon
  ['#1d3a78', '#7fa3d8', `<circle cx="42" cy="17" r="8" fill="#fff6d8"/><path d="M0 58q18-14 36-5t24-2v29H0z" fill="#dfeaf8"/><path d="M0 68q22-9 60 0v12H0z" fill="#fff"/><path d="M12 60l7-16 7 16zM14 51l5-14 5 14z" fill="#24508a"/><path d="M19 37l5 14h-5z" fill="#173b6b"/>${dots([[8, 14], [20, 25], [30, 9], [52, 34], [36, 38], [10, 40], [50, 46]], 1.3, '#fff')}`],
  // February: a heart balloon over the roofs
  ['#ff9db0', '#ffd9c7', `<path d="M31 48q-4 9 2 15t0 12" fill="none" stroke="#7c1f35" stroke-width="1"/><path d="M31 48C6 32 13 13 24 15c5 1 7 5 7 8 0-3 3-7 8-8 11-1 16 18-8 33z" fill="#d92f4b"/><path d="M31 48c24-15 19-34 8-33 6 7 4 21-8 33z" fill="#ad1f3a"/><path d="M19 22q2-3 5-3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M0 70l10-8 10 8 9-6 9 6 12-10 10 8v12H0z" fill="#8b3350"/>`],
  // March: crocuses through the last snow
  ['#a9dcf2', '#eef8f5', `<path d="M0 62q30-10 60 0v18H0z" fill="#fff"/><path d="M0 70q30-6 60 2v8H0z" fill="#79b04f"/>${[[15, 50, 1], [31, 42, 1.25], [47, 52, .9]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 8v18M0 24q-6-4-7-12M0 24q6-4 7-12" stroke="#3f7d34" stroke-width="2" fill="none"/><path d="M-7-6q1 14 7 15 6-1 7-15l-4 4-3-8-3 8z" fill="#8a56c2"/><path d="M0-10l3 8 4-4q-1 14-7 15z" fill="#6a3aa3"/><path d="M-1-3h2v7h-2z" fill="#ffb42e"/></g>`).join('')}`],
  // April: umbrella in the rain
  ['#7f9fb8', '#c9dbe0', `<path d="M6 10l-3 8M20 6l-3 8M36 8l-3 8M52 5l-3 8M9 56l-3 8M54 52l-3 8M48 66l-3 8M16 68l-3 8" stroke="#eaf6fb" stroke-width="1.6" stroke-linecap="round"/><path d="M30 22v42q0 6 6 6t5-6" fill="none" stroke="#5b3a29" stroke-width="2.4" stroke-linecap="round"/><path d="M6 44a24 24 0 0 1 48 0q-4-4-8 0-4-4-8 0-4-5-8 0-4-5-8 0-4-4-8 0-4-4-8 0z" fill="#f2b632"/><path d="M30 20a24 24 0 0 1 24 24q-4-4-8 0-4-4-8 0 0-16-8-24z" fill="#d98f1b"/>`],
  // May: a tree in blossom
  ['#8fd3ee', '#e7f6df', `<path d="M0 64q30-10 60 0v16H0z" fill="#7dbb52"/><path d="M28 70q3-14 0-26h6q-2 14 2 26z" fill="#6b4430"/><circle cx="21" cy="36" r="14" fill="#ff9fbd"/><circle cx="40" cy="38" r="13" fill="#ef7fa6"/><circle cx="32" cy="24" r="14" fill="#ffb7cd"/>${dots([[24, 20], [36, 28], [18, 36], [42, 40], [30, 38]], 1.8, '#fff')}${dots([[12, 60], [48, 63], [22, 68]], 1.5, '#ff9fbd')}`],
  // June: strawberries
  ['#fff1c9', '#ffd98a', `<path d="M30 6q-2 12-12 18M30 6q4 14 12 26" stroke="#4d8a3a" stroke-width="2" fill="none"/>${[[18, 26, 1], [42, 36, 1.15]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 4C-13 16-4 27 0 28 4 27 13 16 11 4 7-2-7-2-11 4z" fill="#e2352f"/><path d="M4 0c7 0 9 16-4 28C4 27 13 16 11 4 9 1 7 0 4 0z" fill="#b8221f"/><path d="M-11 4q4-7 11-6 7-1 11 6-5-1-6 1-3-2-5 2-2-4-5-2-1-2-6-1z" fill="#5a9a40"/>${dots([[-5, 10], [2, 9], [-2, 16], [5, 15], [0, 22]], .9, '#ffe08a')}</g>`).join('')}`],
  // July: sailing
  ['#59c1ec', '#c8effa', `<circle cx="47" cy="15" r="7" fill="#ffd84d"/><path d="M0 54h60v26H0z" fill="#1f7fb8"/><path d="M29 14v40H10z" fill="#fff"/><path d="M32 20v34h16z" fill="#e4472f"/><path d="M9 57h43q-5 10-10 10H18q-6 0-9-10z" fill="#7a3f22"/><path d="M0 70q8-4 15 0t15 0 15 0 15 0v10H0z" fill="#15608f"/>`],
  // August: ice cream
  ['#ff8f66', '#ffd2a1', `<path d="M19 40h22L30 74z" fill="#e0a052"/><path d="M30 40h11L30 74z" fill="#bd7c35"/><path d="M22 46l12 14M27 42l9 11M38 46L28 62" stroke="#a5692a" stroke-width="1"/><circle cx="22" cy="33" r="10" fill="#fff3d6"/><circle cx="38" cy="33" r="10" fill="#e85a7d"/><circle cx="30" cy="20" r="11" fill="#8fd0b5"/><path d="M34 10a11 11 0 0 1 0 20 14 14 0 0 0 0-20z" fill="#66ad92"/><circle cx="30" cy="8" r="3.5" fill="#d3202f"/>`],
  // September: kite over stubble fields
  ['#86bfe6', '#f8e7b9', `<path d="M0 60q28-14 60-2v22H0z" fill="#e0a73c"/><path d="M0 70q30-9 60 0v10H0z" fill="#c1812a"/><path d="M36 10l14 14-20 18-6-18z" fill="#e4472f"/><path d="M36 10l14 14-20 18z" fill="#b7311d"/><path d="M36 10l-6 32M24 24h26" stroke="#fff" stroke-width="1"/><path d="M30 42q-10 6-4 13t-12 13" stroke="#24457f" stroke-width="1.4" fill="none"/><path d="M24 48l7 1-5 4zM22 60l7 1-6 3z" fill="#24457f"/>`],
  // October: pumpkin
  ['#5d3a6e', '#f0915a', `<path d="M0 62h60v18H0z" fill="#6b3a2a"/><ellipse cx="30" cy="54" rx="22" ry="16" fill="#ee7a1d"/><ellipse cx="30" cy="54" rx="12" ry="16" fill="#ff9636"/><path d="M36 38c14-2 18 28 0 32 8-6 8-26 0-32z" fill="#c95b10"/><path d="M28 40q0-8 6-11l3 3q-4 2-4 8z" fill="#4f6b2a"/><path d="M10 12q6 2 8 9-8 0-8-9zM46 18q-7 1-8 9 8 0 8-9z" fill="#ffc04a"/>`],
  // November: a candle in the dark
  ['#152850', '#3a4f7f', `<circle cx="30" cy="28" r="24" fill="#f7b844" opacity=".22"/><circle cx="30" cy="28" r="15" fill="#f9c860" opacity=".35"/><path d="M30 12q9 11 5 18a6 6 0 0 1-10 0q-4-7 5-18z" fill="#ffb02e"/><path d="M30 21q4 5 2 9a3 3 0 0 1-4 0q-2-4 2-9z" fill="#fff3c4"/><path d="M29.200 32h1.600v6h-1.600z" fill="#332"/><path d="M22 38h16v28H22z" fill="#fbeedb"/><path d="M32 38h6v28h-6z" fill="#dcc5a4"/><path d="M12 66h36q-2 8-9 8H21q-7 0-9-8z" fill="#c98a2b"/>`],
  // December: the tree
  ['#1b2f63', '#5a5f9c', `<path d="M0 68q30-8 60 0v12H0z" fill="#fff"/><path d="M27 64h6v8h-6z" fill="#6b4430"/><path d="M30 14l11 17h-6l9 15h-6l9 19H13l9-19h-6l9-15h-6z" fill="#2f7d4f"/><path d="M30 14l11 17h-6l9 15h-6l9 19H30z" fill="#1f5e3a"/><path d="M30 5l2.500 6 6.500.5-5 4 1.500 6.500-5.500-3.500-5.500 3.500 1.500-6.500-5-4 6.500-.5z" fill="#ffd04a"/>${dots([[26, 34], [35, 44], [24, 52], [38, 59], [28, 61]], 2, '#e4472f')}${dots([[31, 27], [28, 44], [33, 53], [20, 61]], 1.6, '#ffd04a')}`],
];

export function scene(ym) {
  const m = Number(ym.slice(5)) - 1;
  const [a, b, art] = S[m];
  return `<svg viewBox="0 0 60 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${g('sky' + m, a, b)}</defs><rect width="60" height="80" fill="url(#sky${m})"/>${art}</svg>`;
}
