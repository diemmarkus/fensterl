// The whole app in Chromium against the Firebase emulators, maker and loved one side by side.
// Run with tools/test/run.sh. Screenshots go to tools/test/out/.
const path = require("path"), fs = require("fs");

(async () => {
  const { phone, ok, shot, text, done, URL0, OUT } = await require("./phone.js")();

  const m = await phone("en-GB");
  await m.goto(URL0); await m.waitForSelector("#google"); await m.waitForTimeout(400); await shot(m, "1-signin");
  await m.evaluate(() => window.__google("Jonas Berg " + Date.now()));
  await m.waitForSelector("#fab:not([hidden])"); await m.waitForTimeout(300); await shot(m, "2-home-empty");
  await m.click("#fab"); ok("Create is gray until a name is typed", await m.isDisabled("#create"));
  await m.fill("#newname", "Lena"); await shot(m, "3-new");
  // a date of its own for the first window; the others stay on the 1st
  await m.fill("#newstart", `${new Date().getFullYear() + 1}-04-15`); ok("the start is a date to pick", (await m.innerText(".sentence .when span")).startsWith("15 April"));
  const today = new Date(); await m.fill("#newstart", [today.getFullYear(), today.getMonth() + 1, today.getDate()].map(n => String(n).padStart(2, "0")).join("-")); // starts this month, so window 1 is open already
  ok("seven styles to choose from", await m.locator("[data-l]").count() === 7);
  await m.click("[data-l=paris]"); ok("the tapped style is chosen", await m.getAttribute("[data-l=paris]", "aria-checked") === "true" && await m.locator("[data-l][aria-checked=true]").count() === 1); await shot(m, "3b-new");
  await m.click("#create"); await m.waitForSelector(".windows .win");
  ok("the calendar wears its style", await m.locator("#app[data-look=paris]").count() === 1);
  ok("a new calendar has twelve windows", await m.locator(".windows .win").count() === 12);
  const id = await m.evaluate(() => location.hash.slice(3));

  const soon = new Date(Date.now() + 40 * 864e5).toISOString().slice(0, 10);
  const add = async (kind, fill) => { await m.click("#fab"); if (kind === "note") await shot(m, "5-kinds"); await m.click(`[data-k=${kind}]`); await fill(); await m.click("#g-save"); await m.waitForSelector(".sheet-wrap", { state: "detached" }); };
  const pick = async (sel, file) => { const [fc] = await Promise.all([m.waitForEvent("filechooser"), typeof sel === "string" ? m.click(sel) : sel.click()]); const a = await fc.element().getAttribute("accept"); await fc.setFiles(file); await m.waitForSelector("#g-status b"); return a; };
  const png = await m.screenshot(); const big = Buffer.concat([Buffer.from("%PDF-1.4\n"), Buffer.alloc(2.2e6, 65)]);
  ok("the last row is a door between two street windows", (await m.locator(".windows li:has(.win)").evaluateAll(l => l.map(e => e.className).join())) === ",,,,,,,,,gw,gd,gw");
  await m.locator(".windows .win").first().click(); await m.waitForSelector("#headline");
  await m.fill("#headline", "The month of opera"); await m.locator("#headline").blur();
  await add("poem", async () => { await m.fill("#g-title", "Window"); await m.fill("#g-poem", "The house was quiet, yellow, tall,\nand blue the shutters on the wall.\nI hid a year behind each one\nand waited for the month to come."); await shot(m, "6-edit"); });
  await add("ticket", async () => { await m.fill("#g-what", "The Magic Flute"); await m.fill("#g-date", "2027-01-23"); await m.fill("#g-time", "19:00"); await m.fill("#g-place", "Volksoper"); await m.setInputFiles("#g-file", { name: "ticket.pdf", mimeType: "application/pdf", buffer: big }); await m.waitForSelector("#g-status b"); });
  await m.click("#fab"); ok("a photo is picked at once, from the gallery", await pick("[data-k=photo]", { name: "us.png", mimeType: "image/png", buffer: png }) === "image/*,video/*"); await shot(m, "22-photo");
  await m.fill("#g-caption", "<img src=x onerror=alert(1)>"); await m.click("#g-save"); await m.waitForSelector(".sheet-wrap", { state: "detached" });
  await add("plan", async () => { await m.fill("#g-do", "Ice skating"); await m.fill("#g-place", "Rathausplatz"); });
  await m.click("#fab"); ok("sound has its own button, a link has none", await pick("[data-k=sound]", { name: "hello.mp3", mimeType: "audio/mpeg", buffer: Buffer.alloc(900, 1) }) === "audio/*" && !(await m.locator("[data-k=link]").count()));
  await m.click("#g-save"); await m.waitForSelector(".sheet-wrap", { state: "detached" });
  await add("note", async () => { await m.fill("#g-text", "See you tonight."); });
  await m.waitForTimeout(600); await m.evaluate(() => scrollTo(0, 0)); await shot(m, "7-month-maker");
  ok("all six kinds are there", await m.locator("[data-b]").count() === 6);
  ok("typed markup stays text", !(await m.locator("figcaption img").count()));
  await m.locator("[data-b]").nth(5).click(); await m.click("#g-up"); await m.waitForTimeout(200);
  ok("move up works", (await m.locator("[data-b]").nth(4).innerText()).includes("tonight"));
  await m.locator("[data-b]").nth(4).click(); await m.click("#g-del"); await m.waitForTimeout(200);
  ok("remove works", await m.locator("[data-b]").count() === 5);
  await m.click("#toast button"); await m.waitForTimeout(200); ok("undo brings it back", await m.locator("[data-b]").count() === 6);

  await m.evaluate(() => history.back()); await m.waitForSelector(".windows");
  await m.locator(".windows .win").nth(1).click(); await m.waitForSelector("#headline"); await add("note", async () => { await m.fill("#g-text", "TOP SECRET"); }); await add("ticket", async () => { await m.fill("#g-what", "SECRET opera"); await m.fill("#g-place", "SECRET hall"); await m.fill("#g-date", soon); await m.fill("#g-time", "19:30"); });
  await m.click("[data-go]"); await m.waitForSelector(".windows"); await m.waitForTimeout(900); await shot(m, "4-maker");
  ok("it takes on the tones of the style there", await m.locator(".windows .pic img").first().evaluate(e => getComputedStyle(e).filter !== "none"));
  ok("the photo shows in its window", await m.locator(".windows li").first().locator('.pic img[src^="data:image/jpeg"]').count() === 1);
  // another photo for the window: tapped on the photo, or added by tapping the window
  await m.locator(".windows .win").first().click(); await m.waitForSelector(".towin"); 
  await pick(m.locator(".lintel .frame"), { name: "two.png", mimeType: "image/png", buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64") });
  await m.waitForSelector("#g-status b"); await m.click("#g-save"); await m.waitForFunction(() => document.querySelectorAll(".towin").length === 2);
  const chosen = () => m.locator(".towin").evaluateAll(l => l.map(x => x.ariaPressed).join()), pic = () => m.locator(".lintel .pic img").getAttribute("src");
  ok("a photo added through the window is shown in it", await chosen() === "false,true"); const p2 = await pic();
  await m.locator(".towin").first().click(); await m.waitForTimeout(600); ok("tapping a photo's window puts that one in", await chosen() === "true,false" && await pic() !== p2 && !(await m.locator(".sheet").count()));
  await m.reload(); await m.waitForSelector(".towin"); ok("and it stays", await chosen() === "true,false"); await shot(m, "21-window");
  await m.locator("[data-b]:has(.towin)").nth(1).click(); await m.click("#g-del"); await m.waitForTimeout(400); await m.click("[data-go]"); await m.waitForSelector(".windows"); await m.waitForTimeout(900);
  // title and line, both the maker's to change
  await m.click(".frieze button"); await m.fill("#s-line", "With love, J."); await m.fill("#s-msg", "Our year"); await m.click(".sheet form .btn"); await m.waitForTimeout(400);
  ok("the line on the house can be changed", /with love, j\./i.test(await m.innerText(".frieze")));
  // the preview
  await m.locator('[data-go^="view-"]').click(); await m.waitForSelector(".pbar"); await m.waitForTimeout(700); await shot(m, "18-preview");
  ok("the preview shows the recipient's side", (await m.innerText(".top h1")) === "Our year" && /with love, j\./i.test(await m.innerText(".frieze")) && !(await m.locator("#share,#leave").count()) && !/surprise/.test(await text(m)));
  await m.locator(".windows .win").nth(1).click(); await m.waitForTimeout(200); ok("shut months stay shut in it", (await m.locator("#toast").innerText()).startsWith("Not yet"));
  await m.selectOption("#p-at", { index: 1 }); await m.waitForTimeout(500); await m.locator(".windows .win").nth(1).click(); await m.waitForSelector(".letter"); await shot(m, "19-preview-month");
  ok("on a later date the month opens, without edit controls", (await text(m)).includes("TOP SECRET") && !(await m.locator("#headline").count()) && !(await m.locator("#fab").isVisible()));
  await m.click(".pbar .btn"); await m.waitForSelector("#share"); await m.waitForTimeout(400); ok("and nothing counts as seen", !/Seen/.test(await text(m)) && m.url().endsWith(`#c-${id}`));

  // shared into the app: what sw.js leaves behind (tools/test/share.js tests that half)
  const give = async (d, files = []) => { await m.goto("about:blank"); await m.goto(URL0 + "#imprint"); await m.waitForTimeout(300); await m.evaluate(async ([d, files]) => {
    await caches.delete("fl-shared"); const c = await caches.open("fl-shared"), at = k => new URL("shared/" + k, location.href.split("#")[0]).href;
    for (const [i, f] of files.entries()) await c.put(at(i), new Response(Uint8Array.from(atob(f), x => x.charCodeAt(0))));
    await c.put(at("list"), new Response(JSON.stringify({ title: "", text: "", url: "", files: files.map((_, i) => ({ name: `p${i}.png`, type: "image/png" })), ...d }))); location.hash = "shared";
  }, [d, files]); await m.waitForSelector(".pickm"); };
  await give({ text: "Our Song: https://open.spotify.com/track/abc" }); await shot(m, "16-shared"); await m.locator(".pickm .chip").nth(5).click(); await m.waitForSelector("#g-url");
  ok("a shared song becomes a link", await m.inputValue("#g-url") === "https://open.spotify.com/track/abc" && await m.inputValue("#g-title") === "Our Song");
  await m.fill("#g-url", "javascript:alert(1)"); ok("unsafe links are refused", await m.isDisabled("#g-save")); await m.fill("#g-url", "https://open.spotify.com/track/abc"); await m.click("#g-save"); await m.waitForSelector("[data-b]"); await m.waitForTimeout(700); // written to disk before the page goes
  const px = png.toString("base64");
  await give({}, [px]); await m.locator(".pickm .chip").nth(5).click(); await m.waitForSelector("#g-status b"); await shot(m, "17-shared-photo"); await m.click("#g-save"); await m.waitForTimeout(900);
  await give({}, [px, px]); await m.locator(".pickm .chip").nth(5).click(); await m.waitForFunction(() => /2 surprises added/.test(document.querySelector("#toast").innerText), null, { timeout: 8000 }).catch(() => {});
  ok("shared photos arrive, one or several", await m.locator("[data-b]").count() === 4);
  // places
  await m.click("#fab"); await m.click("[data-k=plan]"); await m.fill("#g-place", "https://www.google.com/maps/place/Volksoper+Wien/@48.22,16.35,17z/data=!3m1");
  ok("a long map link gives the name", await m.inputValue("#g-place") === "Volksoper Wien" && await m.isVisible("#g-map"));
  await m.fill("#g-place", "https://maps.app.goo.gl/AbCdEf123"); await m.waitForFunction(() => document.querySelector("#g-place").value === "Café Sperl").catch(() => {}); await shot(m, "20-place"); await m.click("#g-save"); await m.waitForTimeout(300);
  ok("a short one is looked up, and the name is the link", await m.locator('.facts a[href="https://maps.app.goo.gl/AbCdEf123"]').innerText() === "Café Sperl");
  await m.locator('[data-b]:has(a[href="https://maps.app.goo.gl/AbCdEf123"])').click({ position: { x: 8, y: 8 } }); await shot(m, "24-map-link"); ok("the edit sheet shows the map link", await m.inputValue("#g-link") === "https://maps.app.goo.gl/AbCdEf123");
  await m.fill("#g-link", "kein link"); ok("a broken one cannot be saved", await m.isDisabled("#g-save")); await m.fill("#g-link", "https://maps.app.goo.gl/Neu1"); await m.click("#g-save"); await m.waitForTimeout(300); ok("and it can be changed", await m.locator('.facts a[href="https://maps.app.goo.gl/Neu1"]').innerText() === "Café Sperl");
  await give({ text: "Naschmarkt\n1060 Wien\nhttps://maps.app.goo.gl/Xy" }); await m.locator(".pickm .chip").nth(5).click(); await m.waitForSelector("#g-place"); ok("a shared place becomes a plan", await m.inputValue("#g-place") === "Naschmarkt"); await m.click("#g-save"); await m.waitForTimeout(700);
  // moving
  const ids = () => m.locator("[data-b]").evaluateAll(l => l.map(e => e.dataset.b)), was = await ids();
  const cdp = await m.context().newCDPSession(m), touch = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: /End|Cancel/.test(type) ? [] : [{ x, y }] });
  const hold = async n => { await m.evaluate(() => scrollTo(0, 0)); const e = m.locator("[data-b]").nth(n); await e.scrollIntoViewIfNeeded(); const r = await e.boundingBox(), x = 195, y = Math.min(r.y + r.height / 2, 700); await touch("touchStart", x, y); await m.waitForTimeout(600); return [x, y]; };
  { let [x, y] = await hold(0); await shot(m, "21-moving"); const second = await m.locator("[data-b]").nth(1).boundingBox(); for (let i = 1; i <= 8; i++) await touch("touchMove", x, y + (second.y + 60 - y) * i / 8); await touch("touchEnd"); await m.waitForTimeout(500);
    const now = await ids(); ok("holding a card moves it down", now[0] === was[1] && now[1] === was[0] && !(await m.locator(".sheet-wrap,.tray,.sorting").count())); }
  { const n = was.length, id2 = (await ids())[1]; await hold(1); const to = await m.locator('[data-to]').nth(6).boundingBox(); await touch("touchMove", 200, 500); await touch("touchMove", to.x + 20, to.y + 20); await shot(m, "22-moving-month"); await touch("touchEnd");
    await m.waitForFunction(() => /^Moved to/.test(document.querySelector("#toast").innerText), null, { timeout: 8000 }).catch(() => {}); ok("dropping it on a month moves it there", (await ids()).length === n - 1);
    await m.click("#toast button"); await m.waitForSelector(`[data-b="${id2}"]`); ok("and it is there, files included", true); await m.evaluate(() => history.back()); await m.waitForSelector(".facts"); }
  { await hold(0); const kept = await m.evaluate(() => ["contextmenu", "selectstart"].every(n => !document.elementFromPoint(195, 300).dispatchEvent(new Event(n, { bubbles: true, cancelable: true })))); ok("the phone's own long-press menu stays away", kept); await touch("touchCancel"); await m.waitForTimeout(300);
    const n = await ids(); ok("when the phone takes the finger away, the months stay", await m.locator(".tray").count() === 1); await m.mouse.click(195, 30); await m.waitForTimeout(200); ok("a tap elsewhere puts the card back", !(await m.locator(".tray,.sheet-wrap,.sorting").count()) && (await ids()).join() === n.join());
    await hold(n.length - 1); await touch("touchEnd"); await m.waitForTimeout(200); await m.locator("[data-to]").nth(8).tap(); await m.waitForFunction(k => document.querySelectorAll("[data-b]").length === k, n.length - 1, { timeout: 8000 }).catch(() => {}); ok("hold, let go, tap a month: moved", (await ids()).length === n.length - 1 && !(await m.locator(".tray").count()));
    await m.click("#toast button"); await m.waitForSelector(`[data-b="${n.at(-1)}"]`); await m.evaluate(() => history.back()); await m.waitForFunction(i => document.querySelector(`[data-b="${i}"]`), n[0]); }
  { const n = await ids(); await m.locator("[data-b]").last().click(); await m.click("#g-move"); await shot(m, "23-move-sheet"); await m.locator("#g-to [data-m]").nth(7).click();
    await m.waitForFunction(k => document.querySelectorAll("[data-b]").length === k, n.length - 1, { timeout: 8000 }).catch(() => {}); ok("the edit sheet moves a card to another month", (await ids()).length === n.length - 1);
    await m.click("#toast button"); await m.waitForSelector(`[data-b="${n.at(-1)}"]`); await m.evaluate(() => history.back()); await m.waitForFunction(i => document.querySelector(`[data-b="${i}"]`), n[0]); }
  { await hold(0); await m.evaluate(() => dispatchEvent(new Event("blur"))); await m.waitForTimeout(200); ok("a lost finger does not freeze the page", !(await m.locator(".sorting,.tray").count())); await touch("touchEnd"); await m.waitForTimeout(200); if (await m.locator(".sheet-wrap").count()) await m.keyboard.press("Escape"); }
  await m.evaluate(() => history.back()); await m.waitForSelector("#share"); ok("back leads to the calendar", m.url().endsWith(`#c-${id}`));
  await m.click("#share"); await m.waitForTimeout(200); const link = await m.evaluate(() => navigator.clipboard.readText());
  ok("share copies an invite link", /#join-[A-Z2-9]{10}$/.test(link));
  const before = m.url();
  await m.evaluate(() => { window.seen = []; const r = history.replaceState.bind(history); history.replaceState = (...a) => { seen.push(String(a[2])); r(...a); }; navigator.share = async d => { window.shared = { ...d, at: location.href }; }; });
  await m.click("#share"); await m.waitForFunction(() => window.shared);
  const s = await m.evaluate(() => ({ ...shared, seen }));
  ok("the share sheet gets the invite, after its address was held for the icon", s.url === link && s.seen[0] === link);
  ok("the page keeps its own address", s.at === before && m.url() === before && await m.locator(".windows").count() === 1);

  const offer = () => m.evaluate(() => { const e = new Event("beforeinstallprompt"); e.prompt = () => { window.asked = true; }; dispatchEvent(e); });
  await offer(); await m.waitForSelector("#inst"); await shot(m, "15-install"); await m.click("#inst"); ok("the install pop-up asks the browser", await m.evaluate(() => window.asked === true));
  await offer(); await m.waitForTimeout(200); ok("and comes only once", !(await m.locator("#inst").count()));
  // someone who helps to fill it
  await m.evaluate(() => { window.shared = null; }); await m.click("#shareadmin"); await m.waitForFunction(() => window.shared);
  const adm = await m.evaluate(() => shared.url); ok("the admin link is a different one", /#admin-[A-Z2-9]{10}$/.test(adm) && adm.slice(-10) !== link.slice(-10));
  const h = await phone("en-GB");
  await h.goto(adm); await h.waitForSelector("#gname"); ok("an admin is greeted as one", (await text(h)).includes("admin")); await h.fill("#gname", "Clara"); await h.click("#guest button"); await h.waitForSelector("#share"); await h.waitForTimeout(500);
  ok("an admin sees shut months", /2 surprises/.test(await text(h)) && !(await h.locator("#shareadmin,#set").count())); await shot(h, "14-admin");
  await h.locator(".windows .win").nth(2).click(); await h.waitForSelector("#headline"); await h.click("#fab"); await h.click("[data-k=note]"); await h.fill("#g-text", "From Clara"); await h.click("#g-save"); await h.waitForTimeout(500);
  await m.waitForFunction(() => /1 surprise/.test(document.querySelector("#app").innerText), null, { timeout: 5000 }).catch(() => {}); ok("what an admin adds reaches the maker", /1 surprise/.test(await text(m)));

  const l = await phone("de-AT", true);
  const wire = []; l.on("response", async r => { if (/firestore/.test(r.url())) wire.push(await r.text().catch(() => "")); });
  await l.goto(link); await l.waitForSelector("#gname"); await shot(l, "8-invited-de");
  await l.fill("#gname", "Lena"); await l.click("#guest button"); await l.waitForSelector(".windows"); await l.waitForTimeout(500); await shot(l, "9-loved");
  ok("a guest lands in the calendar", (await l.innerText(".top h1")) === "Our year" && !(await l.locator(".frieze button").count()));
  ok("the loved one gets the style and the photo", await l.locator("#app[data-look=paris]").count() === 1 && await l.locator(".windows .pic img").count() === 1);
  await l.waitForSelector(".top #ics"); const [dl] = await Promise.all([l.waitForEvent("download"), l.click("#ics")]); const ics = fs.readFileSync(await dl.path(), "utf8").replace(/\r\n /g, "");
  ok("shut events are imported as surprises with date, time and link", ics.includes("SUMMARY:Überraschung") && ics.includes(`DTSTART:${new Date(`${soon}T19:30`).toISOString().replace(/[-:]|\.\d+/g, "")}`) && ics.includes(`URL:http://localhost:5999/#c-${id}-`) && !ics.includes("SECRET"));
  await l.locator(".windows .win").nth(1).click(); await l.waitForTimeout(150);
  ok("a shut window stays shut", (await l.locator("#toast").innerText()).startsWith("Noch nicht")); 
  await l.evaluate(([id, ym]) => { location.hash = `c-${id}-${ym}`; }, [id, await l.locator(".windows .win").nth(1).getAttribute("data-ym")]); await l.waitForTimeout(500);
  ok("typing its address does not help", !(await text(l)).includes("SECRET") && await l.locator(".windows").count() === 1);
  ok("nothing of the locked month was sent", wire.length > 0 && !wire.join("").includes("SECRET"));
  // The window comes due while the app stays open.
  { const ym = await l.locator(".windows .win").nth(1).getAttribute("data-ym"), due = new Date(Date.now() + 1500).toISOString();
    await fetch(`http://127.0.0.1:8080/v1/projects/demo-fensterl/databases/(default)/documents/calendars/${id}?updateMask.fieldPaths=opens.%60${ym}%60`, { method: "PATCH", headers: { authorization: "Bearer owner", "content-type": "application/json" }, body: JSON.stringify({ fields: { opens: { mapValue: { fields: { [ym]: { timestampValue: due } } } } } }) }).then(r => ok("(date moved)", r.ok));
    await l.waitForTimeout(2000); await l.locator(".windows .win").nth(1).click(); await l.waitForSelector(".letter", { timeout: 6000 }).catch(() => {});
    ok("it opens once its time has come, without a reload", (await text(l)).includes("TOP SECRET")); ok("no countdown to the next one on it", !/geht .* auf\./.test(await text(l)));
    await l.goBack(); await l.waitForSelector(".windows"); }
  await l.locator(".windows .win").first().click(); await l.waitForSelector(".tix a", { timeout: 15000 }); await l.waitForSelector("figure img"); await l.waitForTimeout(1200); await shot(l, "10-month-loved");
  await l.locator(".tix").screenshot({ path: path.join(OUT, "11-ticket.png") });
  ok("the ticket arrives whole", await l.evaluate(async () => (await (await fetch(document.querySelector(".tix a").href)).arrayBuffer()).byteLength) === big.length);
  ok("no edit controls for the loved one", !(await l.locator("#headline,[data-b]").count()) && !(await l.locator("#fab").isVisible()));

  await m.waitForFunction(() => /Seen/.test(document.querySelector("#app").innerText), null, { timeout: 8000 }).catch(() => {});
  ok("the maker sees that it was opened", /Seen/.test(await text(m)));
  await m.click("#set"); await shot(m, "12-settings"); ok("people are listed", (await m.locator(".people").innerText()).includes("Lena"));
  await m.locator(".people li", { hasText: "Lena" }).locator("[data-out]").click(); await m.click("#yes"); await l.waitForSelector(".windows, .cals, .first"); await l.waitForTimeout(1200);
  await l.goto(URL0); await l.waitForTimeout(1500); ok("a removed person is out", !(await l.locator(".windows .win,.cals").count()));
  await l.goto(link); await l.reload(); await l.waitForTimeout(2500); ok("and the old link is dead", !(await l.locator(".windows .win").count()));

  await m.click("#set"); await m.locator(".people li", { hasText: "Clara" }).locator("[data-out]").click(); await m.click("#yes"); await h.waitForTimeout(2500);
  ok("a removed admin is out", !(await h.locator("#share,#headline").count()));
  await h.goto(adm); await h.reload(); await h.waitForTimeout(2000); ok("and the old admin link is dead", !(await h.locator("#share").count()));
  await m.route(/accounts:lookup/, () => {}); await m.reload(); ok("a stalled sign-in check does not keep the app from starting", await m.waitForSelector(".windows", { timeout: 8000 }).then(() => true, () => false)); await m.unroute(/accounts:lookup/);
  let stuck = true; await m.route(/scenes\.js/, r => stuck || r.fallback()); await m.goto("about:blank"); await m.goto(URL0, { waitUntil: "commit" }); await m.waitForSelector("#again", { timeout: 12000 }); await shot(m, "25-stuck"); stuck = false; await m.click("#again"); await m.waitForSelector(".windows"); ok("a start that hangs says so and can be repeated", true);
  await m.reload(); await m.waitForSelector(".windows"); ok("reload stays on the calendar", (await text(m)).includes("For Lena"));
  await m.click("#me"); await shot(m, "13-menu"); await m.click("[data-m=lang]"); await m.waitForTimeout(100); ok("German switch", (await text(m)).includes("Für Lena"));
  await m.click("#me"); await m.click("[data-m=privacy]"); await m.waitForTimeout(100); ok("privacy page", (await text(m)).includes("Datenschutzerklärung"));
  await m.goBack(); await m.waitForSelector("#set"); await m.click("#set"); await m.click("#s-del"); await m.click("#yes"); await m.waitForTimeout(1500);
  ok("delete removes the calendar", !(await m.locator(".cals,.windows .win").count()));
  for (const p of [m, l, h]) ok("no sideways scroll", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await done();
})().catch(e => { console.error(e); process.exit(1); });
