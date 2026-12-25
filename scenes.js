// What you see through each open window: one plant for every calendar month, drawn flat and
// symmetrical with gold contours, after the Vienna Secession. viewBox 0 0 60 80.
const GOLD = "#c9a24b";
const both = s => `${s}<g transform="matrix(-1 0 0 1 60 0)">${s}</g>`;             // mirrored left and right
const at = (x, y, s, art, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${art}</g>`;
const ring = (n, art) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n})">${art}</g>`).join("");
const p = (d, fill, more = `stroke="${GOLD}" stroke-width=".7"`) => `<path d="${d}" fill="${fill}" ${more}/>`;
const line = (d, c, w = 1.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const dot = (x, y, r, c = GOLD) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;

// The whiplash stems and leaves most plants share
const stems = (c, leaf) => both(line("M30 80C30 66 27 58 20 52C12 45 10 38 14 34", c) + p("M30 80C18 76 7 66 5 50C16 54 28 64 30 80z", leaf)) + line("M30 80V34", c, 1.8);
const blades = (c, leaf) => both(p("M29 80C20 70 13 56 12 38C20 50 28 62 30 80z", leaf) + p("M30 80C26 66 23 54 23 44C28 54 31 66 30 80z", leaf)) + line("M30 80V34", c, 1.8);

const petal5 = c => ring(5, p("M0 0C-7 -4 -7 -12 0 -13C7 -12 7 -4 0 0z", c)) + dot(0, 0, 2.6) + ring(8, dot(0, -4.4, .6));
const snowdrop = p("M0 0C-3 4 -8 9 -6 16C-3 15 -1 9 0 4C1 9 3 15 6 16C8 9 3 4 0 0z", "#f6f4ea") + p("M0 1C-3 7 -3 12 0 15C3 12 3 7 0 1z", "#fff") + dot(0, 0, 1.8, "#7f9f6a");
const crocus = p("M0 8C-9 2 -9 -8 -7 -13L-2 -6L0 -15L2 -6L7 -13C9 -8 9 2 0 8z", "#8d79ad") + p("M0 8C-4 1 -3 -8 0 -15C3 -8 4 1 0 8z", "#b8a7cf") + line("M0 2V-7", GOLD, 1.2);
const tulip = p("M0 9C-10 7 -10 -5 -7 -12C-4 -10 -2 -7 0 -3C2 -7 4 -10 7 -12C10 -5 10 7 0 9z", "#b5533f") + p("M0 9C-5 3 -4 -8 0 -14C4 -8 5 3 0 9z", "#d07d5f");
const bell = p("M0 0C-4 1 -4 5 -5 7C-3 7.500 -2 6.500 0 7.500C2 6.500 3 7.500 5 7C4 5 4 1 0 0z", "#fbf8ee");
const rose = `<circle r="11" fill="#b56a72" stroke="${GOLD}" stroke-width=".8"/>` + line("M-9 3C-4 10 7 8 8 0C8 -6 0 -9 -4 -4C-7 1 0 5 3 1C4 -2 0 -3 -1 -1", "#f0d3cf", 1.3) + line("M-6 -7C0 -12 9 -6 9 1", "#f0d3cf", 1.1);
const poppy = p("M0 0C-14 4 -15 -10 -7 -13C-3 -14 -1 -11 0 -9C1 -11 3 -14 7 -13C15 -10 14 4 0 0z", "#a93e2d") + p("M0 1C-9 8 -15 2 -12 -4C-7 -3 -2 -3 0 1C2 -3 7 -3 12 -4C15 2 9 8 0 1z", "#c45a42") + dot(0, 0, 3, "#25312c") + ring(9, dot(0, -4.600, .6));
const sunflower = ring(16, p("M0 -5C-2.500 -8 -2 -12 0 -14.500C2 -12 2.500 -8 0 -5z", "#d9a530")) + `<circle r="6.500" fill="#5a4024" stroke="${GOLD}" stroke-width=".8"/>` + ring(8, dot(0, -4, .7)) + ring(4, dot(0, -1.600, .6));
const ginkgo = p("M0 10C-1 4 -8 2 -13 -3C-10 -10 -4 -12 -1 -11L0 -5L1 -11C4 -12 10 -10 13 -3C8 2 1 4 0 10z", "#d3a63a", 'stroke="#8d6a1d" stroke-width=".7"') + [-8, -4, 4, 8].map(x => line(`M0 7C${x / 4} 2 ${x * .7} -2 ${x} -6`, "#8d6a1d", .6)).join("");
const lantern = p("M0 -9C-9 -6 -9 5 0 12C9 5 9 -6 0 -9z", "#c9682f") + line("M0 -9V12M0 -9C-5 -4 -5 5 0 12M0 -9C5 -4 5 5 0 12", "#f0c07a", .8);
const grapes = [[-7, 0], [-2.400, 0], [2.400, 0], [7, 0], [-4.800, 4.600], [0, 4.600], [4.800, 4.600], [-2.400, 9.200], [2.400, 9.200], [0, 13.800]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.800" fill="#5e4a72" stroke="${GOLD}" stroke-width=".6"/>`).join("");
const vine = p("M0 6C-4 8 -9 7 -11 3L-8 1L-11 -4L-5 -4L-4 -9L0 -6L4 -9L5 -4L11 -4L8 1L11 3C9 7 4 8 0 6z", "#7d8f52");
const star = ring(8, p("M0 0L-1.400 -4L0 -9L1.400 -4z", GOLD, ""));

// ground, halo behind the plant, plant
const S = [
  ["#33504f", "#6f8b86", stems("#a9bda4", "#6d8c7a") + both(at(14, 33, .72, petal5("#e9ebe4"))) + at(30, 28, 1.150, petal5("#fbfaf4"))],                       // January: hellebore
  ["#56716a", "#92a89b", blades("#c4d1a8", "#8aa473") + both(line("M30 60C28 44 22 30 14 30", "#c4d1a8") + at(14, 30, .95, snowdrop)) + line("M30 40C30 24 33 18 30 18", "#c4d1a8") + at(30, 18, 1.200, snowdrop)], // February: snowdrop
  ["#d9d3bd", "#efe9d6", blades("#6f8656", "#89a069") + both(at(14, 36, .8, crocus, -10)) + at(30, 30, 1.200, crocus)],                                        // March: crocus
  ["#a9bfae", "#d5dfcc", stems("#52714f", "#6c8d62") + both(at(14, 32, .78, tulip, -8)) + at(30, 28, 1.200, tulip)],                                          // April: tulip
  ["#3f6251", "#6f917a", both(p("M29 80C14 72 4 52 8 24C22 38 31 58 30 80z", "#8fae7b") + line("M29 78C18 66 12 50 11 32", "#c9d8a6", .8)) + line("M30 78C30 50 30 34 30 14", "#dbe6c0") + both([[22, 24], [20, 36], [22, 48]].map(([x, y]) => line(`M30 ${y - 6}Q24 ${y - 7} ${x} ${y}`, "#dbe6c0", .9) + at(x, y, 1, bell)).join("")) + at(30, 12, .9, bell)], // May: lily of the valley
  ["#dfd6c4", "#f3ecdd", stems("#5f7a5b", "#7c9670") + both(at(14, 33, .72, rose)) + at(30, 27, 1.150, rose)],                                                 // June: rose
  ["#c9b98a", "#eadfb9", stems("#5d7048", "#7d8f5c") + both(at(14, 34, .7, poppy)) + at(30, 29, 1.150, poppy)],                                               // July: poppy
  ["#4d7280", "#86a6ab", stems("#a9b86f", "#7f9854") + both(at(13, 36, .62, sunflower)) + at(30, 27, 1.180, sunflower)],                                       // August: sunflower
  ["#cfc39d", "#ece3c4", line("M30 80C26 60 34 40 30 8", "#6b5136", 2) + both(line("M30 24C20 22 12 26 13 34", "#6b5136", 1.200) + at(13, 38, .9, grapes) + at(15, 24, .8, vine)) + at(30, 46, 1.100, grapes) + at(30, 20, 1.200, vine)], // September: grapes
  ["#5c3b36", "#96685a", both(line("M30 80C30 60 22 52 14 44", "#d8b97a") + line("M30 66C30 50 22 34 14 22", "#d8b97a") + at(14, 42, .8, ginkgo, -28) + at(15, 20, .75, ginkgo, -20)) + line("M30 80V34", "#d8b97a", 1.800) + at(30, 30, 1.150, ginkgo)], // October: ginkgo
  ["#2c3a4c", "#5d6e80", both(line("M30 80C30 56 20 48 13 30", "#a3a879") + at(13, 38, .85, lantern) + p("M28 74C18 72 12 64 11 56C20 58 27 64 28 74z", "#77865f")) + line("M30 80C31 50 29 30 30 14", "#a3a879", 1.800) + at(30, 28, 1.200, lantern)], // November: physalis
  ["#1f3a35", "#48675c", line("M30 80V20", "#8d6a3a", 2.200) + both([28, 38, 48, 58, 68].map((y, i) => p(`M30 ${y - 10}C${26 - i * 2} ${y - 2} ${22 - i * 3.500} ${y + 1} ${20 - i * 4} ${y}C${22 - i * 3} ${y + 5} ${27 - i} ${y + 4} 30 ${y + 3}z`, i % 2 ? "#4f7a62" : "#3f6852") + dot(21 - i * 3.800, y + 4, 1.500)).join("")) + [34, 45, 56, 67].map(y => dot(30, y, 1.200)).join("") + at(30, 14, 1, star)], // December: the tree
];

export function scene(ym) {
  const [ground, halo, art] = S[Number(ym.slice(5)) - 1];
  return `<svg viewBox="0 0 60 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${ground}" d="M0 0h60v80H0z"/><circle cx="30" cy="29" r="23" fill="${halo}" stroke="${GOLD}" stroke-width=".9"/><circle cx="30" cy="29" r="25.500" fill="none" stroke="${GOLD}" stroke-width=".5"/>${art}</svg>`;
}

// The gilded sunflower of the Karlsplatz station, on closed shutters
export const medallion = `<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle r="11.600" fill="#8f6f22"/>${ring(16, '<path d="M0 -4C-2.200 -6.500 -1.900 -9.500 0 -11.300C1.900 -9.500 2.200 -6.500 0 -4z" fill="#d6b45c"/>')}<circle r="4.800" fill="#8f6f22"/><circle r="3.900" fill="#d6b45c"/>${ring(6, '<circle cy="-2.200" r=".6" fill="#8f6f22"/>')}</svg>`;

/* The tiled roses of the Majolikahaus: they climb around every window and get thicker towards the cornice. */
const V = "var(--vine)", R1 = "var(--rose)", R2 = "var(--rose2)", B = "var(--bloom)";
const majolica = r => `<circle r="${r}" fill="${R1}"/><path d="M${-r * .75} ${r * .2}C${-r * .3} ${r * .9} ${r * .7} ${r * .7} ${r * .7} 0C${r * .7} ${-r * .55} 0 ${-r * .75} ${-r * .3} ${-r * .3}C${-r * .5} ${r * .1} 0 ${r * .4} ${r * .25} ${r * .05}" fill="none" stroke="${R2}" stroke-width="${r * .24}" stroke-linecap="round"/>`;
const leafAt = (x, y, r, s = 1) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C-3.500 -3 -3.500 -8 0 -11C3.500 -8 3.500 -3 0 0z" fill="${V}"/>`;
const bud = (x, y) => `<circle cx="${x}" cy="${y}" r="1.900" fill="${B}"/>`;
const roseAt = (x, y, r) => `<g transform="translate(${x} ${y})">${majolica(r)}</g>`;
// Drawn on 120 x 172; the window itself covers x 13-107, y 13-141.
export function vines(row) {
  const side = [
    // top row: full bloom
    `<path d="M60 4C40 2 14 0 7 14C1 28 12 40 6 58C1 74 12 86 6 104C2 118 9 132 5 150" fill="none" stroke="${V}" stroke-width="1.700"/><path d="M7 14C2 8 4 2 0 0M6 58C2 52 1 48 0 46M6 104C10 98 10 94 9 90" fill="none" stroke="${V}" stroke-width="1.100"/>`
      + leafAt(26, 3, 60) + leafAt(42, 5, 120) + leafAt(4, 40, 20) + leafAt(9, 74, -20) + leafAt(4, 90, 200, .9) + leafAt(7, 126, 160) + leafAt(6, 140, -25, .9) + roseAt(8, 11, 7.500) + roseAt(6, 57, 5.500) + roseAt(7, 105, 4.500) + roseAt(34, 3, 4.500) + bud(18, 7) + bud(3, 28) + bud(9, 44) + bud(3, 80) + bud(9, 92) + bud(3, 122) + bud(49, 6),
    `<path d="M22 6C12 2 7 10 7 22C7 40 2 52 6 70C10 88 3 104 6 124C8 136 4 144 6 154" fill="none" stroke="${V}" stroke-width="1.500"/>`
      + leafAt(4, 34, 15) + leafAt(8, 60, -18) + leafAt(4, 84, 200, .9) + leafAt(8, 118, 165) + roseAt(9, 11, 6) + roseAt(5, 71, 5) + bud(20, 6) + bud(5, 46) + bud(8, 96) + bud(4, 132),
    `<path d="M7 26C8 44 3 58 6 76C9 94 4 108 6 128C7 138 5 146 6 154" fill="none" stroke="${V}" stroke-width="1.400"/>` + leafAt(7, 27, -8) + leafAt(5, 62, 18) + leafAt(7, 92, -15) + leafAt(5, 124, 195, .9) + roseAt(6, 78, 5) + bud(7, 44) + bud(4, 106),
    `<path d="M6 62C8 78 4 92 6 112C7 126 5 140 6 154" fill="none" stroke="${V}" stroke-width="1.400"/>` + leafAt(6, 64, 6) + leafAt(5, 94, 20) + leafAt(7, 118, -18) + roseAt(6, 104, 4) + bud(6, 82) + bud(5, 132),
  ][Math.min(row, 3)];
  return `<svg class="vines" viewBox="0 0 120 172" aria-hidden="true">${side}<g transform="matrix(-1 0 0 1 120 0)">${side}</g></svg>`;
}

// Below the cornice the roses run together into one long garland
export function garland() {
  const half = `<path d="M200 12C176 34 150 34 128 16C106 0 82 6 66 24C50 40 24 38 4 14" fill="none" stroke="${V}" stroke-width="2"/><path d="M200 26C180 10 160 8 140 26C120 44 96 40 80 22C64 4 34 4 12 34M128 16C124 6 114 4 108 8M66 24C60 34 50 34 46 28" fill="none" stroke="${V}" stroke-width="1.300"/>`
    + [[182, 26, 70], [168, 10, -60], [152, 32, 110], [118, 40, 60], [112, 6, -100], [92, 6, 80], [54, 6, -70], [36, 36, 100], [20, 12, -40], [74, 38, 200], [140, 8, 20], [8, 36, 200]].map(([x, y, r]) => leafAt(x, y, r, 1.050)).join("")
    + [[166, 26, 9], [131, 19, 10.500], [98, 32, 7.500], [83, 14, 8.500], [59, 27, 9.500], [28, 18, 8.500], [148, 12, 5.500], [112, 24, 5], [44, 11, 5.500], [12, 31, 5.500]].map(a => roseAt(...a)).join("")
    + [[180, 14], [156, 40], [118, 8], [106, 42], [70, 6], [46, 40], [36, 6], [6, 20], [188, 34], [76, 32]].map(a => bud(...a)).join("");
  return `<svg class="garland" viewBox="0 0 400 46" aria-hidden="true">${half}<g transform="matrix(-1 0 0 1 400 0)">${half}</g>${roseAt(200, 20, 12)}</svg>`;
}

// The wide overhanging cornice with its gilded lion heads
export function crown() {
  const lion = `${ring(12, '<path d="M0 -4C-3 -6 -2.400 -9.500 0 -10.500C2.400 -9.500 3 -6 0 -4z" fill="#b18a35"/>')}<path d="M-5 -3C-5 -7 5 -7 5 -3C5 1 3 6 0 6C-3 6 -5 1 -5 -3z" fill="#d6b45c"/><path d="M-3.200 -2.200h2M1.200 -2.200h2M0 -1.500V2M-1.800 2.400L0 1.600L1.800 2.400M-1.400 4.200Q0 5 1.400 4.200" stroke="#6b5116" stroke-width=".8" fill="none" stroke-linecap="round"/>`;
  const xs = [36, 77, 118, 159, 200, 241, 282, 323, 364];
  return `<svg class="crown" viewBox="0 0 400 58" aria-hidden="true"><path d="M0 6h400v9H0z" fill="var(--trim)"/><path d="M0 4h400v3H0z" fill="var(--iron)"/><path d="M4 15h392l-14 20H18z" fill="var(--soffit)"/>${xs.slice(0, -1).map(x => { const m = x + 20.500, k = 200 + (m - 200) * .955; return `<path d="M${m - 11} 18h22l${(k - m - 1.500).toFixed(1)} 13h-19z" fill="var(--bloom)" stroke="#c9a24b" stroke-width="1"/>`; }).join("")}
    <path d="M18 35h364v23H18z" fill="var(--wall)"/><path d="M18 35h364v1.800H18zM18 55.500h364v1.500H18z" fill="#c9a24b"/>${xs.map(x => `<g transform="translate(${200 + (x - 200) * .97} 46) scale(.86)">${lion}</g>`).join("")}</svg>`;
}

// Stadtbahn railing: green iron, gilded sunflowers
export const railing = `<svg class="rail" aria-hidden="true"><defs><pattern id="rail" width="84" height="46" patternUnits="userSpaceOnUse"><path d="M0 3h84M0 43h84M0 10h84" stroke="var(--iron)" stroke-width="3"/><path d="M2 3v40M12 10v33M22 10v33M62 10v33M72 10v33M82 3v40" stroke="var(--iron)" stroke-width="2.400"/><circle cx="42" cy="26.500" r="15" fill="none" stroke="var(--iron)" stroke-width="2.600"/><g transform="translate(42 26.500)">${ring(12, '<path d="M0 -3C-2.200 -5 -2 -8.500 0 -10C2 -8.500 2.200 -5 0 -3z" fill="#c9a24b"/>')}<circle r="3.600" fill="#8f6f22"/></g></pattern></defs><rect width="100%" height="46" fill="url(#rail)"/></svg>`;
