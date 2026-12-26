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

/* ---------- the six looks ----------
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

const paris = {
  crown: () => svg("crown", "0 0 400 122", `${[[58, 10], [318, 10]].map(([x, y]) => `<path d="M${x} ${y + 8}h30v40h-30z" fill="${W}"/><path d="M${x - 3} ${y + 6}h36v5h-36z" fill="${T2}"/>${[4, 13, 22].map(d => `<path d="M${x + d} ${y - 6}h6l1 12h-8z" fill="#b5694a"/>`).join("")}`).join("")}
    <path d="M44 30H356C368 48 374 72 376 98H24C26 72 32 48 44 30z" fill="${RF}"/>${each(56, 344, 16, x => `<path d="M${x} 32L${200 + (x - 200) * 1.115} 98" stroke="${RF2}"/>`)}<path d="M38 26H362V33H38z" fill="${RF2}"/>
    ${[100, 200, 300].map(x => `<path d="M${x - 24} 96V60C${x - 24} 38 ${x + 24} 38 ${x + 24} 60V96z" fill="${T}"/><path d="M${x - 17} 96V62C${x - 17} 46 ${x + 17} 46 ${x + 17} 62V96z" fill="#f3d999"/><path d="M${x} 50V96M${x - 17} 72H${x + 17}" stroke="${T}" stroke-width="3"/><path d="M${x - 29} 52C${x - 20} 32 ${x + 20} 32 ${x + 29} 52" fill="none" stroke="${T2}" stroke-width="4"/>`).join("")}
    <path d="M4 97H396L388 107H12z" fill="${T}"/><path d="M12 107H388V110H12z" fill="${T2}"/><path d="M18 110H382V122H18z" fill="${W}"/>${each(22, 376, 12, x => `<path d="M${x} 110h6v6h-6z" fill="${T2}"/>`)}`),
  band: () => svg("garland", "0 0 400 46", each(0, 300, 100, x => `<path d="M${x + 4} 6C${x + 20} 40 ${x + 80} 40 ${x + 96} 6" fill="none" stroke="${T2}" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 7"/><path d="M${x + 4} 6C${x + 20} 34 ${x + 80} 34 ${x + 96} 6" fill="none" stroke="${T2}" stroke-width="2"/>`) + each(0, 400, 100, x => `<path d="M${x - 3} 8L${x - 7} 34L${x} 30L${x + 7} 34L${x + 3} 8z" fill="${T2}"/><circle cx="${x}" cy="7" r="6" fill="${T2}"/><circle cx="${x}" cy="7" r="2.500" fill="${W}"/>`)),
  front: true,
  trim: () => svg("vines", "0 0 120 172", `<path d="M4 146h112v5H4z" fill="${T2}"/><g fill="none" stroke="${I}" stroke-width="1.700"><path d="M6 112H114M6 118H114M6 144H114" stroke-width="2.300"/>${each(8, 112, 26, x => `<path d="M${x} 112V146"/>`)}${each(21, 99, 26, x => `<path d="M${x} 118V144M${x - 2} 131c-9 -10 -10 6 -3 3M${x + 2} 131c9 -10 10 6 3 3M${x - 2} 131c-9 10 -10 -6 -3 -3M${x + 2} 131c9 10 10 -6 3 -3"/>`)}</g>${each(8, 112, 26, x => `<circle cx="${x}" cy="110" r="2.400" fill="${GOLD}"/>`)}`),
  rail: strip("rail-paris", 36, 46, `<path d="M0 6H18V34a9 9 0 0 1 -18 0z" fill="${R1}"/><path d="M18 6H36V34a9 9 0 0 1 -18 0z" fill="${T}"/><path d="M0 0H36V8H0z" fill="${I}"/>`),
  knob: svg("", "-12 -12 24 24", `<circle r="6.500" cy="2" fill="none" stroke="${GOLD}" stroke-width="2.400"/><circle r="3.200" cy="-5" fill="${GOLD}"/>`),
};

const steps = [[150, 8, 100, 20], [118, 28, 164, 22], [84, 50, 232, 22], [50, 72, 300, 22], [18, 94, 364, 36]];
const smallTulip = (x, h, c) => `<path d="M${x} 50V${50 - h}" stroke="${V}" stroke-width="2.200"/><path d="M${x} 50C${x - 8} 44 ${x - 8} ${56 - h} ${x - 6} ${54 - h}C${x - 2} ${60 - h} ${x} 44 ${x} 50zM${x} 50C${x + 7} 46 ${x + 8} ${60 - h} ${x + 6} ${58 - h}C${x + 2} ${62 - h} ${x} 44 ${x} 50z" fill="${V}"/><path d="M${x} ${52 - h}C${x - 7} ${51 - h} ${x - 6} ${43 - h} ${x - 5} ${38 - h}L${x - 2} ${42 - h}L${x} ${37 - h}L${x + 2} ${42 - h}L${x + 5} ${38 - h}C${x + 6} ${43 - h} ${x + 7} ${51 - h} ${x} ${52 - h}z" fill="${c}"/>`;
const amsterdam = {
  crown: () => svg("crown", "0 0 400 130", `${steps.map(([x, y, w, h]) => `<path d="M${x} ${y}h${w}v${h + 1}h-${w}z" fill="${W}"/>${each(y + 7, y + h - 1, 7, yy => `<path d="M${x} ${yy}h${w}" stroke="${TL}" stroke-width=".9"/>`)}`).join("")}${steps.map(([x, y, w], i) => { const n = steps[i - 1]; return n ? `<path d="M${x - 5} ${y - 6}h${n[0] - x + 3}v8h-${n[0] - x + 3}zM${n[0] + n[2] + 2} ${y - 6}h${x + w - n[0] - n[2] + 3}v8h-${x + w - n[0] - n[2] + 3}z" fill="${T}"/>` : `<path d="M${x - 5} ${y - 6}h${w + 10}v8h-${w + 10}z" fill="${T}"/>`; }).join("")}
    <path d="M178 0h44v5h-44z" fill="${T}"/><path d="M193 22h14v9h-14z" fill="${SH3}"/><path d="M200 31v13m0 0a4 4 0 1 1 -4 4" fill="none" stroke="${T2}" stroke-width="1.800"/><path d="M176 112V76a24 24 0 0 1 48 0V112z" fill="${T}"/><path d="M181 108V77a19 19 0 0 1 38 0V108z" fill="${SH3}"/><path d="M200 58V108M181 82H219" stroke="${T}" stroke-width="2.500"/>${[118, 282].map(x => `<path d="M${x - 13} 116V94a13 13 0 0 1 26 0V116z" fill="${T}"/><path d="M${x - 9} 113V94a9 9 0 0 1 18 0V113z" fill="#f3d999"/><path d="M${x} 85V113" stroke="${T}" stroke-width="2"/>`).join("")}`),
  band: () => svg("garland", "0 0 400 46", `<path d="M0 10H400V16H0zM0 30H400V36H0z" fill="${T}"/>${each(10, 390, 20, x => `<path d="M${x} 16.500L${x + 6} 23L${x} 29.500L${x - 6} 23z" fill="${T}"/>`)}`),
  trim: () => svg("vines", "0 0 120 172", `<path d="M11 10L4 -4H116L109 10z" fill="${T}"/><path d="M53 11L50 -8H70L67 11z" fill="${T2}"/>`),
  rail: strip("rail-amsterdam", 66, 50, smallTulip(9, 25, R1) + smallTulip(25, 32, "#e6b23a") + smallTulip(42, 24, R2) + smallTulip(57, 30, R1)),
  knob: svg("", "-12 -12 24 24", `<path d="M0 -11L9 0L0 11L-9 0z" fill="${T}"/><path d="M0 -5.500L4.500 0L0 5.500L-4.500 0z" fill="${R1}"/>`),
};

const [BR, BY, BB] = ["var(--rose)", "var(--rose2)", "var(--bloom)"];
const bauhaus = {
  crown: () => svg("crown", "0 0 400 84", `<path d="M252 18h100v50H252z" fill="${BR}"/><circle cx="96" cy="42" r="30" fill="${BY}"/><path d="M96 12a30 30 0 0 1 0 60z" fill="${I}"/><path d="M150 40h78v30h-78z" fill="${BB}"/><path d="M282 34h58v6h-58zM282 46h58v6h-58z" fill="${W}"/><path d="M368 0v66" stroke="${I}" stroke-width="3"/><path d="M356 10h24M360 18h16" stroke="${I}" stroke-width="2"/><path d="M0 62H400V74H0z" fill="${I}"/><path d="M18 74H382V84H18z" fill="${W}"/>`),
  band: () => svg("garland", "0 0 400 46", each(0, 4, 1, i => { const x = 17 + i * 79; return `<circle cx="${x}" cy="23" r="13" fill="${BB}"/><path d="M${x + 27} 10h26v26h-26z" transform="translate(-13.500 0)" fill="${BR}"/><path d="M${x + 54} 36L${x + 67} 10L${x + 80} 36z" transform="translate(-13.500 0)" fill="${BY}"/>`; })),
  trim: (row, col) => svg("vines", "0 0 120 172", [`<path d="M0 82H60V158H0z" fill="${BY}"/>`, `<path d="M120 2A58 58 0 0 0 62 60H120z" fill="${BR}"/>`, `<path d="M60 92H120V158H60z" fill="${BB}"/>`, `<circle cx="22" cy="24" r="22" fill="${BR}"/>`, `<path d="M60 0H120V50H60z" fill="${BY}"/>`][(row * 2 + col) % 5]),
  rail: strip("rail-bauhaus", 90, 40, `<path d="M0 4H90M0 15H90M0 26H90" stroke="${I}" stroke-width="3"/><path d="M8 3V40" stroke="${I}" stroke-width="4"/>`),
  knob: svg("", "-12 -12 24 24", `<circle r="10" fill="${BY}"/><path d="M0 -10a10 10 0 0 1 0 20z" fill="${BR}"/>`),
};


/* ---------- looks for people rather than places ----------
   These also bring their own pictures behind the windows: four motifs, on changing grounds. */
const pics = (grounds, motifs) => ym => {
  const m = Number(ym.slice(5)) - 1, [g, h] = grounds[(m + Math.floor(m / 4)) % grounds.length];
  return `<svg viewBox="0 0 60 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${g}" d="M0 0h60v80H0z"/><circle cx="30" cy="38" r="24" fill="${h}"/>${motifs[m % motifs.length]}</svg>`;
};
const hrt = (x, y, s, c, r = 0) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="${heart}" fill="${c}"/>`;
const path = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fill = (d, c) => `<path d="${d}" fill="${c}"/>`;

const dove = fill("M0 0C-4 -9 -15 -10 -21 -4C-26 -5 -30 -3 -34 1C-28 1 -26 3 -23 6C-17 12 -6 11 0 0z", "#fff") + fill("M0 0C2 -4 1 -8 -3 -9C-7 -9 -8 -5 -7 -2z", "#fff") + fill("M1 -5.500L5 -4L1 -3z", GOLD) + `<circle cx="-2" cy="-5.500" r=".9" fill="#5a1d32"/>` + path("M-8 1C-13 4 -18 3 -21 0", "#d9b9c0", 1.300);
const lovers = {
  scene: pics([["#7d2740", "#c4647a"], ["#4a2547", "#8a5480"], ["#b5566b", "#e9a9ad"]], [
    hrt(30, 40, 3.400, "#f7e3df") + hrt(30, 40, 2.500, "#a62e4c") + path("M9 54L51 26M51 26l-7 .500M51 26l-3.500 6M9 54l1-6M9 54l6 1", GOLD, 1.800),
    fill("M8 26H52V56H8z", "#fbf1e6") + path("M8 26L30 44L52 26M8 56L24 40M52 56L36 40", "#d9b9a8", 1.400) + hrt(30, 43, 1.500, "#a62e4c") + [[16, 16, .8], [30, 12, 1.100], [44, 17, .8]].map(([x, y, k]) => hrt(x, y, k, "#f3c1c4")).join(""),
    both(`<g transform="translate(20 38) rotate(-12)">${fill("M-8 -18H8C9 -6 5 0 0 1C-5 0 -9 -6 -8 -18z", "#fdf3df")}${fill("M-7.500 -11H7.500C7 -4 4 0 0 0C-4 0 -7 -4 -7.500 -11z", GOLD)}${path("M0 1V18M-6 18H6", "#fdf3df", 1.800)}</g>`) + hrt(30, 14, 1.300, "#fff"),
    `<circle cx="30" cy="30" r="15" fill="#fbeecb"/><circle cx="37" cy="26" r="13" fill="var(--h, #c4647a)"/>` + [[14, 16], [48, 20], [44, 48], [12, 46], [50, 36]].map(([x, y]) => dot(x, y, 1, "#fff")).join("") + path("M10 62H50", GOLD, 1.500) + `<g transform="translate(29 58) scale(.55)">${dove}</g><g transform="translate(31 58) scale(-.55 .55)">${dove}</g>`,
  ]),
  crown: () => svg("crown", "0 0 400 124", `<circle cx="336" cy="24" r="16" fill="#fbeecb"/><circle cx="343" cy="20" r="14" fill="var(--sky1)"/>${[[40, 20], [78, 44], [300, 50], [370, 58], [120, 12], [276, 14]].map(([x, y]) => dot(x, y, 1.800, "#fff")).join("")}
    <path d="M18 124V108L200 52L382 108V124z" fill="${W}"/><path d="M200 34L396 96C400 100 400 108 394 110L200 52L6 110C0 108 0 100 4 96z" fill="${RF}"/>${[-1, 1].map(d => each(1, 10, 1, k => `<circle cx="${200 + d * k * 18.500}" cy="${46 + k * 5.700}" r="6" fill="${RF2}"/>`)).join("")}
    ${hrt(200, 34, 5.400, T)}${hrt(200, 34, 4.400, RF)}<path d="M200 24V44M190 34H210" stroke="${T}" stroke-width="0"/>${hrt(200, 34, 2.200, GOLD)}<g transform="translate(140 50) scale(.9)">${dove}</g><g transform="translate(262 50) scale(-.9 .9)">${dove}</g>`),
  band: () => svg("garland", "0 0 400 46", `<path d="M0 6C50 34 90 34 133 8C180 36 222 36 267 8C310 34 350 34 400 6" fill="none" stroke="${T2}" stroke-width="1.800"/>` + [[18, 16], [42, 25], [67, 28], [92, 24], [116, 15], [151, 17], [176, 26], [200, 29], [224, 26], [249, 17], [284, 15], [308, 24], [333, 28], [358, 25], [382, 16]].map(([x, y], k) => hrt(x, y + 6, k % 2 ? 1.150 : 1.500, k % 3 ? R1 : R2, k % 2 ? 8 : -8)).join("")),
  trim: (row, col) => svg("vines", "0 0 120 172", both2([`<path d="M60 4C38 3 12 0 7 14C2 34 11 54 6 78" fill="none" stroke="${V}" stroke-width="1.700"/>` + leafAt(28, 3, 70) + leafAt(5, 40, 15) + leafAt(9, 60, -20) + roseAt(8, 11, 8) + roseAt(22, 5, 4.500) + roseAt(6, 32, 4) + hrt(6, 84, .9, R1), `<path d="M8 100C3 118 10 134 6 152" fill="none" stroke="${V}" stroke-width="1.500"/>` + leafAt(7, 112, 14) + leafAt(6, 136, -16) + roseAt(6, 124, 5) + hrt(7, 98, .9, R2)][(row + col) % 2])),
  rail: strip("rail-lovers", 56, 46, `<path d="M0 3H56M0 43H56" stroke="${I}" stroke-width="3"/><path d="M0 43L28 3L56 43M0 3L28 43L56 3" fill="none" stroke="${I}" stroke-width="1.500"/><path d="M23 20v-4a5 5 0 0 1 10 0v4" fill="none" stroke="${T2}" stroke-width="2.200"/>${hrt(28, 27, 1.700, GOLD)}<path d="M51 23v-3a5 5 0 0 1 5 -5M0 15a5 5 0 0 1 5 5v3" fill="none" stroke="${T2}" stroke-width="2"/>${hrt(56, 29, 1.300, R1)}${hrt(0, 29, 1.300, R1)}`),
  knob: svg("", "-12 -12 24 24", `${hrt(0, 0, 1.900, GOLD)}<circle cy="-1.500" r="2" fill="${SH3}"/><path d="M-1 -1h2l1 5h-4z" fill="${SH3}"/>`),
};
function both2(s) { return `${s}<g transform="matrix(-1 0 0 1 120 0)">${s}</g>`; }

const [F1, F2, F3, F4] = ["#e4573d", "#2f8f8b", "#f2b233", "#4a78b8"];
const flag = (x, y, c, w = 20, r = 0) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M${-w / 2} 0H${w / 2}L0 ${w * 1.050}z" fill="${c}"/>`;
const sills = [ // what stands on the window sills
  `<path d="M70 136c-2 -16 4 -20 9 -21l-1 -9l5 4h6l5 -4l-1 11c5 6 6 12 5 19z" fill="#3b3330"/><path d="M98 134c10 0 10 -9 6 -14" fill="none" stroke="#3b3330" stroke-width="3.500" stroke-linecap="round"/><circle cx="82" cy="115" r="1.300" fill="#f2d06b"/><circle cx="89" cy="115" r="1.300" fill="#f2d06b"/>`,
  `<path d="M22 122h20l-3 15H25z" fill="${F1}"/>${leafAt(32, 123, 0, 1.500)}${leafAt(29, 123, -42, 1.300)}${leafAt(35, 123, 42, 1.300)}<circle cx="32" cy="103" r="5" fill="${F3}"/><path d="M80 126h18l-3 11H83z" fill="${F4}"/><circle cx="89" cy="120" r="8" fill="${V}"/>`,
  `<path d="M36 122h48v15H36z" fill="#fff4e0"/><path d="M36 122h48v5c-4 5 -8 5 -8 0c-4 6 -8 6 -8 0c-4 5 -8 5 -8 0c-4 6 -8 6 -8 0c-4 5 -8 5 -8 0c-4 5 -8 5 -8 0z" fill="${F1}"/>${[46, 60, 74].map((x, i) => `<path d="M${x} 122v-9" stroke="${[F2, F4, F2][i]}" stroke-width="3"/><path d="M${x} 112c-3 -3 0 -6 0 -8c2 3 3 5 0 8z" fill="${F3}"/>`).join("")}`,
  `<path d="M24 137v-17h8v17zM32 137v-21h6v21zM38 137v-18h9v18z" fill="${F2}"/><path d="M32 137v-21h6v21z" fill="${F3}"/><circle cx="88" cy="126" r="11" fill="#fff"/><path d="M88 119l6 4l-2 7h-8l-2 -7z" fill="#3b3330"/><path d="M88 119v-4M94 123l4 -1M92 130l3 4M84 130l-3 4M82 123l-4 -1" stroke="#3b3330" stroke-width="1.500"/>`,
];
const family = {
  scene: pics([["#2f7f8a", "#7fc0bd"], ["#e08a3c", "#f8cf86"], ["#4a78b8", "#a5c4e6"], ["#c9563f", "#f0a48c"], ["#6d9150", "#bcd693"]], [
    fill("M13 44H47V64H13z", "#fff4e0") + fill("M13 44H47V50C44 55 41 55 41 50C38 56 34 56 34 50C31 55 28 55 28 50C25 56 21 56 21 50C18 55 13 55 13 50z", F1) + [20, 30, 40].map((x, i) => path(`M${x} 43V33`, ["#fff", F3, "#fff"][i], 2.600) + fill(`M${x} 31c-3-3 0-6 0-9c3 3 3 6 0 9z`, "#ffdf7a")).join("") + path("M8 64H52", "#fff", 2.500),
    fill("M30 10L47 32L30 54L13 32z", F1) + fill("M30 10L47 32H30z", F3) + fill("M30 54L13 32H30z", F2) + path("M30 54C24 62 36 66 28 76", "#fff", 1.500) + fill("M24 62l7 2l-6 4zM35 68l-7 0l5 5z", "#fff"),
    fill("M14 34H42V52C42 61 14 61 14 52z", "#fff") + path("M42 38c10-2 10 14 0 13", "#fff", 3.500) + fill("M17 36H39V40H17z", "#7a4a2c") + path("M22 28c-4-5 3-7 0-12M31 28c-4-5 3-7 0-12", "#fff", 2) + hrt(28, 49, 1.200, F1),
    fill("M30 20L52 60H8z", F3) + fill("M30 20L38 60H22z", "#7a4a2c") + fill("M30 20L22 60H8z", F1) + path("M30 20V13", "#fff", 1.500) + flag(35, 11, "#fff", 9, -90) + path("M4 60H56", "#fff", 2.500) + [[14, 14], [46, 12], [50, 28]].map(([x, y]) => dot(x, y, 1.200, "#fff")).join(""),
  ]),
  crown: () => svg("crown", "0 0 400 126", `<circle cx="58" cy="30" r="17" fill="${F3}"/>${ring(10, `<path d="M0 -21V-27" stroke="${F3}" stroke-width="3" stroke-linecap="round"/>`).replace(/<g transform="rotate/g, '<g transform="translate(58 30) rotate')}
    <path d="M278 12h24v34h-24z" fill="${T}"/><path d="M274 8h32v7h-32z" fill="${RF2}"/>${[[-14, 0, F1], [0, -10, F4], [14, 1, F2]].map(([x, y, c]) => `<ellipse cx="${348 + x * 1.200}" cy="${30 + y}" rx="9" ry="11" fill="${c}"/><path d="M${348 + x * 1.200} ${41 + y}L350 84" stroke="${T2}" stroke-width="1.200" fill="none"/>`).join("")}
    
    <path d="M18 126V104H382V126z" fill="${W}"/><path d="M76 34H324L396 98C400 104 396 110 390 110H10C4 110 0 104 4 98z" fill="${RF}"/>${[52, 70, 88].map((y, r) => each(0, 11 + r * 2, 1, k => { const w = 268 + r * 38, x = 200 - w / 2 + k * w / (11 + r * 2); return `<path d="M${x - 9} ${y}a9 8 0 0 0 18 0" fill="none" stroke="${RF2}" stroke-width="2.200"/>`; })).join("")}
    <path d="M166 104V62L200 36L234 62V104z" fill="${T}"/><path d="M158 66L200 32L242 66" fill="none" stroke="${RF2}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="200" cy="76" r="17" fill="${F4}"/><path d="M200 59V93M183 76H217" stroke="${T}" stroke-width="3"/><circle cx="200" cy="76" r="17" fill="none" stroke="${T2}" stroke-width="2.500"/>`),
  band: () => svg("garland", "0 0 400 46", `<path d="M0 4Q100 32 200 6Q300 32 400 4" fill="none" stroke="${T2}" stroke-width="2"/>` + each(0, 15, 1, k => { const x = 14 + k * 24.800, u = (x % 200) / 200, y = 5 * (1 - u) ** 2 + 64 * u * (1 - u) + 5 * u * u; return flag(x, y, [F1, F3, F2, F4][k % 4], 20); })),
  front: true,
  trim: (row, col) => svg("vines", "0 0 120 172", `<path d="M7 137h106v6H7z" fill="${T}"/><path d="M12 143h96v3H12z" fill="${T2}"/>${sills[(row * 3 + col * 2 + (row > 1 ? 1 : 0)) % 4]}`),
  rail: strip("rail-family", 72, 50, `<path d="M0 22H72M0 38H72" stroke="${T}" stroke-width="5"/>${[6, 24, 42, 60].map(x => `<path d="M${x - 5} 50V16L${x} 9L${x + 5} 16V50z" fill="${T}" stroke="${T2}" stroke-width=".8"/>`).join("")}<path d="M33 50V22M69 50V28" stroke="${V}" stroke-width="2.500"/><g transform="translate(33 19) scale(.85)">${ring(8, `<circle cy="-6" r="3" fill="${F3}"/>`)}<circle r="4" fill="#7a4a2c"/></g><g transform="translate(69 26) scale(.7)">${ring(8, `<circle cy="-6" r="3" fill="${F1}"/>`)}<circle r="4" fill="#fff"/></g>`),
  knob: svg("", "-12 -12 24 24", fill("M0 -11L3.200 -3.800L11 -3L5.200 2.300L6.800 10L0 6L-6.800 10L-5.200 2.300L-11 -3L-3.200 -3.800z", "#fff4d6")),
};

const [N1, N2, N3] = ["#ff3d8b", "#35d6e8", "#ffd23f"];
const neon = (d, c, w = 2.400) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w * 3}" stroke-linecap="round" stroke-linejoin="round" opacity=".28"/>` + path(d, c, w);
const bolt = "M4 -14L-8 2H0L-4 14L8 -3H0z";
const vinyl = r => `<circle r="${r}" fill="#0d0c11"/>${[.86, .72, .58].map(k => `<circle r="${r * k}" fill="none" stroke="#4a4754" stroke-width="${r * .035}"/>`).join("")}<circle r="${r * .4}" fill="${N1}"/><circle r="${r * .08}" fill="#fff"/><path d="M${-r * .5} ${-r * .75}A${r * .9} ${r * .9} 0 0 1 ${-r * .1} ${-r * .9}L0 0z" fill="#fff" opacity=".16"/>`;
const hand = (x, y, s, r, horns) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="var(--crowd)"><path d="M-3 40V4H3V40z"/><path d="M-5.500 6V-3h11V6a5 5 0 0 1 -11 0z"/>${horns ? '<path d="M-5.500 0V-12a1.500 1.500 0 0 1 3 0V0zM2.500 0V-12a1.500 1.500 0 0 1 3 0V0z"/>' : '<path d="M-5.500 0v-5a2 2 0 0 1 11 0v5z"/>'}</g>`;
const rock = {
  scene: pics([["#1b1230", "#5a1f6e"], ["#2a0f1c", "#a31f4d"], ["#0e2230", "#17677c"]], [
    `<g transform="translate(30 42) rotate(32)">${fill("M-2 -36H2V-4H-2z", "#d9a066")}${fill("M-4 -43H4L3 -35H-3z", "#1a1820")}${fill("M-3 -8C-14 -12 -13 1 -9 4C-17 10 -13 24 0 23C13 24 17 10 9 4C13 1 12 -10 3 -6z", N1)}${fill("M-6 3H6V7H-6zM-6 11H6V14H-6z", "#1a1820")}${path("M-.800 -36V14M.800 -36V14", "#fff", .5)}</g>`,
    `<g transform="translate(30 40)">${vinyl(22)}</g>` + path("M52 16L48 30L38 42", "#d8d5e0", 2),
    `<g transform="rotate(20 30 40)">${fill("M26 36H34L32 70H28z", "#2b2833")}<circle cx="30" cy="25" r="12" fill="#c9c6d2"/>${path("M19 21C26 27 34 27 41 21M18 27C26 33 34 33 42 27M26 14C24 22 24 30 27 36M34 14C36 22 36 30 33 36", "#7c7888", 1)}${fill("M20 34H40V38H20z", N3)}</g>`,
    `<g transform="translate(30 40) scale(1.750)">${neon(bolt + "z", N3, 1.500)}${fill(bolt, N3)}</g>` + neon("M8 20L14 26M52 20L46 26M8 60L14 54M52 60L46 54", N2, 1.600),
  ]),
  crown: () => svg("crown", "0 0 400 128", `<defs><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <path d="M18 128V104H382V128z" fill="${W}"/><path d="M14 8H22V106H14zM378 8H386V106H378z" fill="${T2}"/><path d="M4 8H396V13H4zM4 28H396V33H4z" fill="${T2}"/>${each(4, 380, 20, x => `<path d="M${x} 30L${x + 10} 11L${x + 20} 30" fill="none" stroke="${T2}" stroke-width="2.200"/>`)}
    ${[[62, N1, 14], [118, N2, 8], [282, N3, -8], [338, N1, -14]].map(([x, c, r]) => `<g transform="translate(${x} 36) rotate(${-r})"><path d="M-7 12L-24 74H24L7 12z" fill="${c}" opacity=".3"/><path d="M-7 12L-24 74H24L7 12z" fill="url(#beam)" opacity=".5"/><path d="M-8 0H8L10 14H-10z" fill="#0d0c11"/><path d="M-9 13H9V16H-9z" fill="${c}"/></g>`).join("")}
    ${[34, 316].map(x => `<path d="M${x} 58h50v46h-50z" fill="#0d0c11" stroke="${T2}" stroke-width="2"/><circle cx="${x + 25}" cy="86" r="13" fill="#2b2833"/><circle cx="${x + 25}" cy="86" r="5" fill="${T2}"/><circle cx="${x + 13}" cy="66" r="4" fill="#2b2833"/><circle cx="${x + 37}" cy="66" r="4" fill="#2b2833"/>`).join("")}
    <g transform="translate(200 68) scale(2.300)">${neon("M0 -15L4 -5L15 -4.500L6.500 2.500L9.500 13L0 7L-9.500 13L-6.500 2.500L-15 -4.500L-4 -5z", N1, 1.200)}${fill(bolt, N3)}</g><path d="M6 102H394V108H6z" fill="${T2}"/>`),
  band: () => svg("garland", "0 0 400 46", each(0, 39, 1, k => { const h = 6 + Math.abs(Math.sin(k * 1.300) * 18 + Math.sin(k * .45) * 14), c = [N1, N3, N2][Math.floor(k / 13.400)]; return `<rect x="${3 + k * 10}" y="${23 - h / 2}" width="5" height="${h}" rx="2.500" fill="${c}"/>`; })),
  trim: (row, col) => svg("vines", "0 0 120 172", neon("M6 6H114V148H6z", [N1, N2, N3][(row + col) % 3], 1.800)),
  rail: strip("rail-rock", 132, 58, hand(14, 24, 1, -8, true) + hand(48, 30, .9, 6, false) + hand(82, 20, 1.050, 5, true) + hand(114, 30, .9, -9, false) + each(0, 6, 1, k => `<circle cx="${k * 22}" cy="${52 - (k % 2) * 3}" r="10" fill="var(--crowd)"/>`)),
  knob: svg("", "-12 -12 24 24", vinyl(11.500)),
};

/* `old` looks are no longer offered, but calendars that have one keep it. */
export const LOOKS = {
  lovers, family, rock,
  wagner: { crown, band: garland, trim: vines, rail: railing, knob: medallion }, paris, amsterdam,
  alm: { ...alm, old: true }, aegean: { ...aegean, old: true }, bauhaus: { ...bauhaus, old: true },
};
