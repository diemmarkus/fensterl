// UI strings for Fensterl. English is the default; German is picked when the browser prefers it,
// and the switch in the avatar menu overrides both (remembered on this device).
// Values can be plain strings with {placeholders}, or {one, other} for plurals (pass {n}).

const DICT = {
  en: {
    "lang.switch": "Auf Deutsch",
    loading: "Loading…", undo: "Undo", save: "Save", cancel: "Cancel", close: "Close", back: "Back", remove: "Remove", up: "Move up", down: "Move down", retry: "Try again", menu: "Menu", settings: "Settings", share: "Share",
    "err.generic": "That didn't work. Please try again.", "err.load": "Couldn't load your calendars. Reload the page.",
    "err.code": "This invite link no longer works. Ask for a new one.", "err.offline": "No connection. Check your internet and try again.",
    "err.rules": "Admin invites aren't switched on yet. The latest database rules still need publishing in Firebase.",
    "err.save": "Couldn't save that. Check your internet and try again.",
    "setup.title": "Almost there", "setup.text": "Firebase isn't connected yet. Follow the setup steps in the README.",

    "house.motto": "To every month its window",
    "house.motto.lovers": "Twelve times I love you", "house.motto.family": "So good to have you", "house.motto.rock": "A year on tour",
    "month.default.lovers": "Our {month}", "month.default.family": "Your {month} with us", "month.default.rock": "{month}, live", "cal.openMe.rock": "Showtime",
    "share.text.lovers": "{name}, I made you something, with all my love. A new window opens on the first of every month.",
    "share.text.family": "{name}, here is something to look forward to all year. A new window opens on the first of every month.",
    "share.text.rock": "{name}, you're on the guest list. A new show opens on the first of every month.",
    "sign.head": "A year of surprises for someone you love",
    "sign.text": "Fill twelve windows with poems, photos, tickets and plans. On the first of each month, the next one opens.",
    "sign.google": "Sign in with Google", "sign.invHead": "Someone made you a calendar",
    "sign.invText": "Twelve windows, one for every month. Each opens on the 1st.",
    "sign.admHead": "Help fill a surprise calendar", "sign.admText": "You were invited as an admin: you see every month, even the ones still shut, and can add surprises.",
    "sign.name": "Your first name", "sign.open": "Open", "sign.or": "No account needed. Or sign in with Google to have it on every device.",
    "sign.guestOff": "Guest access isn't switched on yet. Please sign in with Google.",
    "menu.guest": "Guest on this device", "menu.keep": "Save with Google", "menu.out": "Sign out",
    "menu.outGuest": "As a guest you lose access to your calendars when you sign out. Sign out anyway?",
    "menu.kept": "Saved. You can now sign in with Google anywhere.", "menu.inUse": "That Google account already uses Fensterl. Sign out and sign in with Google instead.",
    "theme.dark": "Dark mode", "theme.light": "Light mode",
    "ics.add": "Add to my calendar", "ics.surprise": "Surprise", "ics.hidden": "What it is stays secret until {when}.", "ics.done": "Open the downloaded file to add the dates. After the 1st, do it again and the surprises get their names.",
    "shared.where": "Where should it go?", "shared.files": "{n} files", "shared.none": "Nothing arrived. Please share it again.",
    "shared.first": "You have no calendar yet. Tap + to make one, then choose the month.", "shared.guest": "You can only add to calendars you make or help fill.",
    "shared.adding": "Adding {n} of {all}…", "shared.added": "{n} surprises added", "shared.partly": "Only {n} of {all} could be added. Files can be up to 10 MB.",
    "pre.show": "See it as {name} does", "pre.as": "What {name} sees", "pre.today": "Today", "pre.done": "Done",
    look: "Style", "look.pure": "Plain", "look.lovers": "Lovers", "look.family": "Family & friends", "look.rock": "Rock ’n’ roll", "look.wagner": "Vienna", "look.alm": "Alps", "look.aegean": "Aegean", "look.paris": "Paris", "look.newyork": "New York", "look.amsterdam": "Amsterdam", "look.bauhaus": "Bauhaus",
    "install.offer": "Put Fensterl on your home screen", "install.why": "It opens like an app, so the next window is one tap away.", "install.do": "Install", "install.later": "Not now", "install.ok": "OK",
    "install.android": "In Chrome, tap ⋮, then “Add to Home screen”.",
    "install.menu": "Install app", "install.ios": "In Safari, tap Share, then “Add to Home Screen”.",
    "app.updated": "There's a new version", "app.reload": "Reload",
    "legal.imprint": "Imprint", "legal.privacy": "Privacy",

    "home.title": "Your calendars", "home.empty": "No calendar yet. Tap + to make the first one.", "home.emptyGuest": "No calendar yet. Open the invite link someone sent you.",
    "home.for": "For {name}", "home.from": "From {name}", "home.filled": "{n} of 12 filled", "home.new": "New calendar",
    "new.ph": "Who is it for?", "new.create": "Create", "new.start": "Starts on", "new.who": "their name",
    "new.kind": "Kind of calendar", "new.year": "A year of surprises", "new.advent": "An Advent calendar",
    "new.sentence": "{kind} for {who} starting on {start}", "new.adventSentence": "{kind} for {who} from 1 to 24 December {year}",

    "cal.for": "For {name}", "cal.empty": "Empty", "cal.n": { one: "{n} surprise", other: "{n} surprises" }, "cal.seen": "Seen {date}",
    "cal.nextIn": "{month} opens {when}.", "cal.nextEmpty": "{month} opens {when} and is still empty.", "cal.all": "Every window is open. What a year.",
    "cal.alone": "Send {name} the link whenever you like. They only see the months that have begun.", "cal.openMe": "Open me",
    "cal.waiting": { one: "{month} is waiting for you.", other: "{n} windows are waiting for you." }, "cal.notYet": "Not yet. {month} opens {when}.",
    "when.today": "later today", "when.days": { one: "tomorrow", other: "in {n} days" }, "when.short": { one: "Tomorrow", other: "In {n} days" },
    "share.text": "{name}, I made you something. A new window opens on the first of every month.", "share.copied": "Invite link copied",
    "share.to": "Share with {name}", "share.admin": "Invite admin", "share.adminText": "Help me fill the surprise calendar for {name}. This link shows every month, so please don't pass it on to {name}.", "share.adminCopied": "Admin link copied. It shows every month.", "share.failed": "Couldn't copy. The link is {url}",

    "set.name": "Their name", "set.title": "Title: {title}", "set.titleLabel": "Title at the top", "set.line": "Line above the windows: {line}", "set.lineLabel": "Line above the windows", "set.people": "Who can open it", "set.admin": "Admin", "set.nobody": "Nobody has opened the link yet.",
    "set.removeAsk": "Remove {name}? The invite link changes too, so the old one stops working.", "set.delete": "Delete calendar",
    "set.deleteAsk": "Delete the calendar for {name} with everything in it, for both of you?", "set.deleted": "Calendar deleted",
    "set.leave": "Leave calendar", "set.leaveAsk": "Leave this calendar? You can come back with the invite link.",

    "month.head": "Headline for {month}", "month.default": "Your {month}", "win.choose": "Show this photo in the window", "win.chosen": "This photo is in the window now.", "win.add": "Add a photo for the window",
    "month.hint": "Tap + to put something behind this window.",
    "month.opens": "Opens for {name} {when}", "month.isOpen": "{name} can already open this. Changes show right away.",
    "month.next": "{month} opens {when}.", "month.none": "This window is still empty. {name} may be a little late, so look again soon.", "month.goNext": "On to {month}", "month.full": "A month holds 30 surprises at most.",

    "k.note": "Letter", "k.poem": "Poem", "k.photo": "Photo", "k.sound": "Sound", "k.ticket": "Ticket", "k.plan": "Plan", "k.link": "Link",
    "f.title": "Title", "f.text": "Write something…", "f.poem": "The poem", "f.by": "Written by", "f.caption": "Caption", "f.what": "what?", "f.do": "do what?",
    "f.place": "place or map link", "f.placeName": "Name of the place", "f.placeLook": "Looking up the name…", "f.mapped": "Map linked", "t.map": "See on the map",
    "move.other": "Move to another month", "move.to": "Drop it on a month to move it there", "move.now": "Moving to {month}…", "move.done": "Moved to {month}", "move.see": "Open",
    "say.plan": "We will {do} on {date} at {time} here: {place}", "say.ticket": "A ticket for {what} on {date} at {time} here: {place}",
    "f.date": "Day", "f.time": "Time", "f.more": "Anything else", "f.url": "https://", "f.why": "Why you picked it",
    "f.pickPhoto": "Choose a photo or video", "f.pickTicket": "Add the ticket (PDF or picture)", "f.size": "Up to 10 MB",
    "f.uploading": "Uploading… {n}%", "f.tooBig": "That file is over 10 MB. For a long video, add a link instead.", "f.badType": "Please pick a photo, video, sound file or PDF.", "f.heic": "This browser can't read that photo. Save it as JPEG first.",
    "b.removed": "Removed", "t.ticket": "A ticket for you", "t.plan": "We have a plan", "t.open": "Open ticket", "t.link": "Open link", "t.missing": "Couldn't load this file. Tap to try again.",

    door: "Door {n}", "house.motto.advent": "24 doors until Christmas", "home.for.advent": "Advent calendar for {name}", "home.from.advent": "Advent calendar from {name}",
    "cal.all.advent": "All 24 doors are open. Merry Christmas!", "cal.bare": { one: "1 door is still empty.", other: "{n} doors are still empty." },
    "cal.alone.advent": "Send {name} the link whenever you like. They only see the doors whose day has come.",
    "cal.waiting.advent": { one: "{month} is waiting for you.", other: "{n} doors are waiting for you." },
    "share.text.advent": "{name}, I made you an Advent calendar. A new door opens every day from the 1st to the 24th of December.",
    "share.adminText.advent": "Help me fill the Advent calendar for {name}. This link shows every door, so please don't pass it on to {name}.", "share.adminCopied.advent": "Admin link copied. It shows every door.",
    "sign.invHead.advent": "Someone made you an Advent calendar", "sign.invText.advent": "24 doors, one for every day until Christmas Eve.",
    "sign.admHead.advent": "Help fill an Advent calendar", "sign.admText.advent": "You were invited as an admin: you see behind every door, even the ones still shut, and can add surprises.",
    "month.default.advent": "{date}", "month.hint.advent": "Tap + to put something behind this door.", "month.none.advent": "Nothing behind this door yet. {name} may be a little late, so look again soon.", "month.full.advent": "A door holds 30 surprises at most.",
    "move.other.advent": "Move behind another door", "move.to.advent": "Drop it on a day to move it there", "move.now.advent": "Moving it…", "move.done.advent": "Moved to {month}",
    "ics.done.advent": "Open the downloaded file to add the dates. Once a door has opened, do it again and the surprise gets its name.",

    "notify.offer": "Shall Fensterl let you know?", "notify.gets": "When a new window opens for you.", "notify.makes": "When a window opens soon and is still empty.", "notify.do": "Yes, please",
    "notify.on": "Turn on notifications", "notify.off": "Turn off notifications", "notify.isOn": "Notifications are on. The first one is on its way.", "notify.isOff": "Notifications are off", "notify.denied": "Your phone blocks notifications from Fensterl. You can allow them in its settings, under Apps.",
  },
  de: {
    "lang.switch": "In English",
    loading: "Lädt…", undo: "Rückgängig", save: "Speichern", cancel: "Abbrechen", close: "Schließen", back: "Zurück", remove: "Entfernen", up: "Nach oben", down: "Nach unten", retry: "Nochmal", menu: "Menü", settings: "Einstellungen", share: "Teilen",
    "err.generic": "Das hat nicht geklappt. Bitte versuch es nochmal.", "err.load": "Deine Kalender konnten nicht geladen werden. Lade die Seite neu.",
    "err.code": "Dieser Einladungslink funktioniert nicht mehr. Bitte um einen neuen.", "err.offline": "Keine Verbindung. Prüf dein Internet und versuch es nochmal.",
    "err.rules": "Admins einladen ist noch nicht freigeschaltet. Dafür müssen die neuen Datenbankregeln in Firebase veröffentlicht werden.",
    "err.save": "Speichern hat nicht geklappt. Prüf dein Internet und versuch es nochmal.",
    "setup.title": "Fast fertig", "setup.text": "Firebase ist noch nicht verbunden. Die Schritte stehen im README.",

    "house.motto": "Jedem Monat sein Fenster",
    "house.motto.lovers": "Zwölfmal ich liebe dich", "house.motto.family": "Schön, dass es dich gibt", "house.motto.rock": "Ein Jahr auf Tour",
    "month.default.lovers": "Unser {month}", "month.default.family": "Dein {month} mit uns", "month.default.rock": "{month}, live", "cal.openMe.rock": "Showtime",
    "share.text.lovers": "{name}, ich hab dir etwas gemacht, mit ganz viel Liebe. Am Ersten jedes Monats geht ein neues Fenster auf.",
    "share.text.family": "{name}, hier ist etwas zum Freuen fürs ganze Jahr. Am Ersten jedes Monats geht ein neues Fenster auf.",
    "share.text.rock": "{name}, du stehst auf der Gästeliste. Am Ersten jedes Monats beginnt eine neue Show.",
    "sign.head": "Ein Jahr voller Überraschungen für einen lieben Menschen",
    "sign.text": "Fülle zwölf Fenster mit Gedichten, Fotos, Tickets und Plänen. Am Ersten jedes Monats geht das nächste auf.",
    "sign.google": "Mit Google anmelden", "sign.invHead": "Jemand hat dir einen Kalender gemacht",
    "sign.invText": "Zwölf Fenster, eines für jeden Monat. Jedes geht am Ersten auf.",
    "sign.admHead": "Hilf mit bei einem Überraschungskalender", "sign.admText": "Du bist als Admin eingeladen: Du siehst alle Monate, auch die noch geschlossenen, und kannst Überraschungen hineinlegen.",
    "sign.name": "Dein Vorname", "sign.open": "Öffnen", "sign.or": "Ganz ohne Konto. Oder melde dich mit Google an, dann hast du ihn auf jedem Gerät.",
    "sign.guestOff": "Der Gastzugang ist noch nicht eingeschaltet. Bitte melde dich mit Google an.",
    "menu.guest": "Gast auf diesem Gerät", "menu.keep": "Mit Google sichern", "menu.out": "Abmelden",
    "menu.outGuest": "Als Gast verlierst du beim Abmelden den Zugang zu deinen Kalendern. Trotzdem abmelden?",
    "menu.kept": "Gesichert. Du kannst dich jetzt überall mit Google anmelden.", "menu.inUse": "Dieses Google-Konto nutzt Fensterl schon. Melde dich ab und dann mit Google an.",
    "theme.dark": "Dunkel", "theme.light": "Hell",
    "ics.add": "In meinen Kalender", "ics.surprise": "Überraschung", "ics.hidden": "Was es ist, bleibt bis {when} geheim.", "ics.done": "Öffne die geladene Datei, um die Termine einzutragen. Nach dem Ersten nochmal, dann bekommen die Überraschungen ihren Namen.",
    "shared.where": "Wohin kommt es?", "shared.files": "{n} Dateien", "shared.none": "Es ist nichts angekommen. Bitte teile es nochmal.",
    "shared.first": "Du hast noch keinen Kalender. Tippe auf +, leg einen an und wähle dann den Monat.", "shared.guest": "Hinzufügen kannst du nur bei Kalendern, die du machst oder mit füllst.",
    "shared.adding": "Füge {n} von {all} hinzu…", "shared.added": "{n} Überraschungen hinzugefügt", "shared.partly": "Nur {n} von {all} konnten hinzugefügt werden. Dateien dürfen bis 10 MB groß sein.",
    "pre.show": "Ansehen wie {name}", "pre.as": "Das sieht {name}", "pre.today": "Heute", "pre.done": "Fertig",
    look: "Stil", "look.pure": "Schlicht", "look.lovers": "Verliebte", "look.family": "Familie & Freunde", "look.rock": "Rock ’n’ Roll", "look.wagner": "Wien", "look.alm": "Alm", "look.aegean": "Ägäis", "look.paris": "Paris", "look.newyork": "New York", "look.amsterdam": "Amsterdam", "look.bauhaus": "Bauhaus",
    "install.offer": "Hol dir Fensterl auf den Startbildschirm", "install.why": "Es öffnet sich wie eine App, und das nächste Fenster ist nur einen Tipp entfernt.", "install.do": "Installieren", "install.later": "Nicht jetzt", "install.ok": "OK",
    "install.android": "In Chrome auf ⋮ tippen, dann „Zum Startbildschirm hinzufügen“.",
    "install.menu": "App installieren", "install.ios": "In Safari auf Teilen tippen, dann „Zum Home-Bildschirm“.",
    "app.updated": "Eine neue Version ist da", "app.reload": "Neu laden",
    "legal.imprint": "Impressum", "legal.privacy": "Datenschutz",

    "home.title": "Deine Kalender", "home.empty": "Noch kein Kalender. Tippe auf +, um den ersten zu machen.", "home.emptyGuest": "Noch kein Kalender. Öffne den Einladungslink, den du bekommen hast.",
    "home.for": "Für {name}", "home.from": "Von {name}", "home.filled": "{n} von 12 gefüllt", "home.new": "Neuer Kalender",
    "new.ph": "Für wen ist er?", "new.create": "Anlegen", "new.start": "Beginnt am", "new.who": "Name",
    "new.kind": "Art des Kalenders", "new.year": "Ein Jahr voller Überraschungen", "new.advent": "Ein Adventkalender",
    "new.sentence": "{kind} für {who} ab {start}", "new.adventSentence": "{kind} für {who} vom 1. bis 24. Dezember {year}",

    "cal.for": "Für {name}", "cal.empty": "Leer", "cal.n": { one: "{n} Überraschung", other: "{n} Über\u00adraschungen" }, "cal.seen": "Gesehen {date}",
    "cal.nextIn": "{month} geht {when} auf.", "cal.nextEmpty": "{month} geht {when} auf und ist noch leer.", "cal.all": "Alle Fenster sind offen. Was für ein Jahr.",
    "cal.alone": "Schick {name} den Link, wann du willst. Zu sehen sind nur die Monate, die schon begonnen haben.", "cal.openMe": "Mach mich auf",
    "cal.waiting": { one: "{month} wartet auf dich.", other: "{n} Fenster warten auf dich." }, "cal.notYet": "Noch nicht. {month} geht {when} auf.",
    "when.today": "heute noch", "when.days": { one: "morgen", other: "in {n} Tagen" }, "when.short": { one: "Morgen", other: "In {n} Tagen" },
    "share.text": "{name}, ich hab dir etwas gemacht. Am Ersten jedes Monats geht ein neues Fenster auf.", "share.copied": "Einladungslink kopiert",
    "share.to": "Mit {name} teilen", "share.admin": "Admin einladen", "share.adminText": "Hilf mir, den Überraschungskalender für {name} zu füllen. Der Link zeigt alle Monate, also bitte nicht an {name} weiterschicken.", "share.adminCopied": "Admin-Link kopiert. Er zeigt alle Monate.", "share.failed": "Kopieren ging nicht. Der Link ist {url}",

    "set.name": "Name", "set.title": "Titel: {title}", "set.titleLabel": "Titel ganz oben", "set.line": "Zeile über den Fenstern: {line}", "set.lineLabel": "Zeile über den Fenstern", "set.people": "Wer ihn öffnen kann", "set.admin": "Admin", "set.nobody": "Noch niemand hat den Link geöffnet.",
    "set.removeAsk": "{name} entfernen? Der Einladungslink ändert sich dabei, der alte funktioniert dann nicht mehr.", "set.delete": "Kalender löschen",
    "set.deleteAsk": "Den Kalender für {name} mit allem darin löschen, für euch beide?", "set.deleted": "Kalender gelöscht",
    "set.leave": "Kalender verlassen", "set.leaveAsk": "Diesen Kalender verlassen? Mit dem Einladungslink kommst du wieder hinein.",

    "month.head": "Überschrift für {month}", "month.default": "Dein {month}", "win.choose": "Dieses Foto im Fenster zeigen", "win.chosen": "Dieses Foto ist jetzt im Fenster.", "win.add": "Ein Foto fürs Fenster hinzufügen",
    "month.hint": "Tippe auf +, um etwas hinter dieses Fenster zu legen.",
    "month.opens": "Geht für {name} {when} auf", "month.isOpen": "{name} kann das schon öffnen. Änderungen sind sofort zu sehen.",
    "month.next": "{month} geht {when} auf.", "month.none": "Dieses Fenster ist noch leer. {name} ist vielleicht ein bisschen spät dran, schau bald wieder vorbei.", "month.goNext": "Weiter zum {month}", "month.full": "In einen Monat passen höchstens 30 Überraschungen.",

    "k.note": "Brief", "k.poem": "Gedicht", "k.photo": "Foto", "k.sound": "Ton", "k.ticket": "Ticket", "k.plan": "Plan", "k.link": "Link",
    "f.title": "Titel", "f.text": "Schreib etwas…", "f.poem": "Das Gedicht", "f.by": "Geschrieben von", "f.caption": "Bildtext", "f.what": "was?", "f.do": "was machen?",
    "f.place": "Ort oder Karten-Link", "f.placeName": "Name des Ortes", "f.placeLook": "Name wird gesucht…", "f.mapped": "Mit Karte verknüpft", "t.map": "Auf der Karte ansehen",
    "move.other": "In einen anderen Monat verschieben", "move.to": "Auf einen Monat ziehen, um es dorthin zu verschieben", "move.now": "Verschiebe in den {month}…", "move.done": "In den {month} verschoben", "move.see": "Öffnen",
    "say.plan": "Wir werden {do} am {date} um {time} hier: {place}", "say.ticket": "Ein Ticket für {what} am {date} um {time} hier: {place}",
    "f.date": "Tag", "f.time": "Uhrzeit", "f.more": "Sonst noch etwas", "f.url": "https://", "f.why": "Warum gerade das",
    "f.pickPhoto": "Foto oder Video auswählen", "f.pickTicket": "Ticket hinzufügen (PDF oder Bild)", "f.size": "Bis 10 MB",
    "f.uploading": "Lädt hoch… {n} %", "f.tooBig": "Die Datei hat mehr als 10 MB. Nimm für ein langes Video lieber einen Link.", "f.badType": "Bitte wähle ein Foto, Video, eine Tondatei oder ein PDF.", "f.heic": "Dieser Browser kann das Foto nicht lesen. Speichere es zuerst als JPEG.",
    "b.removed": "Entfernt", "t.ticket": "Ein Ticket für dich", "t.plan": "Wir haben etwas vor", "t.open": "Ticket öffnen", "t.link": "Link öffnen", "t.missing": "Die Datei konnte nicht geladen werden. Tippe, um es nochmal zu versuchen.",

    door: "Türchen {n}", "house.motto.advent": "24 Türchen bis Weihnachten", "home.for.advent": "Adventkalender für {name}", "home.from.advent": "Adventkalender von {name}",
    "cal.all.advent": "Alle 24 Türchen sind offen. Frohe Weihnachten!", "cal.bare": { one: "1 Türchen ist noch leer.", other: "{n} Türchen sind noch leer." },
    "cal.alone.advent": "Schick {name} den Link, wann du willst. Zu sehen sind nur die Türchen, deren Tag schon da ist.",
    "cal.waiting.advent": { one: "{month} wartet auf dich.", other: "{n} Türchen warten auf dich." },
    "share.text.advent": "{name}, ich hab dir einen Adventkalender gemacht. Vom 1. bis 24. Dezember geht jeden Tag ein Türchen auf.",
    "share.adminText.advent": "Hilf mir, den Adventkalender für {name} zu füllen. Der Link zeigt alle Türchen, also bitte nicht an {name} weiterschicken.", "share.adminCopied.advent": "Admin-Link kopiert. Er zeigt alle Türchen.",
    "sign.invHead.advent": "Jemand hat dir einen Adventkalender gemacht", "sign.invText.advent": "24 Türchen, eines für jeden Tag bis zum Heiligen Abend.",
    "sign.admHead.advent": "Hilf mit bei einem Adventkalender", "sign.admText.advent": "Du bist als Admin eingeladen: Du siehst hinter alle Türchen, auch die noch geschlossenen, und kannst Überraschungen hineinlegen.",
    "month.default.advent": "{date}", "month.hint.advent": "Tippe auf +, um etwas hinter dieses Türchen zu legen.", "month.none.advent": "Hinter diesem Türchen ist noch nichts. {name} ist vielleicht ein bisschen spät dran, schau bald wieder vorbei.", "month.full.advent": "Hinter ein Türchen passen höchstens 30 Überraschungen.",
    "move.other.advent": "Hinter ein anderes Türchen legen", "move.to.advent": "Auf einen Tag ziehen, um es dorthin zu verschieben", "move.now.advent": "Wird verschoben…", "move.done.advent": "Hinter {month} gelegt",
    "ics.done.advent": "Öffne die geladene Datei, um die Termine einzutragen. Sobald ein Türchen offen ist, nochmal, dann bekommt die Überraschung ihren Namen.",

    "notify.offer": "Soll Fensterl dir Bescheid sagen?", "notify.gets": "Wenn für dich ein neues Fenster aufgeht.", "notify.makes": "Wenn ein Fenster bald aufgeht und noch leer ist.", "notify.do": "Ja, bitte",
    "notify.on": "Benachrichtigungen einschalten", "notify.off": "Benachrichtigungen ausschalten", "notify.isOn": "Benachrichtigungen sind an. Die erste ist unterwegs.", "notify.isOff": "Benachrichtigungen sind aus", "notify.denied": "Dein Handy blockiert Benachrichtigungen von Fensterl. Du kannst sie in den Einstellungen unter Apps erlauben.",
  },
};

const LOCALES = { en: "en-GB", de: "de-AT" };
const KEY = "fl-lang";
function detect() {
  try { const s = localStorage.getItem(KEY); if (DICT[s]) return s; } catch {}
  for (const l of navigator.languages || []) { const b = String(l).toLowerCase().split("-")[0]; if (DICT[b]) return b; }
  return "en";
}
export let lang = detect();
document.documentElement.lang = lang;
export function setLang(l) { lang = l; document.documentElement.lang = l; try { localStorage.setItem(KEY, l); } catch {} }
export const locale = () => LOCALES[lang];
export function t(key, vars = {}) {
  let v = DICT[lang][key] ?? DICT.en[key] ?? key;
  if (typeof v === "object") v = v[vars.n === 1 ? "one" : "other"];
  return v.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
}
export const has = key => key in DICT.en;
export const keysOf = l => Object.keys(DICT[l]);
