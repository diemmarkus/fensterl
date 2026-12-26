// When which notification is due, and what it says. No network and no clock in here, so it can be tested as it is.
//
// A calendar: { to, from, advent, created, opens: { "2027-03": ms }, filled: { "2027-03": bool }, sent: { key: 1 } }
// `opens` are midnights where the maker lives, so hours of the day are counted from there.
const H = 3600e3, DAY = 24 * H;
const hour = (now, open) => ((now - open) / H % 24 + 24) % 24;
const byDay = h => h >= 8 && h < 21;

/** What is due now: [{ key, to: "loved" | "makers", kind, ym, n?, days? }] */
export function due(cal, now) {
  const out = [], add = (key, more) => { if (!cal.sent?.[key]) out.push({ key, ...more }); };
  const keys = Object.keys(cal.opens).sort(), empty = keys.filter(k => cal.filled?.[k] === false && cal.opens[k] > now);
  const settled = now - (cal.created || 0) > DAY / 2; // nobody needs telling on the evening they made it
  for (const ym of keys) {
    const at = cal.opens[ym], day = byDay(hour(now, at));
    // The loved one: at eight in the morning. If it was still empty then, as soon as something is in it.
    if (day && now >= at + 8 * H && now < at + (cal.advent ? DAY : 5 * DAY) && cal.filled?.[ym] !== false) add(`open:${ym}`, { to: "loved", kind: "open", ym });
    if (!settled || !empty.includes(ym)) continue;
    // The makers: a month two days ahead at nine in the morning, a door the evening before at six.
    if (cal.advent) { if (now >= at - 6 * H) add(`empty:${ym}`, { to: "makers", kind: "empty", ym, days: 1 }); }
    else if (day && now >= at - 2 * DAY + 9 * H) add(`empty:${ym}`, { to: "makers", kind: "empty", ym, days: now >= at - DAY ? 1 : 2 });
  }
  const first = cal.opens[keys[0]];
  if (cal.advent && settled && empty.length && byDay(hour(now, first)) && now >= first - 2 * DAY + 9 * H && now < first - 6 * H) add("empty:advent", { to: "makers", kind: "advent", n: empty.length, days: now >= first - DAY ? 1 : 2 });
  return out;
}

/** Whether nothing can ever come of it any more. */
export const over = (cal, now) => Math.max(0, ...Object.values(cal.opens)) + 10 * DAY < now;

export function words(d, cal, id, lang) {
  const de = lang === "de", door = d.ym?.length === 10 && Number(d.ym.slice(8));
  const month = d.ym && new Date(`${d.ym.slice(0, 7)}-15T12:00:00Z`).toLocaleDateString(de ? "de-AT" : "en-GB", { month: "long", timeZone: "UTC" });
  const soon = de ? (d.days === 1 ? "morgen" : "in 2 Tagen") : (d.days === 1 ? "tomorrow" : "in 2 days"), { from, to } = cal;
  const say = {
    open: () => [door ? (de ? `Türchen ${door} ist offen` : `Door ${door} is open`) : (de ? `Dein ${month} ist offen` : `Your ${month} is open`),
      de ? `Schau nach, was ${from} hineingelegt hat.` : `See what ${from} put inside.`, `c-${id}`],
    empty: () => [door ? (de ? `Türchen ${door} ist noch leer` : `Door ${door} is still empty`) : (de ? `${month} ist noch leer` : `${month} is still empty`),
      de ? `Für ${to} geht es ${soon} auf.` : `It opens for ${to} ${soon}.`, `c-${id}-${d.ym}`],
    advent: () => [de ? `Noch ${d.n} Türchen ${d.n === 1 ? "ist" : "sind"} leer` : `${d.n} ${d.n === 1 ? "door is" : "doors are"} still empty`,
      de ? `Der Adventkalender für ${to} beginnt ${soon}.` : `The Advent calendar for ${to} starts ${soon}.`, `c-${id}`],
    hello: () => [de ? "Benachrichtigungen sind an" : "Notifications are on", de ? "So meldet sich Fensterl bei dir." : "This is how Fensterl gets in touch.", ""],
  }[d.kind]();
  return { title: say[0], body: say[1], hash: say[2], tag: `${id}:${d.key}` };
}
