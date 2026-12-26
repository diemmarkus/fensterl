// Imprint (Impressum) and privacy policy, in English and German.
// Operator details below. This is a template, not legal advice.

export const OPERATOR = {
  name: "Markus Diem",
  street: "Leitgebgasse 7/25",
  city: "1050 Wien",
  country: "AT",          // "AT" (Austria) or "DE" (Germany): picks the legal references below
  email: "diemmarkus@gmail.com",
  firestoreRegion: "europe-west3 (Frankfurt)",
};

const COUNTRY = { AT: { en: "Austria", de: "Österreich" }, DE: { en: "Germany", de: "Deutschland" } };

const AUTHORITY = {
  AT: {
    en: "the Austrian Data Protection Authority (Datenschutzbehörde), Barichgasse 40–42, 1030 Vienna, dsb.gv.at",
    de: "der österreichischen Datenschutzbehörde, Barichgasse 40–42, 1030 Wien, dsb.gv.at",
  },
  DE: {
    en: "the data protection authority of your federal state, or any other EU supervisory authority",
    de: "der Datenschutzaufsichtsbehörde deines Bundeslandes oder jeder anderen Aufsichtsbehörde in der EU",
  },
};

// Storage on the device that the app needs to work. Strictly necessary, so no consent banner is needed
// (§ 165 (3) TKG 2021 in Austria, § 25 (2) TDDDG in Germany). Keep this list in sync with the code.
const STORAGE = [
  ["Firebase (IndexedDB)", "keeps you signed in and keeps a copy of your calendars so they open offline", "hält dich angemeldet und speichert eine Kopie deiner Kalender, damit sie auch offline aufgehen"],
  ["Service worker cache", "the app's own files, so it also opens offline", "die Dateien der App selbst, damit sie auch offline startet"],
  ["fl-lang", "your language choice", "deine Sprachwahl"],
  ["fl-theme", "your light/dark choice", "deine Wahl zwischen hell und dunkel"],
  ["fl-shared", "what you shared into the app from another one, until you pick its month", "was du aus einer anderen App hierher geteilt hast, bis du den Monat dafür wählst"],
  ["fl-install", "that the app has already offered to be installed, so it doesn't ask again", "dass die App das Installieren schon angeboten hat, damit sie nicht nochmal fragt"],
  ["fl-notify", "whether you want notifications", "ob du Benachrichtigungen möchtest"],
  ["fl-last", "which calendar you opened last, so the app starts there", "welchen Kalender du zuletzt geöffnet hast, damit die App dort startet"],
];

function imprint(l) {
  const o = OPERATOR, c = COUNTRY[o.country]?.[l] || "";
  const addr = [o.name, o.street, o.city + (c ? ", " + c : "")];
  const basis = o.country === "DE"
    ? (l === "de" ? "Angaben gemäß § 5 DDG und § 18 Abs. 2 MStV" : "Information under § 5 DDG and § 18 (2) MStV")
    : (l === "de" ? "Informationen gemäß § 5 ECG und Offenlegung gemäß § 25 MedienG" : "Information under § 5 ECG and disclosure under § 25 MedienG");
  return l === "de" ? {
    title: "Impressum",
    sections: [
      { h: "Betreiber", p: [basis, [...addr, "E-Mail: " + o.email].join("\n")] },
      { h: "Zweck", p: ["Fensterl ist ein persönliches Projekt von mir: eine kleine App für Überraschungskalender. Ich verfolge damit keine kommerziellen Interessen, es gibt keine Werbung und keine kostenpflichtigen Funktionen.", "Ich hoffe, du hast Freude mit Fensterl!"] },
      ...(o.country === "AT" ? [{ h: "Grundlegende Richtung", p: ["Werkzeug für persönliche Überraschungskalender. Keine redaktionellen Inhalte."] }] : []),
      ...(o.country === "DE" ? [{ h: "Verantwortlich für den Inhalt", p: [o.name + ", Anschrift wie oben"] }] : []),
      { h: "Haftung", p: ["Alle Angaben ohne Gewähr. Für Inhalte verlinkter Seiten sind deren Betreiber verantwortlich."] },
    ],
  } : {
    title: "Imprint",
    sections: [
      { h: "Operator", p: [basis, [...addr, "Email: " + o.email].join("\n")] },
      { h: "Purpose", p: ["Fensterl is a personal project of mine: a small app for surprise calendars. I have no commercial interest in it, and there are no ads and no paid features.", "I hope you enjoy Fensterl!"] },
      ...(o.country === "AT" ? [{ h: "Editorial line", p: ["A tool for personal surprise calendars. No editorial content."] }] : []),
      ...(o.country === "DE" ? [{ h: "Responsible for content", p: [o.name + ", address as above"] }] : []),
      { h: "Liability", p: ["All information without guarantee. Operators of linked sites are responsible for their content."] },
    ],
  };
}

function privacy(l) {
  const o = OPERATOR, c = COUNTRY[o.country]?.[l] || "", auth = AUTHORITY[o.country]?.[l] || AUTHORITY.DE[l];
  const contact = `${o.name}, ${o.street}, ${o.city}${c ? ", " + c : ""}, ${o.email}`;
  const storage = STORAGE.map(([k, en, de]) => `• ${k}: ${l === "de" ? de : en}`);
  return l === "de" ? {
    title: "Datenschutzerklärung",
    sections: [
      { h: "Verantwortlicher", p: [contact] },
      { h: "Kurz gesagt", p: ["Fensterl speichert nur, was für eure Kalender nötig ist. Kein Tracking, keine Analyse-Tools, keine Werbung, kein Verkauf von Daten."] },
      { h: "Welche Daten wir verarbeiten", p: [
        "Konto: Wenn du dich mit Google anmeldest, erhalten wir deinen Namen, deine E-Mail-Adresse, dein Profilbild und eine technische Nutzer-ID von Google. Als Gast speichern wir nur den Vornamen, den du eingibst, und eine anonyme Nutzer-ID.",
        "Kalender: der Name, für den er gedacht ist, der Begrüßungssatz, die Namen und Profilbilder der Personen, die ihn öffnen können, wann ein Monat angesehen wurde, sowie alles, was in die Monate gelegt wird: Texte, Links, Fotos, Videos, Tonaufnahmen und Tickets.",
        "Wer den Einladungslink hat, kann dem Kalender beitreten und die Monate sehen, die schon begonnen haben. Spätere Monate sehen nur die Person, die den Kalender erstellt hat, und alle, die sie über einen eigenen Link als Admin einlädt; Admins können die Monate auch bearbeiten. Datum und Uhrzeit von Tickets und Plänen können alle im Kalender schon vorher sehen, aber nicht, worum es geht. Die Inhalte sind nicht Ende-zu-Ende-verschlüsselt: Als Betreiber der Datenbank könnte ich technisch darauf zugreifen, tue das aber nur, wenn es zur Behebung eines Fehlers nötig ist oder du mich darum bittest.",
      ] },
      { h: "Zweck und Rechtsgrundlage", p: [
        "Wir verarbeiten diese Daten, um dir die App bereitzustellen, die du nutzen willst (Art. 6 Abs. 1 lit. b DSGVO). Server-Protokolle beim Hosting dienen dem sicheren Betrieb (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO).",
        "Du bist weder gesetzlich noch vertraglich verpflichtet, Daten anzugeben; ohne Anmeldung (mit Google oder als Gast) kannst du Fensterl aber nicht nutzen.",
      ] },
      { h: "Dienste, die wir nutzen", p: [
        `Firebase Authentication und Cloud Firestore (Google Ireland Ltd., Gordon House, Barrow Street, Dublin 4, Irland): Anmeldung und Speicherung der Kalender samt Fotos und Tickets. Die Datenbank liegt in der Region ${o.firestoreRegion}. Der Programmcode von Firebase wird von Servern von Google (www.gstatic.com) geladen, dein Google-Profilbild ebenfalls von Google; dabei wird deine IP-Adresse an Google übermittelt.`,
        "GitHub Pages (GitHub B.V., Niederlande, Tochter der GitHub Inc., USA): Hosting der Website. Beim Aufruf verarbeitet GitHub technisch notwendige Daten wie deine IP-Adresse.",
        "Cloudflare Workers (Cloudflare Inc., USA): ein kleiner Dienst von Fensterl, der Benachrichtigungen verschickt und zu geteilten Google-Maps-Kurzlinks den Namen des Ortes sucht. Er speichert zu einem Kalender, wann welches Fenster aufgeht und ob es gefüllt ist (nie, womit), den Namen der beschenkten und der schenkenden Person und die technischen Nutzer-IDs der Mitglieder. Diese Angaben werden zehn Tage nach dem letzten Fenster oder beim Löschen des Kalenders entfernt.",
        "Benachrichtigungen bekommst du nur, wenn du sie einschaltest (Einwilligung, Art. 6 Abs. 1 lit. a DSGVO). Dann speichert dieser Dienst auch die Adresse, unter der dein Browser erreichbar ist, und verschickt die Nachricht verschlüsselt über den Dienst deines Browsers (Google, Apple, Mozilla oder Microsoft). Du kannst sie jederzeit im Menü wieder ausschalten; dabei wird die Adresse gelöscht.",
        "Google, GitHub und Cloudflare sind nach dem EU-US Data Privacy Framework zertifiziert; eine Übermittlung in die USA stützt sich darauf (Art. 45 DSGVO) sowie auf Standardvertragsklauseln.",
      ] },
      { h: "Speicherung auf deinem Gerät", p: ["Schriftarten werden von Fensterl selbst ausgeliefert, nicht von Google. Fensterl setzt keine Tracking-Cookies. Im Browser-Speicher liegen nur Daten, die für die Funktion nötig sind:", ...storage] },
      { h: "Speicherdauer", p: [
        "Kalender bleiben gespeichert, bis die Person, die sie erstellt hat, sie löscht; dabei werden alle Inhalte und Dateien mitgelöscht. Einzelne Überraschungen können jederzeit entfernt werden; ihre Dateien werden gelöscht, wenn der Monat frühestens einen Tag nach dem Hochladen wieder zum Bearbeiten geöffnet wird.",
        "Dein Konto und deine Daten löschen wir auf Anfrage per E-Mail.",
      ] },
      { h: "Deine Rechte", p: [
        "Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO). Schreib dafür einfach an " + o.email + ".",
        "Du kannst dich außerdem bei einer Aufsichtsbehörde beschweren, etwa bei " + auth + ".",
        "Es findet keine automatisierte Entscheidungsfindung oder Profilbildung statt.",
      ] },
      { h: "Stand", p: ["Dezember 2026"] },
    ],
  } : {
    title: "Privacy policy",
    sections: [
      { h: "Controller", p: [contact] },
      { h: "In short", p: ["Fensterl stores only what it needs for your calendars. No tracking, no analytics, no ads, and no selling of data."] },
      { h: "What data we process", p: [
        "Account: if you sign in with Google, we receive your name, email address, profile picture and a technical user ID from Google. As a guest, we only store the first name you enter and an anonymous user ID.",
        "Calendars: the name it is meant for, the greeting, the names and profile pictures of the people who can open it, when a month was looked at, and everything put into the months: texts, links, photos, videos, sound recordings and tickets.",
        "Anyone with the invite link can join the calendar and see the months that have begun. Only its creator, and anyone they invite as an admin with a separate link, can see later months; admins can also edit them. The date and time of tickets and plans are visible to everyone in the calendar beforehand, but not what they are. The contents are not end-to-end encrypted: as the operator of the database I could technically access them, but I only do so if it is needed to fix a fault or you ask me to.",
      ] },
      { h: "Purpose and legal basis", p: [
        "We process this data to provide the app you choose to use (Art. 6 (1)(b) GDPR). Hosting server logs keep the service secure (legitimate interest, Art. 6 (1)(f) GDPR).",
        "You are not required by law or contract to provide data, but you can't use Fensterl without signing in (with Google or as a guest).",
      ] },
      { h: "Services we use", p: [
        `Firebase Authentication and Cloud Firestore (Google Ireland Ltd., Gordon House, Barrow Street, Dublin 4, Ireland): sign-in and storing calendars, including photos and tickets. The database is in the ${o.firestoreRegion} region. The Firebase program code is loaded from Google's servers (www.gstatic.com), and so is your Google profile picture; both send your IP address to Google.`,
        "GitHub Pages (GitHub B.V., Netherlands, a subsidiary of GitHub Inc., USA): hosting the website. When you visit, GitHub processes technically necessary data such as your IP address.",
        "Cloudflare Workers (Cloudflare Inc., USA): a small service of Fensterl's own that sends notifications and looks up the place behind shared short Google Maps links. For a calendar it stores when each window opens and whether it is filled (never with what), the names of the person it is for and of its maker, and the technical user IDs of its members. This is removed ten days after the last window, or when the calendar is deleted.",
        "You only get notifications if you turn them on (consent, Art. 6 (1)(a) GDPR). This service then also stores the address your browser can be reached at, and sends the message, encrypted, through your browser's push service (Google, Apple, Mozilla or Microsoft). You can turn them off in the menu at any time, which deletes the address.",
        "Google, GitHub and Cloudflare are certified under the EU-US Data Privacy Framework; transfers to the USA rely on it (Art. 45 GDPR) and on standard contractual clauses.",
      ] },
      { h: "Storage on your device", p: ["Fonts are served by Fensterl itself, not by Google. Fensterl sets no tracking cookies. Browser storage only holds what the app needs to work:", ...storage] },
      { h: "How long we keep data", p: [
        "Calendars are kept until the person who created them deletes them, which also deletes everything in them, including files. Single surprises can be removed at any time; their files are deleted when the month is next opened for editing, at the earliest one day after the upload.",
        "We delete your account and data on request by email.",
      ] },
      { h: "Your rights", p: [
        "You have the right to access, rectification, erasure, restriction of processing, data portability and to object (Art. 15–21 GDPR). Just write to " + o.email + ".",
        "You can also lodge a complaint with a supervisory authority, for example " + auth + ".",
        "There is no automated decision-making or profiling.",
      ] },
      { h: "Last updated", p: ["December 2026"] },
    ],
  };
}

export const legalDoc = (kind, lang) => (kind === "imprint" ? imprint : privacy)(lang === "de" ? "de" : "en");
