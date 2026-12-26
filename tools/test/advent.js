// The Advent calendar: 24 doors, one a day. Run with tools/test/run.sh.
(async () => {
  const { phone, ok, shot, text, done, URL0 } = await require("./phone.js")();
  const m = await phone("en-GB"), win = (p, n) => p.locator(".windows .win", { has: p.locator(`.plate:text-is("${n}")`) });
  await m.goto(URL0); await m.waitForSelector("#google"); await m.evaluate(() => window.__google("Jonas Berg " + Date.now()));
  await m.waitForSelector("#fab:not([hidden])"); await m.click("#fab"); await m.selectOption("#newkind", "advent"); await m.fill("#newname", "Lena"); await shot(m, "30-advent-new");
  await m.click("#create"); await m.waitForSelector(".windows .win"); await m.waitForTimeout(500);
  ok("an Advent calendar has 24 doors", await m.locator("#app[data-look=advent] .windows .win").count() === 24 && (await m.locator(".windows .plate").allInnerTexts()).join() === Array.from({ length: 24 }, (_, i) => i + 1).join());
  ok("it counts the empty ones", (await text(m)).includes("24 doors are still empty"));
  const id = await m.evaluate(() => location.hash.slice(3)), year = (await win(m, 1).getAttribute("data-ym")).slice(0, 4);
  const put = async (n, words) => { await win(m, n).click(); await m.waitForSelector("#headline"); await m.click("#fab"); await m.click("[data-k=note]"); await m.fill("#g-text", words); await m.click("#g-save"); await m.waitForTimeout(700); };
  await put(5, "Krampus comes"); ok("a door's address names its day", m.url().endsWith(`-${year}-12-05`)); await shot(m, "31-advent-door");
  await m.click("[data-go]"); await m.waitForSelector(".windows"); await put(6, "TOP SECRET");
  // onto another day
  { const r = await m.locator("[data-b]").first().boundingBox(); await m.mouse.move(r.x + 40, r.y + 15); await m.mouse.down(); await m.waitForSelector(".tray"); const to = await m.locator(`[data-to="${year}-12-07"]`).boundingBox(); await m.mouse.move(to.x + 10, to.y + 10, { steps: 5 }); await shot(m, "32-advent-moving"); await m.mouse.up();
    await m.waitForFunction(() => /^Moved to Door 7/.test(document.querySelector("#toast").innerText), null, { timeout: 8000 }).catch(() => {}); ok("a surprise moves to another day", !(await m.locator("[data-b]").count())); }
  await m.click("[data-go]"); await m.waitForSelector(".windows"); await m.waitForTimeout(500);
  ok("filled doors stand open", await m.locator(".windows .is-open").count() === 2 && (await text(m)).includes("22 doors")); await shot(m, "33-advent-maker");
  await m.click("#set"); ok("it keeps its own look", !(await m.locator(".looks").count())); await m.keyboard.press("Escape");
  await m.click("#share"); await m.waitForTimeout(300); const link = await m.evaluate(() => navigator.clipboard.readText());

  // the 5th is today, the 7th is not
  const open = (n, ms) => fetch(`http://127.0.0.1:8080/v1/projects/demo-fensterl/databases/(default)/documents/calendars/${id}?updateMask.fieldPaths=opens.%60${year}-12-${n}%60`, { method: "PATCH", headers: { authorization: "Bearer owner", "content-type": "application/json" }, body: JSON.stringify({ fields: { opens: { mapValue: { fields: { [`${year}-12-${n}`]: { timestampValue: new Date(Date.now() + ms).toISOString() } } } } } }) });
  for (const n of ["01", "02", "03", "04", "05"]) await open(n, -60e3);
  await open("07", 864e5);
  const l = await phone("de-AT", true), wire = []; l.on("response", async r => { if (/firestore/.test(r.url())) wire.push(await r.text().catch(() => "")); });
  await l.goto(link); await l.waitForSelector("#gname"); ok("the invite looks like Advent", /-advent$/.test(link) && (await text(l)).includes("Adventkalender") && await l.locator(".windows .win").count() === 24); await shot(l, "34-advent-invited");
  await l.fill("#gname", "Lena"); await l.click("#guest button"); await l.waitForSelector("#leave"); await l.waitForTimeout(700); await shot(l, "35-advent-loved");
  ok("five doors wait, in no order", await l.locator(".is-new").count() === 5 && (await text(l)).includes("5 Türchen warten") && (await l.locator(".plate").first().innerText()) !== "1");
  await win(l, 7).click(); await l.waitForTimeout(200); ok("tomorrow's door stays shut", (await l.locator("#toast").innerText()) === "Noch nicht. Türchen 7 geht morgen auf.");
  await l.evaluate(h => { location.hash = h; }, `c-${id}-${year}-12-07`); await l.waitForTimeout(500);
  ok("nothing of it was sent", wire.length > 0 && !wire.join("").includes("SECRET") && !(await text(l)).includes("SECRET"));
  await win(l, 5).click(); await l.waitForSelector(".letter"); ok("today's door opens", (await text(l)).includes("Krampus comes") && (await text(l)).includes("5. Dezember") && !/geht .* auf\./.test(await text(l)));
  await l.goBack(); await l.waitForSelector(".windows"); await l.waitForTimeout(400); ok("and stays open", await l.locator(".is-open").count() === 1);
  await m.click("#set"); await m.click("#s-del"); await m.click("#yes"); await m.waitForTimeout(1500); ok("it can be deleted", !(await m.locator(".cals,.windows .win").count()));
  for (const p of [m, l]) ok("no sideways scroll", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await done();
})().catch(e => { console.error(e); process.exit(1); });
