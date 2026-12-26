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
const medallion = `<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle r="11.600" fill="#8f6f22"/>${ring(16, '<path d="M0 -4C-2.200 -6.500 -1.900 -9.500 0 -11.300C1.900 -9.500 2.200 -6.500 0 -4z" fill="#d6b45c"/>')}<circle r="4.800" fill="#8f6f22"/><circle r="3.900" fill="#d6b45c"/>${ring(6, '<circle cy="-2.200" r=".6" fill="#8f6f22"/>')}</svg>`;

/* The tiled roses of the Majolikahaus: they climb around every window and get thicker towards the cornice. */
const V = "var(--vine)", R1 = "var(--rose)", R2 = "var(--rose2)", B = "var(--bloom)";
const majolica = r => `<circle r="${r}" fill="${R1}"/><path d="M${-r * .75} ${r * .2}C${-r * .3} ${r * .9} ${r * .7} ${r * .7} ${r * .7} 0C${r * .7} ${-r * .55} 0 ${-r * .75} ${-r * .3} ${-r * .3}C${-r * .5} ${r * .1} 0 ${r * .4} ${r * .25} ${r * .05}" fill="none" stroke="${R2}" stroke-width="${r * .24}" stroke-linecap="round"/>`;
const leafAt = (x, y, r, s = 1) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C-3.500 -3 -3.500 -8 0 -11C3.500 -8 3.500 -3 0 0z" fill="${V}"/>`;
const bud = (x, y) => `<circle cx="${x}" cy="${y}" r="1.900" fill="${B}"/>`;
const roseAt = (x, y, r) => `<g transform="translate(${x} ${y})">${majolica(r)}</g>`;
// Drawn on 120 x 172; the window itself covers x 13-107, y 13-141.
function vines(row) {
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
function garland() {
  const half = `<path d="M200 12C176 34 150 34 128 16C106 0 82 6 66 24C50 40 24 38 4 14" fill="none" stroke="${V}" stroke-width="2"/><path d="M200 26C180 10 160 8 140 26C120 44 96 40 80 22C64 4 34 4 12 34M128 16C124 6 114 4 108 8M66 24C60 34 50 34 46 28" fill="none" stroke="${V}" stroke-width="1.300"/>`
    + [[182, 26, 70], [168, 10, -60], [152, 32, 110], [118, 40, 60], [112, 6, -100], [92, 6, 80], [54, 6, -70], [36, 36, 100], [20, 12, -40], [74, 38, 200], [140, 8, 20], [8, 36, 200]].map(([x, y, r]) => leafAt(x, y, r, 1.050)).join("")
    + [[166, 26, 9], [131, 19, 10.500], [98, 32, 7.500], [83, 14, 8.500], [59, 27, 9.500], [28, 18, 8.500], [148, 12, 5.500], [112, 24, 5], [44, 11, 5.500], [12, 31, 5.500]].map(a => roseAt(...a)).join("")
    + [[180, 14], [156, 40], [118, 8], [106, 42], [70, 6], [46, 40], [36, 6], [6, 20], [188, 34], [76, 32]].map(a => bud(...a)).join("");
  return `<svg class="garland" viewBox="0 0 400 46" aria-hidden="true">${half}<g transform="matrix(-1 0 0 1 400 0)">${half}</g>${roseAt(200, 20, 12)}</svg>`;
}

// The wide overhanging cornice with its gilded lion heads
function crown() {
  const lion = `${ring(12, '<path d="M0 -4C-3 -6 -2.400 -9.500 0 -10.500C2.400 -9.500 3 -6 0 -4z" fill="#b18a35"/>')}<path d="M-5 -3C-5 -7 5 -7 5 -3C5 1 3 6 0 6C-3 6 -5 1 -5 -3z" fill="#d6b45c"/><path d="M-3.200 -2.200h2M1.200 -2.200h2M0 -1.500V2M-1.800 2.400L0 1.600L1.800 2.400M-1.400 4.200Q0 5 1.400 4.200" stroke="#6b5116" stroke-width=".8" fill="none" stroke-linecap="round"/>`;
  const xs = [36, 77, 118, 159, 200, 241, 282, 323, 364];
  return `<svg class="crown" viewBox="0 0 400 58" aria-hidden="true"><path d="M0 6h400v9H0z" fill="var(--trim)"/><path d="M0 4h400v3H0z" fill="var(--iron)"/><path d="M4 15h392l-14 20H18z" fill="var(--soffit)"/>${xs.slice(0, -1).map(x => { const m = x + 20.500, k = 200 + (m - 200) * .955; return `<path d="M${m - 11} 18h22l${(k - m - 1.500).toFixed(1)} 13h-19z" fill="var(--bloom)" stroke="#c9a24b" stroke-width="1"/>`; }).join("")}
    <path d="M18 35h364v23H18z" fill="var(--wall)"/><path d="M18 35h364v1.800H18zM18 55.500h364v1.500H18z" fill="#c9a24b"/>${xs.map(x => `<g transform="translate(${200 + (x - 200) * .97} 46) scale(.86)">${lion}</g>`).join("")}</svg>`;
}

// Stadtbahn railing: green iron, gilded sunflowers
const railing = `<svg class="rail" aria-hidden="true"><defs><pattern id="rail" width="84" height="46" patternUnits="userSpaceOnUse"><path d="M0 3h84M0 43h84M0 10h84" stroke="var(--iron)" stroke-width="3"/><path d="M2 3v40M12 10v33M22 10v33M62 10v33M72 10v33M82 3v40" stroke="var(--iron)" stroke-width="2.400"/><circle cx="42" cy="26.500" r="15" fill="none" stroke="var(--iron)" stroke-width="2.600"/><g transform="translate(42 26.500)">${ring(12, '<path d="M0 -3C-2.200 -5 -2 -8.500 0 -10C2 -8.500 2.200 -5 0 -3z" fill="#c9a24b"/>')}<circle r="3.600" fill="#8f6f22"/></g></pattern></defs><rect width="100%" height="46" fill="url(#rail)"/></svg>`;

/* ---------- the houses ----------
   Each look is a house from somewhere: its colours are in style.css under [data-look], its shapes here.
   crown: roof · band: ornament under the motto · trim(row, col): around one window, `front` puts it before
   the shutters · rail: foot of the wall · knob: on closed shutters. Pattern ids must differ between looks. */
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const svg = (cls, box, art) => `<svg class="${cls}" viewBox="${box}" aria-hidden="true">${art}</svg>`;
const strip = (id, w, h, art) => `<svg class="rail" style="height:${h}px" aria-hidden="true"><defs><pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${art}</pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg>`;
const each = (from, to, step, f) => { let s = ""; for (let x = from; x <= to; x += step) s += f(x); return s; };
const T = "var(--trim)", T2 = "var(--trim2)", W = "var(--wall)", TL = "var(--tile)", RF = "var(--roof)", RF2 = "var(--roof2)", I = "var(--iron)", SH = "var(--shut)", SH3 = "var(--shut3)";

const heart = "M0 5.500C-7 1 -6 -5 -3 -5C-1.200 -5 -.3 -3.800 0 -2.800C.3 -3.800 1.200 -5 3 -5C6 -5 7 1 0 5.500z";
const geranium = r => { let s = ""; for (let i = 0; i < 15; i++) s += leafAt(14 + i * 6.600 + r() * 3, 138, r() * 80 - 40, .85); for (let i = 0; i < 19; i++) { const x = 13 + i * 5.200, y = 122 + r() * 11; s += `<circle cx="${x}" cy="${y}" r="${3.200 + r() * 1.600}" fill="${i % 3 ? R1 : R2}"/><circle cx="${x + 2}" cy="${y - 2}" r="1.500" fill="${R2}"/>`; } return s; };
const alm = {
  crown: () => svg("crown", "0 0 400 128", `<path d="M292 22h26v52h-26z" fill="${T}"/><path d="M288 17h34v8h-34z" fill="${RF}"/><path d="M18 128V98L200 18L382 98V128z" fill="${W}"/>${each(30, 126, 12, y => `<path d="M${Math.max(18, 200 - (y - 18) * 2.275)} ${y}H${Math.min(382, 200 + (y - 18) * 2.275)}" stroke="${TL}"/>`)}
    <path d="M200 0L400 88V106L200 18L0 106V88z" fill="${RF}"/><path d="M200 18L400 106V112L200 24L0 112V106z" fill="${RF2}"/>${[-1, 1].map(d => each(1, 9, 1, i => `<circle cx="${200 + d * i * 19.500}" cy="${27.500 + i * 8.580}" r="4.500" fill="${RF2}"/>`)).join("")}
    <path d="M176 118V84a24 24 0 0 1 48 0V118z" fill="${T}"/><path d="M181 118V84a19 19 0 0 1 38 0V118z" fill="${SH3}"/><path transform="translate(200 94) scale(1.900)" d="${heart}" fill="${T}"/>`),
  band: () => svg("garland", "0 0 400 46", `<path d="M0 4H400V14H0z" fill="${RF2}"/>${each(10, 390, 20, x => `<path d="M${x - 10} 14h20c0 9 -5 14 -10 14s-10 -5 -10 -14z" fill="${RF2}"/><path transform="translate(${x} 18) scale(.75)" d="${heart}" fill="${T}"/>`)}`),
  front: true,
  trim: (row, col) => svg("vines", "0 0 120 172", `${geranium(rnd(17 + row * 31 + col * 7))}<path d="M9 135h102l-4 13H13z" fill="${RF2}"/><path d="M9 135h102v3H9z" fill="${T2}"/>`),
  rail: strip("rail-alm", 40, 48, `<path d="M0 0H40V7H0zM0 41H40V48H0z" fill="${RF2}"/><path d="M4 7h32c-4 6 -4 11 0 17c-4 6 -4 11 0 17H4c4 -6 4 -11 0 -17c4 -6 4 -11 0 -17z" fill="${RF}"/><path transform="translate(20 24) scale(1.300)" d="${heart}" fill="${T}"/>`),
  knob: svg("", "-12 -12 24 24", `<path transform="scale(1.900)" d="${heart}" fill="${T}"/>`),
};

const bract = (x, y, s, r, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="${c}">${[0, 120, 240].map(a => `<path transform="rotate(${a})" d="M0 0C-4 -2 -4 -7 0 -9C4 -7 4 -2 0 0z"/>`).join("")}<circle r="1.300" fill="#fff"/></g>`;
const bough = (r, n, place) => { let l = "", f = ""; for (let i = 0; i < n; i++) { const [x, y] = place(i / n, r); if (i % 2) l += leafAt(x, y, r() * 360, .9); f += bract(x + r() * 6 - 3, y + r() * 6 - 3, .7 + r() * .35, r() * 120, i % 4 ? R1 : R2); } return l + f; };
const aegean = {
  crown: () => svg("crown", "0 0 400 112", `<path d="M197 2h6v16h-6z" fill="${T2}"/><circle cx="200" cy="7" r="5" fill="${GOLD}"/><path d="M142 76C142 34 166 14 200 14S258 34 258 76z" fill="${RF}"/><path d="M160 76C160 40 176 20 200 14M240 76C240 40 224 20 200 14M200 14V76" fill="none" stroke="${RF2}" stroke-width="1.500"/><path d="M134 74h132v14H134z" fill="${T}"/>${each(148, 252, 13, x => `<path d="M${x - 2.500} 86v-5a2.500 2.500 0 0 1 5 0v5z" fill="${RF2}"/>`)}
    <path d="M44 88V58a16 16 0 0 1 32 0V88h-7V60a9 9 0 0 0 -18 0V88z" fill="${T}"/><path d="M54 72c0 -10 12 -10 12 0l2 4H52z" fill="${GOLD}"/><path d="M8 88H392a8 8 0 0 1 0 16H8a8 8 0 0 1 0 -16z" fill="${T}"/><path d="M18 103h364v9H18z" fill="${W}"/><path d="M12 103H388v2H12z" fill="${T2}"/>`),
  band: () => svg("garland", "0 0 400 46", `<path d="M0 6C60 30 120 -4 190 14M400 6C350 26 310 0 260 12" fill="none" stroke="${V}" stroke-width="2"/>` + bough(rnd(5), 46, (k, r) => [k * 200, 8 + Math.sin(k * 9) * 7 + r() * 20 * (1 - k)]) + bough(rnd(9), 30, (k, r) => [400 - k * 130, 8 + Math.sin(k * 8) * 6 + r() * 20 * (1 - k)])),
  trim: (row, col) => (row + col) % 3 ? "" : svg("vines", "0 0 120 172", bough(rnd(3 + row * 5 + col), row > 2 ? 14 : 22, (k, r) => row > 2 ? [3 + r() * 9, 150 - k * 70] : [k < .4 ? k * 90 : 3 + r() * 9, k < .4 ? 3 + r() * 6 : (k - .4) * 190])),
  rail: strip("rail-aegean", 32, 40, `<path d="M0 2.500H32M0 37.500H32" stroke="${SH}" stroke-width="3"/><path d="M0 31H4V9H28V25H14V17H21M4 31H32" fill="none" stroke="${SH}" stroke-width="3"/>`),
  knob: svg("", "-12 -12 24 24", `${ring(8, `<path d="M-1.800 -6L0 -11.500L1.800 -6z" fill="${T}"/>`)}<circle r="4.800" fill="${T}"/>`),
};

// The ground floor of the places: `fan` is the light above the front door, `yard(right)` what stands on the pavement
// under the two street windows, `storey` what parts it from the floors above (without one: a plain cornice).
const GLASS = "#f3d999", yard = art => svg("", "0 0 120 60", art), fan = art => svg("", "0 0 120 34", art);
const arch = bars => fan(`<path d="M0 34C0 10 26 0 60 0S120 10 120 34z" fill="${T}"/><path d="M8 34C8 15 32 7 60 7S112 15 112 34z" fill="${GLASS}"/><path d="${bars}" stroke="${T}" stroke-width="3.500" fill="none"/>`);
const planter = (x, w) => `<path d="M${x} 38H${x + w}L${x + w - 3} 60H${x + 3}z" fill="#b8694a"/><path d="M${x - 1.500} 36H${x + w + 1.500}V41H${x - 1.500}z" fill="#95502f"/>`;
const viennaYard = () => yard([22, 98].map(x => `${planter(x - 13, 26)}<circle cx="${x}" cy="22" r="16" fill="${V}"/>${[[-7, 18], [5, 13], [8, 25], [-3, 29]].map(([a, b], i) => i % 2 ? roseAt(x + a, b, 4) : `<circle cx="${x + a}" cy="${b}" r="2" fill="#c9a24b"/>`).join("")}`).join(""));
const parisYard = right => yard(`<g fill="none" stroke="#15171c" stroke-width="2.600" stroke-linecap="round"><path d="M60 26V58M50 59H70"/>${both4(`<path d="M18 14C14 26 18 34 20 40M20 40H38M22 40L16 59M36 40L40 59"/>`)}</g>${both4(`<path d="M16 38H40V42H16z" fill="${R1}"/>`)}<path d="M42 23H78V27H42z" fill="#15171c"/><path d="${right ? "M52 15H60V23H53z" : "M64 13H70L68 18V23H66V18z"}" fill="${T}"/><path d="${right ? "M66 23V12M66 12l-3 -4M66 12l3 -4" : "M50 17H58V23H51z"}" ${right ? `stroke="${R1}" stroke-width="2.600"` : `fill="${T}"`}/>`);
const amsterdamYard = right => yard(right ? `<g fill="none" stroke="#15171c" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"><circle cx="30" cy="42" r="16"/><circle cx="90" cy="42" r="16"/><path d="M30 42L44 20H76L56 42zM44 20L56 42M90 42L74 12H66M40 14H50M45 14L48 24"/></g><path d="M74 14H92V26H76z" fill="#b98a4e"/>${[78, 84, 90].map((x, i) => `<circle cx="${x}" cy="11" r="4" fill="${i % 2 ? "#e6b23a" : R2}"/>`).join("")}` : `<g transform="translate(6 -14)">${[8, 26, 44, 62, 80, 98].map((x, i) => smallTulip(x + 2, 22 + i % 3 * 5, [R1, "#e6b23a", R2][i % 3])).join("")}</g><path d="M4 38H116L112 60H8z" fill="${T}"/><path d="M2 35H118V41H2z" fill="${T2}"/>`);
const newyorkYard = right => yard(right ? `<path d="M20 20H52V60H20z" fill="${R1}"/><path d="M24 25H48V40H24z" fill="#dfeaf0"/><path d="M27 29H45M27 33H45M27 37H38" stroke="#5b6570" stroke-width="1.600"/><path d="M66 26H98V60H66z" fill="#3f6f9c"/><path d="M70 31H94V46H70z" fill="#dfeaf0"/><path d="M73 35H91M73 39H91" stroke="#5b6570" stroke-width="1.600"/>` : `<path d="M30 60V34C30 25 50 25 50 34V60z" fill="${R2}"/><path d="M26 34H54V38H26zM25 56H55V60H25zM36 22H44V27H36zM23 42H30V49H23zM50 42H57V49H50z" fill="${R2}"/><circle cx="40" cy="45" r="4.500" fill="${T}"/><path d="M72 32H104L101 60H75z" fill="#59636b"/><path d="M70 28H106V33H70z" fill="#454d54"/><path d="M81 36V56M88 36V56M95 36V56" stroke="#454d54" stroke-width="2"/>`);
const both4 = s => `${s}<g transform="matrix(-1 0 0 1 120 0)">${s}</g>`;

// Le chat noir, and the lanterns of the boulevards
const cat = `<g transform="translate(240 27) scale(.74)" fill="#15161a"><path d="M-9 0C-12 -9 -8 -15 -4 -18C-6 -21 -6.500 -25 -5 -28L-6 -34L-1.500 -30.500H3.500L8 -34L7 -28C9 -24 7 -20 4 -18C8 -13 9 -6 8 0z"/><path d="M-8 -2C-18 -2 -21 4 -19 11C-18 15 -14 15 -14 12" fill="none" stroke="#15161a" stroke-width="3.400" stroke-linecap="round"/><ellipse cx="-1.300" cy="-25.500" rx="1.500" ry="1.800" fill="#f5cf4a"/><ellipse cx="3.700" cy="-25.500" rx="1.500" ry="1.800" fill="#f5cf4a"/><path d="M-1.300 -27V-24M3.700 -27V-24" stroke="#15161a" stroke-width=".8"/></g>`;
const lamp = side => svg(`lamp ${side}`, "0 0 60 150", `<circle cx="30" cy="30" r="29" fill="#ffd97a" opacity=".22"/><circle cx="30" cy="30" r="19" fill="#ffd97a" opacity=".3"/><path d="M22 18H38L35 42H25z" fill="#ffeaa8"/><g fill="#15171c"><path d="M20 15H40V18.500H20zM24 42H36L33.500 47H26.500zM22 15C23 9 27 7 30 7S37 9 38 15zM28.800 2H31.200V8H28.800zM28.300 46H31.700L33 128H27zM25 62H35V65H25zM26 100H34V103H26zM24 126H36L38 140H22zM19 140H41V150H19z"/><circle cx="30" cy="3" r="2.200"/></g><path d="M22 18L25 42M38 18L35 42M30 18V42" stroke="#15171c" stroke-width="1.400"/><path d="M30 58H18C14 58 14 52 18 52M30 58H42C46 58 46 52 42 52" fill="none" stroke="#15171c" stroke-width="2"/>`);
const paris = {
  crown: () => svg("crown", "0 0 400 122", `${cat}${[[58, 10], [318, 10]].map(([x, y]) => `<path d="M${x} ${y + 8}h30v40h-30z" fill="${W}"/><path d="M${x - 3} ${y + 6}h36v5h-36z" fill="${T2}"/>${[4, 13, 22].map(d => `<path d="M${x + d} ${y - 6}h6l1 12h-8z" fill="#b5694a"/>`).join("")}`).join("")}
    <path d="M44 30H356C368 48 374 72 376 98H24C26 72 32 48 44 30z" fill="${RF}"/>${each(56, 344, 16, x => `<path d="M${x} 32L${200 + (x - 200) * 1.115} 98" stroke="${RF2}"/>`)}<path d="M38 26H362V33H38z" fill="${RF2}"/>
    ${[100, 200, 300].map(x => `<path d="M${x - 24} 96V60C${x - 24} 38 ${x + 24} 38 ${x + 24} 60V96z" fill="${T}"/><path d="M${x - 17} 96V62C${x - 17} 46 ${x + 17} 46 ${x + 17} 62V96z" fill="#f3d999"/><path d="M${x} 50V96M${x - 17} 72H${x + 17}" stroke="${T}" stroke-width="3"/><path d="M${x - 29} 52C${x - 20} 32 ${x + 20} 32 ${x + 29} 52" fill="none" stroke="${T2}" stroke-width="4"/>`).join("")}
    <path d="M4 97H396L388 107H12z" fill="${T}"/><path d="M12 107H388V110H12z" fill="${T2}"/><path d="M18 110H382V122H18z" fill="${W}"/>${each(22, 376, 12, x => `<path d="M${x} 110h6v6h-6z" fill="${T2}"/>`)}`),
  band: () => svg("garland", "0 0 400 46", each(0, 300, 100, x => `<path d="M${x + 4} 6C${x + 20} 40 ${x + 80} 40 ${x + 96} 6" fill="none" stroke="${T2}" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 7"/><path d="M${x + 4} 6C${x + 20} 34 ${x + 80} 34 ${x + 96} 6" fill="none" stroke="${T2}" stroke-width="2"/>`) + each(0, 400, 100, x => `<path d="M${x - 3} 8L${x - 7} 34L${x} 30L${x + 7} 34L${x + 3} 8z" fill="${T2}"/><circle cx="${x}" cy="7" r="6" fill="${T2}"/><circle cx="${x}" cy="7" r="2.500" fill="${W}"/>`)),
  front: true,
  trim: () => svg("vines", "0 0 120 172", `<path d="M4 146h112v5H4z" fill="${T2}"/><g fill="none" stroke="${I}" stroke-width="1.700"><path d="M6 112H114M6 118H114M6 144H114" stroke-width="2.300"/>${each(8, 112, 26, x => `<path d="M${x} 112V146"/>`)}${each(21, 99, 26, x => `<path d="M${x} 118V144M${x - 2} 131c-9 -10 -10 6 -3 3M${x + 2} 131c9 -10 10 6 3 3M${x - 2} 131c-9 10 -10 -6 -3 -3M${x + 2} 131c9 10 10 -6 3 -3"/>`)}</g>${each(8, 112, 26, x => `<circle cx="${x}" cy="110" r="2.400" fill="${GOLD}"/>`)}`),
  storey: strip("rail-paris", 36, 46, `<path d="M0 6H18V34a9 9 0 0 1 -18 0z" fill="${R1}"/><path d="M18 6H36V34a9 9 0 0 1 -18 0z" fill="${T}"/><path d="M0 0H36V8H0z" fill="${I}"/>`),
  yard: parisYard, fan: arch("M60 34V7M60 34L30 11M60 34L90 11"), rail: lamp("l") + lamp("r"),
  knob: svg("", "-12 -12 24 24", `<circle r="6.500" cy="2" fill="none" stroke="${GOLD}" stroke-width="2.400"/><circle r="3.200" cy="-5" fill="${GOLD}"/>`),
};

const steps = [[150, 8, 100, 20], [118, 28, 164, 22], [84, 50, 232, 22], [50, 72, 300, 22], [18, 94, 364, 36]];
const smallTulip = (x, h, c) => `<path d="M${x} 50V${50 - h}" stroke="${V}" stroke-width="2.200"/><path d="M${x} 50C${x - 8} 44 ${x - 8} ${56 - h} ${x - 6} ${54 - h}C${x - 2} ${60 - h} ${x} 44 ${x} 50zM${x} 50C${x + 7} 46 ${x + 8} ${60 - h} ${x + 6} ${58 - h}C${x + 2} ${62 - h} ${x} 44 ${x} 50z" fill="${V}"/><path d="M${x} ${52 - h}C${x - 7} ${51 - h} ${x - 6} ${43 - h} ${x - 5} ${38 - h}L${x - 2} ${42 - h}L${x} ${37 - h}L${x + 2} ${42 - h}L${x + 5} ${38 - h}C${x + 6} ${43 - h} ${x + 7} ${51 - h} ${x} ${52 - h}z" fill="${c}"/>`;
const amsterdam = {
  crown: () => svg("crown", "0 0 400 130", `${steps.map(([x, y, w, h]) => `<path d="M${x} ${y}h${w}v${h + 1}h-${w}z" fill="${W}"/>${each(y + 7, y + h - 1, 7, yy => `<path d="M${x} ${yy}h${w}" stroke="${TL}" stroke-width=".9"/>`)}`).join("")}${steps.map(([x, y, w], i) => { const n = steps[i - 1]; return n ? `<path d="M${x - 5} ${y - 6}h${n[0] - x + 3}v8h-${n[0] - x + 3}zM${n[0] + n[2] + 2} ${y - 6}h${x + w - n[0] - n[2] + 3}v8h-${x + w - n[0] - n[2] + 3}z" fill="${T}"/>` : `<path d="M${x - 5} ${y - 6}h${w + 10}v8h-${w + 10}z" fill="${T}"/>`; }).join("")}
    <path d="M178 0h44v5h-44z" fill="${T}"/><path d="M193 22h14v9h-14z" fill="${SH3}"/><path d="M200 31v13m0 0a4 4 0 1 1 -4 4" fill="none" stroke="${T2}" stroke-width="1.800"/><path d="M176 112V76a24 24 0 0 1 48 0V112z" fill="${T}"/><path d="M181 108V77a19 19 0 0 1 38 0V108z" fill="${SH3}"/><path d="M200 58V108M181 82H219" stroke="${T}" stroke-width="2.500"/>${[118, 282].map(x => `<path d="M${x - 13} 116V94a13 13 0 0 1 26 0V116z" fill="${T}"/><path d="M${x - 9} 113V94a9 9 0 0 1 18 0V113z" fill="#f3d999"/><path d="M${x} 85V113" stroke="${T}" stroke-width="2"/>`).join("")}`),
  band: () => svg("garland", "0 0 400 46", `<path d="M0 10H400V16H0zM0 30H400V36H0z" fill="${T}"/>${each(10, 390, 20, x => `<path d="M${x} 16.500L${x + 6} 23L${x} 29.500L${x - 6} 23z" fill="${T}"/>`)}`),
  trim: () => svg("vines", "0 0 120 172", `<path d="M11 10L4 -4H116L109 10z" fill="${T}"/><path d="M53 11L50 -8H70L67 11z" fill="${T2}"/>`),
  yard: amsterdamYard, fan: fan(`<path d="M0 0H120V34H0z" fill="${T}"/><path d="M8 7H112V34H8z" fill="${GLASS}"/><path d="M8 7L60 34L112 7M34 34L60 7L86 34" stroke="${T}" stroke-width="3.500" fill="none"/>`), rail: "",
  knob: svg("", "-12 -12 24 24", `<path d="M0 -11L9 0L0 11L-9 0z" fill="${T}"/><path d="M0 -5.500L4.500 0L0 5.500L-4.500 0z" fill="${R1}"/>`),
};

// A brick house with fire escapes, a water tower on the roof and the skyline behind it
const newyork = {
  crown: () => svg("crown", "0 0 400 140", `<g fill="${RF2}" opacity=".55"><path d="M6 140V74H34V60H58V140zM330 140V66H352V52H362V66H380V84H396V140z"/><path d="M236 140V62H242V50H248V40H253V26L256 4L259 26V40H264V50H270V62H276V140z"/><path d="M282 140V72H288V58C288 46 292 42 294 26C296 42 300 46 300 58V72H306V140z"/></g>
    <path d="M100 100L108 66M160 100L152 66M112 100V66M148 100V66M104 84H156" stroke="${I}" stroke-width="3.500"/><path d="M100 66H160V32H100z" fill="${RF}"/>${each(106, 154, 8, x => `<path d="M${x} 32V66" stroke="${RF2}" stroke-width="1.500"/>`)}<path d="M100 40H160M100 57H160" stroke="${I}" stroke-width="2"/><path d="M94 33L130 12L166 33z" fill="${I}"/>
    <path d="M196 100V82H222V100z" fill="${TL}"/><path d="M193 79H225V84H193z" fill="${T2}"/>
    <path d="M4 98H396V106H4z" fill="${T}"/><path d="M10 106H390V112H10z" fill="${T2}"/><path d="M18 112H382V140H18z" fill="${W}"/>${each(24, 367, 22.800, x => `<path d="M${x} 112h10v14l-5 5l-5 -5z" fill="${T}"/>`)}`),
  band: () => svg("garland", "0 0 400 46", `<path d="M18 2H382V5H18zM18 41H382V44H18z" fill="${T}"/>${each(40, 360, 40, x => `<g transform="translate(${x} 40)">${[-72, -48, -24, 0, 24, 48, 72].map(a => `<path transform="rotate(${a})" d="M-1.300 -8L-2.200 -31H2.200L1.300 -8z" fill="${a % 48 ? T2 : R1}"/>`).join("")}<path d="M-7 0a7 7 0 0 1 14 0z" fill="${T}"/></g>`)}`),
  front: true,
  // one fire escape down the middle, its ladder from landing to landing; stone lintels, and here and there an air conditioner
  trim: (row, col) => svg("vines", "0 0 120 172", `<path d="M7 -3H113L109 9H11z" fill="${T}"/><path d="M52 -7H68L65 9H55z" fill="${T2}"/>${col === 1 ? `<g fill="none" stroke="${I}"><path d="M-3 147H123" stroke-width="4.500"/><path d="M0 116H120M0 146V116M120 146V116M40 116V146M80 116V146" stroke-width="2.600"/>${each(8, 112, 8, x => `<path d="M${x} 116V146" stroke-width="1.100"/>`)}<path d="M-1 148L8 158M121 148L112 158" stroke-width="2.200"/>${row < 2 ? `<path d="M112 148V206M120 148V206${each(154, 204, 8, y => `M112 ${y}H120`)}" stroke-width="1.800"/>` : ""}</g>`
    : `${(row * 2 + col) % 3 === 0 ? `<g class="ac" transform="translate(0 -5)"><path d="M38 124H82V147H38z" fill="#c9cdcc"/><path d="M38 124H82V128H38zM76 124H82V147H76z" fill="#a4aaaa"/><path d="M42 133H72M42 137H72M42 141H72" stroke="#7c8486" stroke-width="1.700"/></g>` : ""}`}`),
  yard: newyorkYard, fan: fan(`<path d="M-6 0H126L134 26H-14z" fill="${SH}"/><path d="M-14 26H134V33H-14z" fill="${T2}"/><path d="M16 0L10 26M49 0L46 26M71 0L74 26M104 0L110 26" stroke="${SH3}" stroke-width="2"/>`), rail: "",
  road: strip("rail-newyork", 128, 50, `<path d="M0 46H128V50H0z" fill="${I}"/><path d="M8 40V29C8 27 10 26 12 26H24L32 14H58L68 26H80C83 26 85 28 85 31V40z" fill="${R1}"/><path d="M30 25L35 17H44V25zM47 25V17H56.500L63 25z" fill="#dfeaf0"/><path d="M8 32H85" stroke="${I}" stroke-width="3" stroke-dasharray="3 3"/><path d="M38 9H52V14H38z" fill="#fff"/><circle cx="24" cy="40" r="7" fill="${I}"/><circle cx="69" cy="40" r="7" fill="${I}"/><circle cx="24" cy="40" r="2.800" fill="${T}"/><circle cx="69" cy="40" r="2.800" fill="${T}"/><path d="M101 46V28C101 18 115 18 115 28V46zM97 30H119V35H97zM98 43H118V47H98z" fill="${R2}"/>`),
  knob: svg("", "-12 -12 24 24", `<path d="M-5.500 -9V9M5.500 -9V9" stroke="${GOLD}" stroke-width="2.600" stroke-linecap="round"/>`),
};

const [BR, BY, BB] = ["var(--rose)", "var(--rose2)", "var(--bloom)"];
const bauhaus = {
  crown: () => svg("crown", "0 0 400 84", `<path d="M252 18h100v50H252z" fill="${BR}"/><circle cx="96" cy="42" r="30" fill="${BY}"/><path d="M96 12a30 30 0 0 1 0 60z" fill="${I}"/><path d="M150 40h78v30h-78z" fill="${BB}"/><path d="M282 34h58v6h-58zM282 46h58v6h-58z" fill="${W}"/><path d="M368 0v66" stroke="${I}" stroke-width="3"/><path d="M356 10h24M360 18h16" stroke="${I}" stroke-width="2"/><path d="M0 62H400V74H0z" fill="${I}"/><path d="M18 74H382V84H18z" fill="${W}"/>`),
  band: () => svg("garland", "0 0 400 46", each(0, 4, 1, i => { const x = 17 + i * 79; return `<circle cx="${x}" cy="23" r="13" fill="${BB}"/><path d="M${x + 27} 10h26v26h-26z" transform="translate(-13.500 0)" fill="${BR}"/><path d="M${x + 54} 36L${x + 67} 10L${x + 80} 36z" transform="translate(-13.500 0)" fill="${BY}"/>`; })),
  trim: (row, col) => svg("vines", "0 0 120 172", [`<path d="M0 82H60V158H0z" fill="${BY}"/>`, `<path d="M120 2A58 58 0 0 0 62 60H120z" fill="${BR}"/>`, `<path d="M60 92H120V158H60z" fill="${BB}"/>`, `<circle cx="22" cy="24" r="22" fill="${BR}"/>`, `<path d="M60 0H120V50H60z" fill="${BY}"/>`][(row * 2 + col) % 5]),
  rail: strip("rail-bauhaus", 90, 40, `<path d="M0 4H90M0 15H90M0 26H90" stroke="${I}" stroke-width="3"/><path d="M8 3V40" stroke="${I}" stroke-width="4"/>`),
  knob: svg("", "-12 -12 24 24", `<circle r="10" fill="${BY}"/><path d="M0 -10a10 10 0 0 1 0 20z" fill="${BR}"/>`),
};


/* ---------- looks for people rather than places: no houses ----------
   `board` looks lay their months out on a plain ground, style.css says how. `cover` is what lies on a picture until it is
   opened; colours --e1 to --e3 change from card to card.
   These bring their own words as well, see `tl` in app.js. */
const pics = (grounds, motifs) => ym => {
  const m = Number(ym.slice(5)) - 1, [g, h] = grounds[(m + Math.floor(m / 3)) % grounds.length];
  return `<svg viewBox="0 0 60 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${g}" d="M0 0h60v80H0z"/><circle cx="30" cy="38" r="24" fill="${h}"/>${motifs[m]}</svg>`;
};
const box = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const disc = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const hoop = (x, y, r, c, w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const sprinkle = (l, r, c) => l.map(([x, y]) => disc(x, y, r, c)).join("");
const hrt = (x, y, s, c, r = 0) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="${heart}" fill="${c}"/>`;
const path = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fill = (d, c) => `<path d="${d}" fill="${c}"/>`;

const dove = fill("M0 0C-4 -9 -15 -10 -21 -4C-26 -5 -30 -3 -34 1C-28 1 -26 3 -23 6C-17 12 -6 11 0 0z", "#fff") + fill("M0 0C2 -4 1 -8 -3 -9C-7 -9 -8 -5 -7 -2z", "#fff") + fill("M1 -5.500L5 -4L1 -3z", GOLD) + `<circle cx="-2" cy="-5.500" r=".9" fill="#5a1d32"/>` + path("M-8 1C-13 4 -18 3 -21 0", "#d9b9c0", 1.300);
const loveArrow = hrt(30, 40, 3.400, "#f7e3df") + hrt(30, 40, 2.500, "#a62e4c") + path("M9 54L51 26M51 26l-7 .500M51 26l-3.500 6M9 54l1-6M9 54l6 1", GOLD, 1.800);
const loveLetter = fill("M8 26H52V56H8z", "#fbf1e6") + path("M8 26L30 44L52 26M8 56L24 40M52 56L36 40", "#d9b9a8", 1.400) + hrt(30, 43, 1.500, "#a62e4c") + [[16, 16, .8], [30, 12, 1.100], [44, 17, .8]].map(([x, y, k]) => hrt(x, y, k, "#f3c1c4")).join("");
const loveToast = both(`<g transform="translate(20 38) rotate(-12)">${fill("M-8 -18H8C9 -6 5 0 0 1C-5 0 -9 -6 -8 -18z", "#fdf3df")}${fill("M-7.500 -11H7.500C7 -4 4 0 0 0C-4 0 -7 -4 -7.500 -11z", GOLD)}${path("M0 1V18M-6 18H6", "#fdf3df", 1.800)}</g>`) + hrt(30, 14, 1.300, "#fff");
const loveMoon = fill("M37 13.500A16 16 0 1 0 46 38A14.500 14.500 0 0 1 37 13.500z", "#fbeecb") + [[14, 16], [48, 20], [44, 48], [12, 46], [50, 36]].map(([x, y]) => dot(x, y, 1, "#fff")).join("") + path("M10 62H50", GOLD, 1.500) + `<g transform="translate(29 58) scale(.55)">${dove}</g><g transform="translate(31 58) scale(-.55 .55)">${dove}</g>`;
// Love letters: the picture is a card that comes out of its envelope
const lovers = {
  board: true,
  cover: svg("env back", "0 0 100 66", fill("M0 2a2 2 0 0 1 2 -2H98a2 2 0 0 1 2 2V66H0z", "var(--e3)")) + svg("env front", "0 0 100 66", fill("M0 1L50 40L100 1V64a2 2 0 0 1 -2 2H2a2 2 0 0 1 -2 -2z", "var(--e1)") + path("M2 65L41 33M98 65L59 33", "var(--e3)", .800))
    + svg("env flap", "0 0 100 66", fill("M0 2a2 2 0 0 1 2 -2H98a2 2 0 0 1 2 2L54 41Q50 45 46 41z", "var(--e2)")) + `<span class="knob">${svg("", "-12 -12 24 24", `<path d="M0 -11C4 -12 6 -9 8.500 -8C11 -6 11 -3 11.500 0C11 4 11 6 8 8.500C6 11 3 11 0 11.500C-4 11 -6 11 -8.500 8C-11 6 -11 3 -11.500 0C-11 -4 -11 -6 -8 -8.500C-6 -11 -3 -10 0 -11z" fill="#a62e4c"/><circle r="8" fill="#8e2440"/>${hrt(0, .500, 1, "#e7a0ae")}`)}</span>`,
};


const [F1, F2, F3, F4] = ["#e4573d", "#2f8f8b", "#f2b233", "#4a78b8"];

const flag = (x, y, c, w = 20, r = 0) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M${-w / 2} 0H${w / 2}L0 ${w * 1.050}z" fill="${c}"/>`;
const famCake = fill("M13 44H47V64H13z", "#fff4e0") + fill("M13 44H47V50C44 55 41 55 41 50C38 56 34 56 34 50C31 55 28 55 28 50C25 56 21 56 21 50C18 55 13 55 13 50z", F1) + [20, 30, 40].map((x, i) => path(`M${x} 43V33`, ["#fff", F3, "#fff"][i], 2.600) + fill(`M${x} 31c-3-3 0-6 0-9c3 3 3 6 0 9z`, "#ffdf7a")).join("") + path("M8 64H52", "#fff", 2.500);
const famKite = fill("M30 10L47 32L30 54L13 32z", F1) + fill("M30 10L47 32H30z", F3) + fill("M30 54L13 32H30z", F2) + path("M30 54C24 62 36 66 28 76", "#fff", 1.500) + fill("M24 62l7 2l-6 4zM35 68l-7 0l5 5z", "#fff");
const famMug = fill("M14 34H42V52C42 61 14 61 14 52z", "#fff") + path("M42 38c10-2 10 14 0 13", "#fff", 3.500) + fill("M17 36H39V40H17z", "#7a4a2c") + path("M22 28c-4-5 3-7 0-12M31 28c-4-5 3-7 0-12", "#fff", 2) + hrt(28, 49, 1.200, F1);
const famTent = fill("M30 20L52 60H8z", F3) + fill("M30 20L38 60H22z", "#7a4a2c") + fill("M30 20L22 60H8z", F1) + path("M30 20V13", "#fff", 1.500) + flag(35, 11, "#fff", 9, -90) + path("M4 60H56", "#fff", 2.500) + [[14, 14], [46, 12], [50, 28]].map(([x, y]) => dot(x, y, 1.200, "#fff")).join("");
// A line of photos, each wrapped up until its month comes
const family = {
  board: true,
  cover: `<span class="wrap"></span><span class="knob">${svg("", "-14 -10 28 20", fill("M0 0C-5 -9 -14 -9 -13 -2C-13 5 -5 5 0 0C5 5 13 5 13 -2C14 -9 5 -9 0 0z", "var(--e2)") + fill("M-1 1L-7 10L-2.500 8.500L0 3L2.500 8.500L7 10L1 1z", "var(--e2)") + disc(0, 0, 2.800, "var(--e3)"))}</span>`,
};

const [N1, N2, N3] = ["#ff3d8b", "#35d6e8", "#ffd23f"];
const neon = (d, c, w = 2.400) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w * 3}" stroke-linecap="round" stroke-linejoin="round" opacity=".28"/>` + path(d, c, w);
const bolt = "M4 -14L-8 2H0L-4 14L8 -3H0z";
const vinyl = r => `<circle r="${r}" fill="#0d0c11"/>${[.86, .72, .58].map(k => `<circle r="${r * k}" fill="none" stroke="#4a4754" stroke-width="${r * .035}"/>`).join("")}<circle r="${r * .4}" fill="${N1}"/><circle r="${r * .08}" fill="#fff"/><path d="M${-r * .5} ${-r * .75}A${r * .9} ${r * .9} 0 0 1 ${-r * .1} ${-r * .9}L0 0z" fill="#fff" opacity=".16"/>`;

const rockGuitar = `<g transform="translate(30 42) rotate(32)">${fill("M-2 -36H2V-4H-2z", "#d9a066")}${fill("M-4 -43H4L3 -35H-3z", "#1a1820")}${fill("M-3 -8C-14 -12 -13 1 -9 4C-17 10 -13 24 0 23C13 24 17 10 9 4C13 1 12 -10 3 -6z", N1)}${fill("M-6 3H6V7H-6zM-6 11H6V14H-6z", "#1a1820")}${path("M-.800 -36V14M.800 -36V14", "#fff", .5)}</g>`;
const rockVinyl = `<g transform="translate(30 40)">${vinyl(22)}</g>` + path("M52 16L48 30L38 42", "#d8d5e0", 2);
const rockMic = `<g transform="rotate(20 30 40)">${fill("M26 36H34L32 70H28z", "#2b2833")}<circle cx="30" cy="25" r="12" fill="#c9c6d2"/>${path("M19 21C26 27 34 27 41 21M18 27C26 33 34 33 42 27M26 14C24 22 24 30 27 36M34 14C36 22 36 30 33 36", "#7c7888", 1)}${fill("M20 34H40V38H20z", N3)}</g>`;
const rockBolt = `<g transform="translate(30 40) scale(1.750)">${neon(bolt + "z", N3, 1.500)}${fill(bolt, N3)}</g>` + neon("M8 20L14 26M52 20L46 26M8 60L14 54M52 60L46 54", N2, 1.600);
// Records: the sleeve shows the picture once its month is out
const rock = {
  board: true,
  cover: svg("lp", "-30 -30 60 60", vinyl(29)) + `<span class="sleeve"></span><span class="knob">${svg("", "-16 -16 32 32", `<circle r="15" fill="#0d0c11"/>${fill(bolt, N3)}`)}</span>`,
};

// A year as a disc: every month fills one twelfth more of it. One shape, one typeface, one red.
const pie = n => n > 11 ? '<circle cx="50" cy="50" r="50" fill="var(--pie)"/>' : `<path fill="var(--pie)" d="M50 50V0A50 50 0 ${n > 6 ? 1 : 0} 1 ${(50 + 50 * Math.sin(n * Math.PI / 6)).toFixed(2)} ${(50 - 50 * Math.cos(n * Math.PI / 6)).toFixed(2)}z"/>`;
const pure = {
  board: true,
  cover: ym => `<span class="dial" style="--m:${Number(ym.slice(5, 7))}"></span>`,
  scene: ym => svg("", "0 0 100 100", `<circle cx="50" cy="50" r="50" fill="var(--track)"/>${pie(Number(ym.slice(5, 7)))}`),
};

/* ---------- the pictures behind the windows, January to December ---------- */
const WH = "#fffaf0", INK = "#2b2430";
const gift = (c, r) => box(13, 34, 34, 26, c, 1.500) + box(11, 29, 38, 8, c, 1.500) + box(27, 29, 6, 31, r) + path("M30 29C20 28 17 18 23 17C28 16 30 24 30 29C30 24 32 16 37 17C43 18 40 28 30 29", r, 2.600);
const brolly = (c, c2, h) => fill("M8 38C8 20 18 13 30 13S52 20 52 38C48 34 44 34 41 38C37 34 33 34 30 38C27 34 23 34 19 38C16 34 12 34 8 38z", c) + fill("M19 38C19 24 24 15 30 13C36 15 41 24 41 38C37 34 33 34 30 38C27 34 23 34 19 38z", c2) + path("M30 9V13M30 37V58C30 64 22 64 22 58", h, 2.200);
const rain = (c) => path("M10 48l-2 6M18 52l-2 6M42 50l-2 6M50 46l-2 6M38 62l-2 6M12 64l-2 6", c, 1.500);
const MOTIFS_LOVERS = [
  both(fill("M8 40H24V52C24 60 8 60 8 52z", WH) + path("M8 43C3 43 3 52 8 52", WH, 2.200) + hrt(16, 48, .800, "#a62e4c")) + hrt(22, 30, .900, WH, -10) + hrt(38, 27, 1.100, WH, 10) + hrt(30, 17, 1.300, "#f3c1c4"),
  loveLetter,
  `<g transform="translate(46 44) scale(1.050)">${dove}</g>` + path("M49 38C54 34 55 28 53 23", "#8fae7b", 1.500) + [[54, 33, 70], [55, 28, -60], [53, 24, 0]].map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0C-2 -2 -2 -5 0 -7C2 -5 2 -2 0 0z" fill="#8fae7b"/>`).join("") + hrt(17, 22, 1, WH) + hrt(26, 15, .700, WH),
  brolly("#a62e4c", "#d96a80", GOLD) + rain(WH) + hrt(24, 47, .900, "#f7e3df", -8) + hrt(36, 47, .900, "#f7e3df", 8),
  loveArrow,
  hoop(23, 44, 12, GOLD, 3.400) + hoop(38, 44, 12, "#f0d58c", 3.400) + path("M31 35A12 12 0 0 1 34 48", GOLD, 3.400) + fill("M17 27L20 22H26L29 27L23 34z", WH) + path("M17 27H29M20 22L23 34L26 22", "#d9b9c0", .800),
  disc(30, 40, 15, "#f2b56a") + fill("M4 44H56V62H4z", "#5b3a66") + path("M22 48H38M18 53H42M24 58H36", "#f2b56a", 1.800) + fill("M12 45H30L27 50H15z", WH) + fill("M20 43V26L31 43z", WH) + fill("M18.500 43V30L11 43z", "#f3c1c4"),
  loveMoon,
  loveToast,
  box(18, 36, 8, 24, WH, 1) + box(34, 42, 8, 18, WH, 1) + [[22, 33], [38, 39]].map(([x, y]) => path(`M${x} ${y + 3}V${y}`, INK, 1.200) + fill(`M${x} ${y}C${x - 6} ${y - 5} ${x - 1} ${y - 9} ${x} ${y - 15}C${x + 2} ${y - 9} ${x + 6} ${y - 5} ${x} ${y}z`, "#f2b56a")).join("") + path("M11 61H49", GOLD, 3) + hrt(22, 50, .700, "#a62e4c") + hrt(38, 52, .700, "#a62e4c"),
  path("M20 36V28a10 10 0 0 1 20 0V36", WH, 4) + hrt(30, 46, 3.100, GOLD) + disc(30, 43, 3, "#74263f") + fill("M29 43h2l1.500 8h-5z", "#74263f") + path("M45 22L53 14M50 17l3 3", GOLD, 2) + hoop(43, 24, 3, GOLD, 2),
  gift("#a62e4c", GOLD) + hrt(19, 49, .800, WH) + hrt(41, 49, .800, WH) + sprinkle([[12, 16], [48, 12], [52, 26], [8, 28]], 1.400, WH),
];
const MOTIFS_FAMILY = [
  disc(30, 53, 13, WH) + disc(30, 34, 9.500, WH) + box(21, 17, 18, 9, INK, 1) + box(17, 25, 26, 3, INK, 1.500) + sprinkle([[27, 32], [33, 32], [30, 49], [30, 55]], 1.300, INK) + fill("M30 34L40 36L30 38z", "#e08a3c") + path("M21 42C26 46 34 46 39 42M37 43V52", F1, 3.400) + path("M18 50L9 42M42 50L51 42", "#7a4a2c", 1.800),
  fill("M7 32C15 25 24 28 30 33C36 28 45 25 53 32C54 45 44 51 36 46C33 43 27 43 24 46C16 51 6 45 7 32z", F1) + `<ellipse cx="19" cy="38" rx="5" ry="3.400" fill="${WH}"/><ellipse cx="41" cy="38" rx="5" ry="3.400" fill="${WH}"/>` + [[-16, F3], [0, F2], [16, F3]].map(([r, c]) => `<path transform="rotate(${r} 30 32)" d="M30 31C25 24 26 15 30 10C34 15 35 24 30 31z" fill="${c}"/>`).join("") + path("M53 34L56 66", F3, 1.800) + sprinkle([[12, 58], [24, 62], [38, 60], [10, 18], [50, 16]], 1.700, F3),
  famKite,
  fill("M30 14C42 14 47 34 47 43C47 54 40 61 30 61S13 54 13 43C13 34 18 14 30 14z", F3) + path("M14.500 35L20 40L25 35L30 40L35 35L40 40L45.500 35", WH, 2.600) + sprinkle([[21, 27], [30, 24], [39, 27]], 2.200, F1) + path("M14 47C22 52 38 52 46 47", F2, 3.600) + fill("M6 62C12 56 14 62 18 57C22 62 26 57 30 62C34 57 38 62 42 57C46 62 48 56 54 62V68H6z", "#5f9a4c"),
  path("M30 62V40M30 62C27 52 21 46 17 38M30 62C33 52 39 46 43 38", "#3f7a3a", 2) + [[30, 26, F1], [16, 33, F3], [44, 33, WH]].map(([x, y, c]) => `<g transform="translate(${x} ${y})">${ring(6, `<circle cy="-5.500" r="4" fill="${c}"/>`)}<circle r="3.400" fill="${c === F3 ? "#7a4a2c" : "#f2d06b"}"/></g>`).join("") + fill("M21 54L30 58L39 54L36 70H24z", WH),
  famCake,
  disc(30, 40, 17, WH) + [[0, F1], [120, F3], [240, F4]].map(([r, c]) => `<path transform="rotate(${r} 30 40)" d="M30 40C24 32 25 26 30 23A17 17 0 0 1 44.700 31.500C40 32 35 34 30 40z" fill="${c}"/>`).join("") + disc(30, 40, 2.600, WH) + path("M6 61C12 57 16 65 22 61S32 57 38 61S48 65 54 61", WH, 2.200),
  famTent,
  path("M23 24V19C23 15 37 15 37 19V24", INK, 2.600) + box(14, 23, 32, 37, F1, 8) + box(18, 40, 24, 16, F3, 3) + box(18, 28, 24, 8, "#c4472f", 3) + path("M24 46H36", INK, 1.800) + box(10, 38, 5, 16, "#c4472f", 2.500) + box(45, 38, 5, 16, "#c4472f", 2.500),
  [[17, 9], [43, 9], [30, 10]].map(([x, w]) => `<ellipse cx="${x}" cy="44" rx="${w}" ry="15" fill="${x === 30 ? "#e8893a" : "#cf6f28"}"/>`).join("") + path("M30 30C30 24 33 21 37 20", "#3f7a3a", 3.200) + fill("M19 40L23 35L27 40zM33 40L37 35L41 40zM19 47L24 49L27 47L30 50L33 47L36 49L41 47C38 56 22 56 19 47z", INK),
  famMug,
  gift(F2, F3) + sprinkle([[10, 14], [22, 9], [40, 8], [51, 17], [8, 26], [53, 30]], 1.500, WH),
];
const MOTIFS_ROCK = [
  rockGuitar, rockVinyl, rockMic, rockBolt,
  `<ellipse cx="30" cy="46" rx="15" ry="15" fill="${N1}"/><circle cx="30" cy="46" r="11.500" fill="${WH}"/>` + fill("M31 37L25 47H30L28 55L36 44H31z", INK) + box(8, 32, 13, 9, N2, 1.500) + box(39, 32, 13, 9, N2, 1.500) + path("M6 22H20M40 20H54M13 22V32M47 20V32", N3, 2.200) + path("M22 14L32 28M40 12L30 28", "#d9a066", 1.800),
  fill("M8 32H28C29 44 24 48 18 48S8 44 8 32zM32 32H52C52 44 48 48 42 48S31 44 32 32z", INK) + path("M8 32H52", INK, 3.500) + path("M12 36L17 43M36 36L41 43", N2, 2) + neon("M30 12V22M14 16L19 24M46 16L41 24", N3, 1.800) + neon("M16 60C24 66 36 66 44 60", N1, 2),
  box(12, 20, 36, 42, INK, 3) + box(16, 24, 28, 7, N3, 1.500) + sprinkle([[20, 27.500], [26, 27.500], [32, 27.500], [38, 27.500]], 1.500, INK) + disc(30, 47, 12, "#4a4754") + hoop(30, 47, 8, N1, 1.500) + disc(30, 47, 4, N1),
  fill("M22 70V46C16 42 16 36 20 34V16C20 12 26 12 26 16V31H28V29C28 26 33 26 33 29V31H34V16C34 12 40 12 40 16V40C40 46 38 48 37 50V70z", "#f1c9a5") + path("M27 31V38M33.500 31V38M20 38C26 36 30 40 28 45", "#b98560", 1.400) + box(21, 58, 17, 6, INK) + sprinkle([[25, 61], [30, 61], [35, 61]], 1.200, N3),
  path("M12 44V38C12 14 48 14 48 38V44", INK, 5) + box(7, 38, 11, 20, N1, 4) + box(42, 38, 11, 20, N1, 4) + box(15, 40, 5, 16, INK, 2) + box(40, 40, 5, 16, INK, 2) + neon("M25 46v6M30 42v14M35 46v6", N2, 2),
  fill("M30 10C36 22 48 28 46 44C45 56 38 63 30 63S15 56 14 45C13 36 20 34 20 25C25 28 26 32 26 35C31 28 32 20 30 10z", "#f0562e") + fill("M31 31C34 38 40 41 38 50C37 57 34 60 30 60S22 57 22 50C22 45 26 43 27 38C29 40 29 42 29 44C31 41 32 36 31 31z", N3),
  box(8, 24, 44, 30, INK, 3) + box(12, 28, 36, 13, N3, 1.500) + box(18, 33, 24, 6, INK, 3) + disc(23, 36, 2.200, WH) + disc(37, 36, 2.200, WH) + fill("M17 54L20 45H40L43 54z", "#4a4754") + path("M16 30.500H44", N1, 1.500) + neon("M14 64C22 58 26 70 34 64S46 60 50 64", N1, 1.500),
  neon("M30 10L36.500 28L55 28.500L40 40L45.500 58L30 47.500L14.500 58L20 40L5 28.500L23.500 28z", N3, 1.900) + neon("M30 24L33 34L42 34.500L35 40L37.500 49L30 44L22.500 49L25 40L18 34.500L27 34z", N1, 1.500),
];
const PG = "#c9a24b", PR = "#8f2f3f", PB = "#3f5768";
const MOTIFS_PARIS = [
  fill("M8 42C10 26 26 20 38 24C50 27 54 38 51 46C48 42 45 41 42 42C36 34 24 36 20 48C16 50 9 49 8 42z", "#d99a4e") + path("M20 27C22 31 23 35 22 40M30 23C31 28 31 32 30 36M41 26C40 30 39 34 38 38", "#a86a28", 1.800) + fill("M20 54H42C42 64 20 64 20 54z", WH) + path("M42 56C48 55 47 62 41 61M16 65H46", WH, 2),
  fill("M28.500 8H31.500L33 30C34 44 39 56 46 66H38C36 58 24 58 22 66H14C21 56 26 44 27 30z", PB) + box(23, 44, 14, 3, PG) + box(26, 28, 8, 2.500, PG) + hrt(47, 20, 1, PR) + hrt(13, 26, .800, PR),
  fill("M8 40C8 26 24 20 38 22C50 24 55 32 52 38C50 43 40 41 30 43C20 45 9 48 8 40z", PR) + path("M32 22L34 16", PR, 2.600) + path("M10 43C20 46 32 41 51 40", "#6b1f2d", 2.400) + path("M16 60C20 55 26 56 30 60C34 56 40 55 44 60C40 65 34 63 30 60C26 63 20 65 16 60", INK, 2.600),
  brolly(PB, "#7f98a8", PG) + rain(WH),
  path("M14 68V34C14 20 46 20 46 34V68", "#3f6b52", 3) + path("M14 34C6 30 8 20 14 22M46 34C54 30 52 20 46 22", "#3f6b52", 2.400) + disc(14, 20, 4, "#f0a13a") + disc(46, 20, 4, "#f0a13a") + box(12, 34, 36, 13, "#e9d98f", 2) + `<text x="30" y="43.500" text-anchor="middle" font-family="Federo,serif" font-size="9" fill="#3f6b52">METRO</text>`,
  [[54, "#c98aa0"], [40, "#a9b98a"], [26, "#d9b06a"]].map(([y, c]) => fill(`M14 ${y}C14 ${y - 8} 46 ${y - 8} 46 ${y}z`, c) + box(15, y, 30, 3.500, WH, 1.500) + box(14, y + 3.500, 32, 5, c, 2.500)).join(""),
  [[30, 26, 13, PG], [14, 44, 8, "#e6e0d2"], [46, 46, 9, "#d4576a"]].map(([x, y, r, c]) => `<g transform="translate(${x} ${y})">${ring(12, `<path d="M0 ${-r * .35}V${-r}" stroke="${c}" stroke-width="1.700" stroke-linecap="round"/>`)}</g>`).join("") + fill("M0 80V68H8V64H14V68H22L30 60L38 68H46V63H52V68H60V80z", INK),
  fill("M12 50H48L43 59H17z", PR) + fill("M29 12V47H12C15 34 20 20 29 12z", WH) + fill("M32 18C40 26 45 36 46 47H32z", "#e6d3b0") + path("M30.500 10V50", "#7a4a2c", 1.800) + path("M5 63C11 59 15 67 21 63S31 59 37 63S47 67 55 63", WH, 2),
  fill("M8 24C16 20 25 22 30 27C35 22 44 20 52 24V56C44 52 35 54 30 59C25 54 16 52 8 56z", WH) + path("M30 27V59", "#c9bca2", 1.600) + path("M13 31C18 29 23 30 26 32M13 37C18 35 23 36 26 38M13 43C18 41 23 42 26 44M34 32C38 30 43 29 47 31M34 38C38 36 43 35 47 37", "#a89a80", 1.400) + fill("M39 22H44V40L41.500 37L39 40z", PR),
  fill("M20 14H40C42 30 38 40 30 41C22 40 18 30 20 14z", "#f4efe4") + fill("M19.700 24H40.300C40 34 36 40 30 41C24 40 20 34 19.700 24z", PR) + path("M30 41V60M21 61H39", "#f4efe4", 2.400) + [[46, 50], [51, 54], [46, 58], [50, 62]].map(([x, y]) => disc(x, y, 3.200, "#6a4a78")).join(""),
  path("M30 70V34M22 70H38M30 46C24 44 22 40 24 36M30 46C36 44 38 40 36 36", INK, 2.600) + fill("M23 18H37L35 34H25z", "#f7dc93") + path("M23 18H37L35 34H25zM30 18V34", INK, 1.600) + fill("M21 18L30 10L39 18z", INK) + disc(30, 9, 1.800, PG) + sprinkle([[12, 24], [48, 20], [50, 40], [9, 44]], 1.300, "#f7dc93"),
  fill("M10 22H50V66H39V44C39 34 21 34 21 44V66H10z", "#e6dcc6") + box(8, 17, 44, 6, "#cdbf9f") + box(8, 32, 44, 2.500, "#cdbf9f") + fill("M30 2L31.700 6.600L36.500 6.800L32.700 9.800L34 14.500L30 11.800L26 14.500L27.300 9.800L23.500 6.800L28.300 6.600z", PG) + sprinkle([[8, 10], [16, 5], [46, 6], [54, 12], [5, 40], [55, 44], [30, 52]], 1.300, WH),
];
const AO = "#e88a2a", AG = "#3f6f5a", AR = "#b5432f";
const wheel = (x, y) => hoop(x, y, 9.500, INK, 2) + ring(6, `<path d="M0 0V-9" stroke="${INK}" stroke-width=".6"/>`).replace(/<g transform="rotate/g, `<g transform="translate(${x} ${y}) rotate`);
const canalHouse = (x, w, h, c, top) => box(x, 62 - h, w, h, c) + top(x, 62 - h, w, c) + [0, 1, 2].filter(i => i * 9 + 8 < h).map(i => box(x + w / 2 - 4, 65 - h + i * 9, 3.200, 5, WH) + box(x + w / 2 + .800, 65 - h + i * 9, 3.200, 5, WH)).join("");
const stepTop = (x, y, w, c) => box(x + 2, y - 3, w - 4, 4, c) + box(x + 4, y - 6, w - 8, 4, c), neckTop = (x, y, w, c) => fill(`M${x} ${y + 1}C${x + 3} ${y - 1} ${x + 3} ${y - 8} ${x + w / 2} ${y - 9}C${x + w - 3} ${y - 8} ${x + w - 3} ${y - 1} ${x + w} ${y + 1}z`, c), roofTop = (x, y, w, c) => fill(`M${x} ${y + 1}L${x + w / 2} ${y - 9}L${x + w} ${y + 1}z`, c);
const houses = snow => canalHouse(6, 15, 32, AR, stepTop) + canalHouse(22, 16, 38, AG, neckTop) + canalHouse(39, 15, 30, "#c98a4a", roofTop) + (snow ? path("M8 24H19M26 17L30 14.500L34 17M41 28.500L46.500 23L52 28.500", WH, 3) : "");
const MOTIFS_AMSTERDAM = [
  fill("M19 16H35V36C44 38 49 41 49 48H17C19 38 18 26 19 16z", AR) + path("M19 16H35", WH, 4.500) + path("M35 24H28M35 30H28M37 36L32 40", WH, 1.800) + path("M22 49V56M43 49V56M14 57H46C51 57 53 54 52 51", "#d5dce2", 2.600) + sprinkle([[8, 20], [48, 16], [52, 30], [7, 44]], 1.500, WH),
  houses(false) + box(0, 62, 60, 18, "#4d7c8c") + path("M8 67H20M28 70H44M14 74H26", "#a9ccd6", 1.500),
  [[16, 40, .800, "#e6b23a"], [44, 40, .800, "#e78ba0"], [30, 30, 1.150, "#cf3f2f"]].map(([x, y, k, c]) => path(`M${x} 74V${y}`, "#7fb06a", 2) + `<g transform="translate(${x} ${y}) scale(${k})">${fill("M0 9C-10 7 -10 -5 -7 -12C-4 -10 -2 -7 0 -3C2 -7 4 -10 7 -12C10 -5 10 7 0 9z", c)}${fill("M0 9C-5 3 -4 -8 0 -14C4 -8 5 3 0 9z", "#ffffff40")}</g>`).join("") + fill("M30 74C22 70 19 60 20 50C26 56 30 64 30 74zM30 74C38 70 41 60 40 50C34 56 30 64 30 74z", "#5f9a4c"),
  fill("M12 52L8 26L20 36L30 20L40 36L52 26L48 52z", AO) + box(12, 53, 36, 6, "#f2b24a", 1.500) + sprinkle([[8, 25], [30, 19], [52, 25]], 3, "#f2b24a") + sprinkle([[20, 56], [30, 56], [40, 56]], 1.700, AR) + sprinkle([[12, 14], [46, 12], [20, 10]], 1.500, WH),
  wheel(16, 50) + wheel(44, 50) + path("M16 50L23 34H39L44 50M23 34L30 50L39 34M30 50H16M39 34L37 27H43", AR, 2.400) + path("M20 32H27", INK, 3) + box(38, 24, 11, 7, "#d9a45c", 1.500) + [[41, "#cf3f2f"], [46, "#e6b23a"]].map(([x, c]) => disc(x, 21, 3, c)).join(""),
  fill("M22 66L25 34H35L38 66z", "#8a4b34") + fill("M23 34C24 26 36 26 37 34z", INK) + box(28, 56, 4.500, 10, WH) + box(28, 42, 4.500, 5, WH) + `<g transform="translate(30 32) rotate(24)">${ring(4, `<path d="M0 0V-25" stroke="${INK}" stroke-width="1.500"/><path d="M1 -24H7V-7H1z" fill="${WH}"/><path d="M1 -18H7M1 -13H7" stroke="#b9ae9a" stroke-width=".8"/>`)}</g>` + disc(30, 32, 2.300, AO) + path("M4 66H56", "#5f9a4c", 4),
  fill("M6 46H54C52 56 46 60 40 60H18C12 60 8 54 6 46z", AG) + box(6, 44, 48, 3.500, WH, 1) + box(20, 33, 22, 11, "#c98a4a", 1.500) + box(23, 36, 6, 5, WH) + box(32, 36, 6, 5, WH) + path("M50 44V20", INK, 1.600) + fill("M50 20H38V24H50z", AR) + fill("M50 24H38V28H50z", WH) + fill("M50 28H38V32H50z", "#2f5f9c") + path("M4 66C10 62 14 70 20 66S30 62 36 66S46 70 56 66", WH, 2),
  disc(30, 42, 20, "#c8322b") + disc(30, 40, 19, "#f0b83c") + fill("M30 40L48 34A19 19 0 0 1 46 50z", "#fbe08a") + sprinkle([[20, 34], [27, 48], [18, 46], [28, 29]], 2.200, "#d99a28") + path("M30 40L48 34M30 40L46 50", "#d99a28", 1.200),
  fill("M2 50C14 34 46 34 58 50V60H48C46 48 14 48 12 60H2z", AR) + path("M2 48C14 32 46 32 58 48", WH, 2) + path("M10 43V35M20 38V30M30 36.500V28.500M40 38V30M50 43V35M10 35C22 27 38 27 50 35", INK, 1.600) + sprinkle([[10, 34], [30, 27], [50, 34]], 2.200, "#f7dc93") + box(0, 60, 60, 20, "#4d7c8c") + path("M18 66H42M22 71H36", "#a9ccd6", 1.600),
  fill("M8 44C10 34 18 36 26 38C36 40 42 36 48 30C54 34 54 46 50 52C44 60 18 60 11 56C7 54 7 49 8 44z", "#e8b34b") + fill("M10 43C14 37 22 41 29 43C24 49 13 50 10 43z", "#8a5a24") + path("M38 48C41 45 45 45 48 47M40 52C43 50 46 50 48 51", AR, 1.800) + sprinkle([[36, 50]], 1.800, AR),
  fill("M16 40H40V54C40 63 16 63 16 54z", WH) + path("M40 44C48 43 48 55 39 54", WH, 3) + disc(28, 33, 14, "#c98a4a") + path("M17 27L36 44M15 34L30 46M22 21L41 37M39 27L20 44M41 34L27 46M34 21L15 37", "#8a5a24", 1.200) + path("M44 26C41 21 47 19 44 13M50 28C47 24 52 21 50 16", WH, 1.800),
  houses(true) + box(0, 62, 60, 18, WH) + sprinkle([[6, 12], [16, 8], [28, 5], [40, 10], [52, 7], [56, 20], [4, 26]], 1.500, WH),
];

const NY_Y = "#f5b921", NR = "#d23b2a", NB = "#2c4a68", NS = "#dfe7ec";
const empire = (x, y, c, w = 1) => `<g transform="translate(${x} ${y}) scale(${w})">${fill("M-10 0V-20H-8V-30H-5V-38H-2.500V-43L0 -54L2.500 -43V-38H5V-30H8V-20H10V0z", c)}</g>`;
const MOTIFS_NEWYORK = [
  disc(30, 36, 21, NS) + empire(30, 53, NB, .620) + box(14, 43, 7, 11, "#54718c") + box(39, 40, 7, 14, "#54718c") + fill("M10.500 44C18 50 42 50 49.500 44C47 53 39 57 30 57S13 53 10.500 44z", WH) + sprinkle([[20, 24], [40, 25], [15, 34], [45, 34], [24, 32], [37, 19]], 1.500, WH) + fill("M14 55H46L50 66H10z", NR) + box(10, 64, 40, 4, "#9f2a1d", 1),
  fill("M8 24C22 14 40 14 54 24L32 68C31 70 29 70 28 68z", "#f2c14e") + fill("M8 24C22 14 40 14 54 24L52 29C38 20 22 20 10 29z", "#b9733a") + hrt(24, 34, 1, NR) + hrt(39, 33, 1, NR) + hrt(31, 48, 1, NR) + disc(31, 26, 1.500, "#5f8a4c") + disc(20, 41, 1.200, "#5f8a4c") + disc(38, 43, 1.500, "#5f8a4c"),
  box(12, 16, 36, 46, "#c7d0d6", 6) + box(16, 26, 12, 16, NB, 1.500) + box(32, 26, 12, 16, NB, 1.500) + box(20, 18, 20, 5.500, INK, 1) + box(12, 45, 36, 4, NR) + disc(18, 55, 2.800, "#fff3b8") + disc(42, 55, 2.800, "#fff3b8") + disc(30, 54, 4.500, NY_Y) + path("M6 72L16 62M54 72L44 62M10 68H50", INK, 2.400),
  path("M0 54C6 40 12 28 18 22C24 40 36 40 42 22C48 28 54 40 60 54", "#5d5148", 1.800) + [6, 11, 24, 30, 36, 49, 54].map(x => path(`M${x} ${x < 18 ? 58 - x * 1.700 : x > 42 ? 58 - (60 - x) * 1.700 : 36}V57`, "#5d5148", .900)).join("") + [18, 42].map(x => fill(`M${x - 6} 66V20H${x + 6}V66H${x + 3.500}V34C${x + 3.500} 30 ${x + 1} 28 ${x} 27C${x - 1} 28 ${x - 3.500} 30 ${x - 3.500} 34V66z`, "#b07a56") + box(x - 7, 17, 14, 4, "#8d5c3f")).join("") + box(0, 55, 60, 4, "#5d5148") + [[8, 14], [15, 9], [24, 12], [4, 22], [31, 7]].map(([x, y]) => ring(5, `<circle cy="-2" r="1.700" fill="#f3b3c4"/>`).replace(/<g transform="rotate/g, `<g transform="translate(${x} ${y}) rotate`) + disc(x, y, .900, NR)).join("") + path("M4 73C10 69 14 77 20 73S30 69 36 73S46 77 56 73", WH, 2),
  fill("M4 54V42C4 39 6 38 9 38H15L22 25H40L48 38H52C55 38 57 40 57 43V54z", NY_Y) + fill("M19 37L24 28H30V37zM33 37V28H38.500L44 37z", NS) + path("M5 45H56", INK, 3).replace('stroke-linecap="round"', 'stroke-dasharray="3 3"') + box(25, 19, 13, 6, WH, 1) + box(28, 21, 7, 2, INK) + disc(17, 54, 6.500, INK) + disc(44, 54, 6.500, INK) + disc(17, 54, 2.500, WH) + disc(44, 54, 2.500, WH) + box(52, 46, 5, 3, "#fff3b8", 1),
  fill("M14 74C14 58 20 54 27 52H35C42 54 47 60 47 74z", "#6fa392") + fill("M23 32H39V44C39 51 35 54 31 54S23 51 23 44z", "#8cbcab") + [-64, -38, -13, 13, 38, 64].map(a => `<path transform="translate(31 32) rotate(${a})" d="M-1.900 -7L0 -19L1.900 -7z" fill="#6fa392"/>`).join("") + fill("M21 34C21 24 41 24 41 34z", "#6fa392") + path("M27 40H29.500M33 40H35.500M31 41V45M29 48.500H33", "#4b7a6b", 1.200) + path("M15 72C9 60 9 48 10 34", "#8cbcab", 5) + fill("M5 28H15L13 35H7z", NY_Y) + fill("M10 28C5 24 8 18 11 13C12 18 17 23 10 28z", "#ef7d2d"),
  `<g transform="rotate(-24 30 42)">${box(5, 33, 50, 19, "#d99a52", 9.500)}${box(2, 36, 56, 9, "#b5462f", 4.500)}${path("M7 40C11 36 14 44 18 40S26 36 30 40S38 44 42 40S50 36 53 40", NY_Y, 2.200)}${box(5, 43, 50, 9, "#e8b36c", 4.500)}</g>` + `<g transform="translate(46 15)">${ring(10, path("M0 -3V-8", NR, 1.600))}</g><g transform="translate(13 20) scale(.750)">${ring(10, path("M0 -3V-8", WH, 1.800))}</g>`,
  path("M30 36L17 72M30 36L43 72M22 60H38", INK, 2.600) + hoop(30, 36, 20, NR, 2.600) + hoop(30, 36, 11, NR, 1.400) + ring(8, path("M0 0V-20", WH, 1.200)).replace(/<g transform="rotate/g, '<g transform="translate(30 36) rotate') + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + .39; return box(30 + Math.sin(a) * 20 - 3.200, 36 - Math.cos(a) * 20 - 1, 6.400, 5.500, [NY_Y, "#35a0b0", WH, NR][i % 4], 1.500); }).join("") + disc(30, 36, 3, NY_Y),
  fill("M15 24H45L41 68H19z", "#2b6cb0") + fill("M16.300 36H43.700L43 44H17z", WH) + path("M18 40H22V38H25V42H29V38H32V42H36V38H39V41H42", "#2b6cb0", 1.200) + box(13, 19, 34, 6, WH, 2) + box(16, 15, 28, 5, "#e7e2d8", 2) + path("M17 49H43M18 63H42", NY_Y, 1.600) + `<text x="30" y="59" text-anchor="middle" font-family="Federo,serif" font-size="8.500" fill="${WH}">N·Y</text>` + path("M25 11C22 7 28 6 25 1M34 11C31 7 37 6 34 1", WH, 1.800),
  fill("M0 80V62H6V56H12V62H16V50H22V62H40V54H46V46H50V58H56V64H60V80z", "#5d4238") + path("M30 62V44", "#8a4b24", 2.600) + fill("M30 52C26 50 20 53 15 55L17 49L6 44L10 41L7 32L15 34L17 29L24 36L22 20L27 23L30 13L33 23L38 20L36 36L43 29L45 34L53 32L50 41L54 44L43 49L45 55C40 53 34 50 30 52z", "#e2762b") + path("M30 50V24M30 42L18 35M30 42L42 35M30 48L18 46M30 48L42 46", "#f3b25c", 1.300),
  fill("M30 25C20 15 6 22 8 40C10 56 20 68 30 63C40 68 50 56 52 40C54 22 40 15 30 25z", NR) + path("M30 27C29 20 31 14 36 10", "#5b3a24", 2.800) + fill("M34 17C38 8 48 8 52 11C48 19 41 21 34 17z", "#7ba356") + fill("M15 34C16 28 20 25 24 26C19 29 18 34 17 41C15 40 14.500 37 15 34z", "#f08a72"),
  fill("M30 14L43 32H38L48 46H42L53 62H7L18 46H12L22 32H17z", "#2f6b4d") + box(26, 62, 8, 7, "#6b4630") + fill("M30 4L32 10L38 10.200L33.200 14L35 20L30 16.500L25 20L26.800 14L22 10.200L28 10z", NY_Y) + path("M23 31C28 34 34 32 38 29M17 45C26 50 36 47 43 42M12 60C24 65 40 62 49 56", NY_Y, 1.300) + [[25, 38, NR], [35, 38, NY_Y], [21, 52, NY_Y], [31, 53, NR], [40, 51, "#5bb0d0"], [30, 26, "#5bb0d0"]].map(([x, y, c]) => disc(x, y, 2.200, c)).join("") + sprinkle([[8, 14], [50, 18], [6, 36], [55, 38], [14, 24], [46, 8]], 1.400, WH),
];

lovers.scene = pics([["#7d2740", "#c4647a"], ["#4a2547", "#8a5480"], ["#b5566b", "#e9a9ad"], ["#5b2b55", "#b0708f"]], MOTIFS_LOVERS);
family.scene = pics([["#2f7f8a", "#7fc0bd"], ["#e08a3c", "#f8cf86"], ["#4a78b8", "#a5c4e6"], ["#6d9150", "#bcd693"], ["#c9563f", "#f0a48c"]], MOTIFS_FAMILY);
rock.scene = pics([["#1b1230", "#5a1f6e"], ["#2a0f1c", "#a31f4d"], ["#0e2230", "#17677c"], ["#2b2410", "#8a6a1c"]], MOTIFS_ROCK);
paris.scene = pics([["#8fa3b0", "#c9d5da"], ["#d8b6a8", "#f2dfd2"], ["#8a9a7c", "#c6d0b4"], ["#6f7f96", "#b3c0d2"]], MOTIFS_PARIS);
newyork.scene = pics([["#6f93ad", "#bcd3df"], ["#3f5d7a", "#8fb0c6"], ["#d99b6c", "#f3d3b0"], ["#7f9a86", "#c6d6c4"]], MOTIFS_NEWYORK);
amsterdam.scene = pics([["#7ba0b4", "#c3d9e2"], ["#d9b98a", "#f3e3c0"], ["#6f9c8c", "#bcd8c8"], ["#a9b8c4", "#dde6ea"]], MOTIFS_AMSTERDAM);

/* ---------- the special edition: an Advent calendar ----------
   Its own house with 24 numbered doors. Never offered as a style for a year. */
const FIR = "#2f6b4c", FIR2 = "#4f8f66", CR = "#b3303f", CR2 = "#7e1d2b", ICE = "#dcebf2", WOOD = "#7a4a2c", LIT = "#ffd97a";
const firTree = (x, y, k, c, snow) => `<g transform="translate(${x} ${y}) scale(${k})">${box(-2, -6, 4, 7, WOOD)}${[[0, 15], [-11, 12], [-21, 9]].map(([d, w]) => fill(`M0 ${d - 24}L${w} ${d - 5}H${-w}z`, c) + (snow ? fill(`M0 ${d - 24}L${w * .55} ${d - 13.500}L${w * .2} ${d - 15}L0 ${d - 12.500}L${-w * .25} ${d - 15.500}L${-w * .55} ${d - 13.500}z`, WH) : "")).join("")}</g>`;
const flame = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${fill("M0 0C-5 -3 -2 -8 0 -12C2 -8 5 -3 0 0z", LIT)}${fill("M0 -.500C-2 -2 -1 -5 0 -7C1 -5 2 -2 0 -.500z", "#f0862e")}</g>`;
const star5 = (x, y, r, c) => fill(Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5, q = i % 2 ? r * .45 : r; return `${i ? "L" : "M"}${(x + q * Math.sin(a)).toFixed(1)} ${(y - q * Math.cos(a)).toFixed(1)}`; }).join("") + "z", c);
const berries = (x, y, k = 1) => at(x, y, k, disc(-3, 0, 3, CR) + disc(3, 0, 3, CR) + disc(0, -4.500, 3, CR));
const hollyLeaf = (x, y, r, k = 1) => at(x, y, k, fill("M0 0C-3 -2 -7 -3 -6 -7C-8 -10 -6 -13 -4 -14C-4 -18 -1 -20 0 -23C1 -20 4 -18 4 -14C6 -13 8 -10 6 -7C7 -3 3 -2 0 0z", FIR2) + path("M0 -1V-18", FIR, 1), r);
const DOORS = [
  /* 1 Advent wreath */ `<ellipse cx="30" cy="52" rx="23" ry="10" fill="${FIR}"/><ellipse cx="30" cy="49.500" rx="13" ry="4" fill="#1f4a35"/>` + [[14, 46], [24, 42], [37, 42], [47, 46]].map(([x, y], i) => box(x - 3, y - 14, 6, 16, CR, 1) + (i ? path(`M${x} ${y - 14}v-3`, INK, 1.200) : flame(x, y - 14))).join("") + sprinkle([[12, 54], [22, 58], [32, 59], [43, 57], [50, 52]], 2, LIT),
  /* 2 mittens */ `<g transform="rotate(-10 20 40)">${fill("M12 28H28V46C28 56 12 56 12 46z", CR)}${fill("M27 40C33 34 37 40 32 45L27 49z", CR)}${box(10, 22, 20, 8, WH, 3)}${star5(19.500, 41, 5, WH)}</g><g transform="rotate(12 42 46)">${fill("M34 36H50V54C50 64 34 64 34 54z", CR)}${fill("M35 48C29 42 25 48 30 53L35 57z", CR)}${box(32, 30, 20, 8, WH, 3)}${star5(42.500, 49, 5, WH)}</g>`,
  /* 3 snowflake */ `<g transform="translate(30 38)">${ring(6, path("M0 0V-21M0 -9L-5 -14M0 -9L5 -14M0 -15L-4 -19M0 -15L4 -19", WH, 2.200))}</g>`,
  /* 4 St Barbara's cherry twigs */ path("M29 58C28 40 22 30 16 14M30 58C31 38 36 26 45 12M29 44C24 38 18 38 12 34M31 40C36 34 42 34 48 30", WOOD, 2) + [[16, 14], [45, 12], [12, 34], [48, 30], [22, 28], [36, 26]].map(([x, y]) => at(x, y, .550, ring(5, `<circle cy="-5" r="4" fill="${WH}"/>`) + disc(0, 0, 2.600, "#e78ba0"))).join("") + fill("M22 48H38L36 68H24z", "#8fc3d6"),
  /* 5 Krampus */ path("M20 26C10 24 8 14 12 9M40 26C50 24 52 14 48 9", WH, 4.500) + fill("M30 18C44 18 47 32 43 44C40 54 35 60 30 64C25 60 20 54 17 44C13 32 16 18 30 18z", "#4a2f2a") + fill("M20 32L28 36L21 39zM40 32L32 36L39 39z", LIT) + fill("M22 47C27 45 33 45 38 47C37 52 23 52 22 47z", WH) + fill("M27 49C27 56 25 60 28 64C32 66 34 62 32 58C31 55 33 52 33 49z", CR),
  /* 6 St Nicholas */ fill("M30 6C40 14 42 22 41 30H19C18 22 20 14 30 6z", CR) + path("M30 11V28M24 20H36", GOLD, 2.600) + box(18, 28, 24, 4, GOLD, 1) + fill("M20 32H40V40H20z", "#f1c9a5") + fill("M18 36C22 40 25 38 30 39C35 38 38 40 42 36C44 52 38 62 30 66C22 62 16 52 18 36z", WH) + sprinkle([[26, 35.500], [34, 35.500]], 1.300, INK) + path("M52 66V26C52 16 42 16 44 23C45 27 49 26 48 23", GOLD, 2.600),
  /* 7 Linzer cookies */ [[22, 28, 11], [40, 40, 12], [21, 52, 10]].map(([x, y, r], k) => ring(8, "").slice(0, 0) + at(x, y, r / 11, ring(10, `<circle cy="-9" r="3" fill="#e2b06a"/>`) + disc(0, 0, 10, "#e2b06a") + (k === 1 ? hrt(0, 0, 1.100, CR) : disc(0, 0, 4.500, CR)) + sprinkle([[-7, -4], [6, -6], [7, 3], [-5, 6], [2, 8]], .9, WH))).join(""),
  /* 8 snow globe */ disc(30, 34, 19, ICE) + firTree(30, 47, .950, FIR, true) + fill("M12.500 42C20 45 40 45 47.500 42A19 19 0 0 1 12.500 42z", WH) + sprinkle([[19, 30], [24, 22], [38, 24], [42, 33], [20, 38]], 1.300, WH) + fill("M16 52H44L48 63H12z", CR) + path("M18 57H42", GOLD, 1.600),
  /* 9 candy canes */ [[0, 1], [60, -1]].map(([x, d]) => `<g transform="translate(${x} 0) scale(${d} 1)">${path("M42 62L24 26C20 16 8 20 12 30", WH, 6.500)}<path d="M42 62L24 26C20 16 8 20 12 30" fill="none" stroke="${CR}" stroke-width="6.500" stroke-dasharray="4 5"/></g>`).join("") + fill("M30 42C22 34 16 40 18 45C20 50 26 47 30 43C34 47 40 50 42 45C44 40 38 34 30 42z", FIR2) + disc(30, 43, 3, LIT),
  /* 10 bauble */ path("M30 4V18", GOLD, 1.300) + box(26, 17, 8, 6, GOLD, 1.500) + disc(30, 41, 19, CR) + path("M12.500 34C22 40 38 40 47.500 34M12.500 48C22 42 38 42 47.500 48", LIT, 2) + star5(30, 41, 5, LIT) + path("M19 31C21 28 23 26 26 25", "#ffffff90", 2),
  /* 11 punch */ fill("M14 30H42V54C42 62 14 62 14 54z", CR) + path("M42 35C51 34 51 50 42 49", CR, 3.500) + `<ellipse cx="28" cy="30" rx="14" ry="4" fill="${CR2}"/>` + disc(34, 27, 6, "#f0a13a") + disc(34, 27, 4.500, LIT) + path("M34 23v8M30 27h8", "#f0a13a", .9) + path("M20 26V12", WOOD, 2.600) + star5(28, 45, 7, WH) + path("M24 17C21 13 27 11 24 7M44 20C41 16 47 14 44 10", WH, 1.600),
  /* 12 robin */ fill("M12 44C10 30 22 20 34 22C44 24 48 34 44 44C40 54 20 56 12 44z", "#8a6a50") + fill("M44 30C50 42 42 54 30 52C24 44 28 28 38 25z", "#e0592f") + fill("M14 42L2 50L6 38z", "#6d5240") + disc(37, 30, 1.700, INK) + fill("M43 29L51 32L43 34z", LIT) + path("M28 52V59M34 52V59M4 60H56", INK, 1.800) + path("M6 58.500H54", WH, 2.500),
  /* 13 lantern */ path("M22 20C22 8 38 8 38 20", INK, 2) + fill("M18 24L30 15L42 24z", INK) + box(18, 24, 24, 34, "#f7e2a0") + path("M18 24V58M42 24V58M30 24V30", INK, 2.600) + box(26, 44, 8, 13, WH, 1) + flame(30, 43, 1.100) + box(14, 57, 32, 5, INK, 1),
  /* 14 gingerbread man */ `<g fill="#b9743a">${disc(30, 22, 10, "#b9743a")}${path("M30 34L13 32M30 34L47 32", "#b9743a", 9)}${path("M28 46L20 62M32 46L40 62", "#b9743a", 10)}${box(22, 28, 16, 22, "#b9743a", 6)}</g>` + sprinkle([[26.500, 20.500], [33.500, 20.500]], 1.400, WH) + path("M26 25C28 27.500 32 27.500 34 25M11 29v6M49 29v6M15 60l7 4M38 64l7 -4", WH, 1.600) + sprinkle([[30, 36], [30, 42]], 1.900, CR) + berries(30, 31.500, .300),
  /* 15 sledge */ path("M8 60H46C54 60 54 48 47 48M16 60V46M36 60V46", CR, 3) + box(8, 41, 36, 4, "#c98a4a", 1.500) + box(12, 35, 32, 4, "#c98a4a", 1.500) + path("M44 42C52 38 54 28 48 22", WH, 1.600) + firTree(26, 36, .800, FIR2, true) + path("M4 65H56", WH, 2.500),
  /* 16 stocking */ fill("M20 16H38V42C46 44 50 48 48 54C46 62 20 62 20 50z", CR) + box(17, 12, 24, 9, WH, 3) + fill("M38 42C46 44 50 48 48 54C47 57 43 59 39 59C36 54 36 47 38 42z", WH) + fill("M20 46C26 47 29 52 28 58C23 57 20 54 20 50z", WH) + hrt(29, 32, 1, WH),
  /* 17 bells */ `<g transform="rotate(14 20 40)">${fill("M20 24C30 24 28 42 33 48H7C12 42 10 24 20 24z", GOLD)}${disc(20, 51, 3.200, "#8f6f22")}</g><g transform="rotate(-14 40 40)">${fill("M40 24C50 24 48 42 53 48H27C32 42 30 24 40 24z", "#e2c163")}${disc(40, 51, 3.200, "#8f6f22")}</g>` + fill("M30 22C22 12 14 16 16 22C18 27 26 26 30 22C34 26 42 27 44 22C46 16 38 12 30 22z", CR) + disc(30, 22, 3, CR2),
  /* 18 holly */ hollyLeaf(29, 42, -65, 1.050) + hollyLeaf(31, 42, 65, 1.050) + hollyLeaf(30, 41, 0, .950) + berries(30, 45, 1.300),
  /* 19 snowman */ MOTIFS_FAMILY[0],
  /* 20 Silent Night */ path("M22 54V24L42 19V49", WH, 2.600) + fill("M22 24L42 19V25L22 30z", WH) + `<ellipse cx="18" cy="54" rx="5" ry="3.800" transform="rotate(-20 18 54)" fill="${WH}"/><ellipse cx="38" cy="49" rx="5" ry="3.800" transform="rotate(-20 38 49)" fill="${WH}"/>` + star5(12, 20, 3.500, LIT) + star5(50, 34, 3, LIT) + star5(48, 62, 2.500, LIT),
  /* 21 the longest night */ fill("M40 12A12 12 0 1 0 47 31A10.500 10.500 0 0 1 40 12z", LIT) + sprinkle([[12, 16], [22, 10], [16, 30], [52, 18], [54, 34]], 1.200, WH) + fill("M0 80V58L16 40L28 54L42 38L60 56V80z", "#53708c") + fill("M16 40L22 47L17 46L13 49L10 47zM42 38L49 45L43 45L38 48L36 45z", WH) + fill("M0 80V66C20 58 40 60 60 66V80z", WH) + firTree(12, 68, .550, FIR) + firTree(48, 69, .700, FIR),
  /* 22 reindeer */ path("M22 24C18 16 10 18 10 8M16 17L20 9M38 24C42 16 50 18 50 8M44 17L40 9", WOOD, 2.600) + fill("M16 28L6 26L15 34zM44 28L54 26L45 34z", "#a8713f") + fill("M30 22C42 22 44 32 41 42C39 54 36 62 30 62S21 54 19 42C16 32 18 22 30 22z", "#b9824d") + fill("M30 46C38 46 38 62 30 62S22 46 30 46z", "#e3bd8f") + sprinkle([[24, 36], [36, 36]], 1.900, INK) + disc(30, 50, 4.200, CR) + disc(28.700, 48.700, 1.200, "#ffffffb0"),
  /* 23 presents */ gift(CR, GOLD) + sprinkle([[9, 20], [51, 18], [54, 40], [6, 44]], 1.400, WH),
  /* 24 the tree */ box(27, 60, 6, 8, WOOD) + [[62, 21], [48, 17], [34, 13]].map(([y, w], i) => fill(`M30 ${y - 23}L${30 + w} ${y}C${30 + w / 2} ${y + 3} ${30 - w / 2} ${y + 3} ${30 - w} ${y}z`, i % 2 ? FIR2 : FIR)).join("") + [[18, 58], [42, 58], [30, 54], [22, 44], [38, 44], [30, 31]].map(([x, y]) => box(x - 1.200, y - 4, 2.400, 5, WH) + flame(x, y - 4, .500)).join("") + sprinkle([[25, 59], [36, 50], [24, 34], [35, 36], [33, 60]], 1.900, CR) + star5(30, 9, 7, LIT),
];
const GROUND = [0, 2, 1, 3, 1, 2, 1, 0, 2, 3, 0, 2, 3, 0, 2, 0, 0, 1, 2, 1, 2, 2, 3, 0]; // fir, red, night, gold: whatever the picture stands out against
const SNOW = "var(--trim)";
const bulbs = [R1, R2, B, "#8fd08a"];
const advent = {
  advent: true,
  scene: key => { const d = Number(key.slice(8) || 1) - 1, [g, h] = [["#173c33", "#3f7a62"], ["#5e1524", "#a9404d"], ["#16294a", "#48698f"], ["#8a5a24", "#e0b563"]][GROUND[d]]; return `<svg viewBox="0 0 60 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${g}" d="M0 0h60v80H0z"/><circle cx="30" cy="38" r="24" fill="${h}"/>${DOORS[d]}</svg>`; },
  crown: () => svg("crown", "0 0 400 138", `${[[24, 26], [66, 54], [104, 18], [140, 40], [262, 20], [300, 44], [352, 22], [382, 62], [46, 84], [236, 34]].map(([x, y], i) => i % 3 ? dot(x, y, 1.800, "#fff") : star5(x, y, 4, LIT)).join("")}${firTree(29, 134, 1.350, FIR, true)}${firTree(371, 134, 1.350, FIR, true)}
    <path d="M286 40h30v46h-30z" fill="${RF2}"/><path d="M281 42c-2 -10 8 -12 12 -9c4 -5 14 -5 17 0c6 -2 13 2 11 9z" fill="${SNOW}"/>
    <path d="M18 138V128L200 34L382 128V138z" fill="${W}"/><path d="M200 26L388 124L376 134L200 42L24 134L12 124z" fill="${RF}"/>
    <path d="M200 12C206 12 210 15 216 19L392 112C400 118 394 130 386 126C378 128 374 116 364 118C354 120 352 104 340 106C330 108 326 92 314 93C304 94 300 78 288 80C276 81 274 64 262 66C250 67 246 50 234 51C224 51 214 38 200 38S176 51 166 51C154 50 150 67 138 66C126 64 124 81 112 80C100 78 96 94 86 93C74 92 70 108 60 106C48 104 46 120 36 118C26 116 22 128 14 126C6 130 0 118 8 112L184 19C190 15 194 12 200 12z" fill="${SNOW}"/>
    <circle cx="200" cy="92" r="25" fill="${FIR}"/>${`<g transform="translate(200 92)">${ring(14, `<circle cy="-24" r="5" fill="${FIR2}"/>`)}${ring(7, `<circle cy="-24" r="2.600" fill="${CR}"/>`)}</g>`}<circle cx="200" cy="92" r="16.500" fill="${LIT}"/><path d="M200 75.500v33M183.500 92h33" stroke="${RF2}" stroke-width="2.600"/>
    ${at(200, 117, 1.050, fill("M0 0C-9 -8 -16 -3 -13 2C-10 7 -4 4 0 1C4 4 10 7 13 2C16 -3 9 -8 0 0z", CR) + fill("M-1 1L-7 13L-2 11zM1 1L7 13L2 11z", CR) + disc(0, 1, 3, CR2))}`),
  band: () => { const y = x => 9 + 15 * Math.abs(Math.sin(x * Math.PI / 100)); return svg("garland", "0 0 400 46", each(0, 400, 7, x => `<path d="M${x} ${y(x).toFixed(1)}l-6 -5M${x} ${y(x).toFixed(1)}l-5 6M${x} ${y(x).toFixed(1)}l6 -5M${x} ${y(x).toFixed(1)}l5 6" stroke="${x % 2 ? FIR : FIR2}" stroke-width="2.600" stroke-linecap="round"/>`) + each(12, 390, 22, x => { const i = (x - 12) / 22; return `<circle cx="${x}" cy="${(y(x) + 8).toFixed(1)}" r="7" fill="${bulbs[i % 4]}" opacity=".28"/><circle cx="${x}" cy="${(y(x) + 8).toFixed(1)}" r="3.800" fill="${bulbs[i % 4]}"/>`; })); },
  front: true,
  trim: (row, col) => svg("vines", "0 0 120 172", `<path d="${["M4 147C2 138 14 134 24 138C36 131 48 137 58 135C72 130 84 138 96 134C108 132 120 139 116 147z", "M4 147C0 137 16 137 26 134C40 130 50 138 64 136C78 133 86 131 98 137C110 134 118 140 116 147z"][(row + col) % 2]}" fill="${SNOW}"/><path d="${["M7 9C8 0 24 2 34 0C50 -4 66 2 80 -1C96 -4 112 0 113 9z", "M7 9C6 1 20 -2 36 1C52 3 62 -4 78 -2C98 0 114 -1 113 9z"][(row + col) % 2]}" fill="${SNOW}"/>`),
  rail: strip("rail-advent", 150, 58, `<path d="M0 44C30 34 50 48 80 42C110 36 130 46 150 44V58H0z" fill="${SNOW}"/>${firTree(28, 48, 1.050, FIR, true)}${firTree(62, 50, .800, FIR2, true)}${firTree(118, 48, 1, FIR, true)}`),
  knob: "",
};

/* `old` looks are no longer offered, but calendars that have one keep it. */
export const LOOKS = {
  lovers, family, pure,
  wagner: { crown, band: garland, trim: vines, rail: "", storey: railing, yard: viennaYard, fan: arch("M60 34V7M34 34V10M86 34V10M8 26H112"), knob: medallion }, paris, newyork, amsterdam,
  rock: { ...rock, old: true },
  alm: { ...alm, old: true }, aegean: { ...aegean, old: true }, bauhaus: { ...bauhaus, old: true }, advent,
};
