# REVIEW.md — Code-Reviews

Neue Reviews kommen oben in die Datei. Die Spalte Entscheidung bleibt leer und wird von der Nutzerin gefüllt.

---

## Review vom 31.12.2026 — Bildbeschreibung vorschlagen (zweiter Knopf am Foto)

**Änderung:** Neben „🤖 Foto auswerten" gibt es den neuen Knopf
**„🖼 Bildbeschreibung vorschlagen"** (nur angemeldet). Die KI schreibt
einen Alternativtext für das Foto: ein sachlicher Satz, höchstens 125
Zeichen, ohne „Bild von" am Anfang, ohne Privatpersonen. Der Vorschlag
steht in einem änderbaren Textfeld (maxlength 125) mit Hinweis und
Kopier-Knopf; jede Änderung zieht sofort in den alt-Text des
Vorschau-Bildchens. Auf dem Server (`api/bild.js`) unterscheidet ein
neues Feld `art` die Wege: `"felder"` (alter Weg, unverändert, mit
Aufgabe-Pflicht und JSON-Zwangsformat) und `"alttext"` (neu, ohne
Aufgabe, eigener kurzer System-Prompt, 120 Token, kein JSON-Modus);
jede andere Art → 400. Die Antwort wird nachbearbeitet (erste Zeile,
Anführungszeichen weg, hart auf 125 gekürzt, leer → 502). Modell,
System-Prompts und Längen stehen nur in `api/bild.js`; der Browser
schickt nur Foto und `art`. Kein neuer Baustein, kein neuer Token.

**Geprüft:**

- `node --test`: **166 von 166 grün** (das Feature berührt logik.js
  nicht; keine neuen automatischen Tests nötig).
- Alle 4 Inline-Skripte `node --check`: sauber; `api/bild.js`
  `node --check`: sauber.
- Stub-Lauf (Node, erfundener Bildschirm + Netz): 10 Prüfungen —
  Verdrahtung der drei Knöpfe; ohne Anmeldung Meldung; ohne Foto
  Meldung; POST enthält `art:"alttext"` und **kein** aufgabe-Feld;
  Vorschlag im Feld und als alt-Text; Ändern zieht in den alt-Text;
  Kopieren nimmt den geänderten Text; „Foto wegwerfen" leert Bereich,
  Feld und alt-Text; Server-Fehler → Meldung, Knopf wieder frei; alter
  Weg schickt `art:"felder"` mit Aufgabe und füllt weiter das Formular.
  **„GANZER LAUF GRÜN".**
- Merksatz im Browser-Code: die Antwort kommt nur als Text in
  `value`/`textContent` — nie als HTML, nichts läuft von selbst.

**Findings:**

| Nr | Ernst | Fund | Entscheidung |
|---|---|---|---|
| 1 | klein | Der Knopf „🗑 Foto wegwerfen" war seit seinem Bau (20.12.2026, `5fd6d3e`) **nie mit einer Funktion verbunden** — kein `onclick`, kein `addEventListener`. Der Stub-Lauf zum neuen Knopf flog ihm in die Arme („erst der rote Test, dann die Reparatur"): Jetzt hängt in `fotoVerbinden` `weg.addEventListener('click', fotoWegwerfen)` dran. Vorher war er eine tote Deko — anklickbar, ohne Wirkung. | |
| 2 | klein | Bei „Bildbeschreibung vorschlagen" fließen **Bild-Daten** erneut an die KI (wie bei „Foto auswerten" schon). Der Alternativtext selbst wird nirgends gespeichert (kein sessionStorage-Eintrag wie bei den vier Foto-Feldern) — nach Neuladen ist er weg, außer man hat ihn kopiert oder als alt-Text noch im Bildschirm. Wer ihn behalten will, kopiert ihn vor dem Neuladen. Bewusst so: nichts speichern, was die Person nicht ausdrücklich mit „Notiz merken" festhält. | |
| 3 | klein | Die 125-Zeichen-Grenze wird auf dem Server **hart** gekürzt (`slice(0, 125)`) — mitten im Wort ist möglich. Das Feld erlaubt per `maxlength` ebenfalls 125, also bleibt alles konsistent; nur der Satz kann unvollständig klingen. Der System-Prompt bittet die KI bereits, kurz zu sein; ein Nachschärfen (Satz-Ende suchen) erschien mir unnötiger Aufwand. | |

---

## Review vom 31.12.2026 — Sprechen statt tippen: Umstellung auf Browser-Erkennung

**Änderung:** Ollama Cloud bietet keine Audio-Erkennung an (Recherche mit
Doku, Modell-Listen und 404-Fehlern im Log; nur das *lokale* Ollama hätte
das 5-GB-Modell `gemma4:e2b`). Auf Wunsch der Nutzerin („Browser-Erkennung
(empfohlen)") nutzt der Knopf jetzt die **eingebaute Sprach-Erkennung des
Browsers** (`SpeechRecognition`/`webkitSpeechRecognition`, `lang='de-DE'`,
`continuous`, `interimResults`). In index.html entfallen die WAV-Helfer
(`spracheWavBytes`, `spracheZu16Bit`, `spracheRunterTakt`) und der Versand
(`spracheVersenden`); neu sind `spracheErkennungBauen` und
`spracheAbschluss`. Live-Worte in der Status-Zeile („🎙 Ich höre zu: …"),
Endtext ins erste leere Feld (`spracheZielFeld`, wie bisher), Auto-Stopp
30 s, „nur eine zugleich"-Sperre wie bisher. Firefox-Abfrage: ohne
Erkennung kommt eine Meldung statt eines Absturzes. Die 20 Datenschutz-
Sätze sagen jetzt: Browser erkennt selbst, Aufnahme geht an den Browser-
Hersteller (Google/Apple), App speichert nichts. In logik.js sind
`audioDatenUrl`/`audioPruefen` samt der 5 Tests **entfernt** (sie dienten
nur dem WAV-Versand; toter Code raus — das ist keine Test-Änderung „damit
es grün wird", sondern der Code samt seiner Prüfung ist weg).
`logik.js?v=15` gegen alte Kopien. `api/sprache.js` bleibt unangetastet
liegen (wird nicht mehr benutzt; Fall 59 prüft weiter den 401-Schutz).

**Geprüft:**

- `node --test`: **166 von 166 grün** (171 − 5 entfernte Audio-Tests; kein
  Netz, kein Datum im Spiel).
- Alle 4 Inline-Skripte `node --check`: sauber.
- Stub-Lauf (Node, erfundener Bildschirm + erfundene `SpeechRecognition`):
  10 Prüfungen — ohne Anmeldung Meldung; Start mit de-DE/continuous/
  interim und Knopf „⏹ Stopp"; Zwischen-Text live in der Status-Zeile;
  End-Text im Feld a1, Knopf zurück, Sperre frei; zweiter Lauf woanders
  abgelehnt; leerer Lauf → „nichts verstanden"; alle Felder voll → kein
  Start; Firefox-Fall → Meldung statt Absturz; Mikrofon verweigert
  (`not-allowed`) → Meldung + Knopf zurück + Sperre frei; Netz-Fehler
  (`network`) → Meldung; **keine Konsolen-Ausgabe von gesprochenem Text**
  (Zähler = 0).

### Findings

| Nr | Fund | Datei und Zeile | Schwere | Vorschlag | Entscheidung |
|----|------|-----------------|---------|-----------|--------------|
| 1 | Die Browser-Erkennung läuft nicht überall gleich: Chrome/Edge schicken die Aufnahme an Google-Dienste, Safari an Apple, Firefox kann gar nicht (Meldung). Der Datenschutz-Satz nennt das wörtlich — für die Nutzerin sichtbar an jedem Knopf. | index.html (20× Datenschutz-Satz) | Hinweis | So lassen — der Satz sagt es klartextig; falls gewünscht, später noch ein Hinweis-Text auf der Start-Seite. | |
| 2 | Beim End-Zwischenstand sammelt der Knopf nur `isFinal`-Ergebnisse. Spricht jemand und tippt sofort „⏹ Stopp", können die letzten Worte noch unterwegs sein (Zwischen-Ergebnis) und fehlen im Feld. Der Auto-Stopp hat dasselbe Rest-Risiko. | index.html (spracheAbschluss) | Hinweis | So lassen — die Meldung sagt „bitte durchlesen und ändern"; wer nachspricht, merkt es sofort. Optional später: beim Stopp auch Zwischen-Text übernehmen. | |
| 3 | `api/sprache.js` liegt unbenutzt weiter im Ordner (Vercel baut es weiter als Funktion). Schadet nicht (Türsteher, Limit, 401 bleiben prüfbar, Fall 59), ist aber toter Code, bis man ihn löscht. | api/sprache.js | Hinweis | Behalten bis zum nächsten Aufräumen; Kommentar oben im Datei-Kopf ergänzen oder Datei später löschen — Entscheidung offen. | |

**Sicherheit:** Kein Schlüssel, kein Passwort, keine E-Mail-Adresse in den
geänderten Zeilen; es geht keine Aufnahme mehr an einen App-Server;
gesprochenes läuft nie in die Konsole (Stub-Zähler = 0); nichts wird
irgendwo gespeichert. `.env` nicht angerührt, `.gitignore` unverändert.

---

## Review vom 31.12.2026 — Sprechen statt tippen, Teil 2: Browser-Logik für „🎙 Aufnehmen"

**Änderung:** Zu den 20 Knöpfen + Datenschutz-Sätzen (Teil 1, Commit fffe73c) und
`api/sprache.js` (Teil 1) kommt jetzt die Bildschirm-Logik in index.html: Klick
holt das Mikrofon (`getUserMedia`), ein Sammel-Knoten in der Audio-Umgebung
zeichnet die Ton-Proben auf, der zweite Klick (oder Auto-Stopp nach 30 s) beendet,
der Browser wandelt selbst in **WAV (16 Bit, mono, PCM, 16.000 Hz)** um (eignetliche
Helfer `spracheZu16Bit`, `spracheRunterTakt`, `spracheWavBytes`) und schickt als
Base64-JSON an `/api/sprache`; der erkannte Text landet im ersten leeren
Antwortfeld des Teils (`TEIL_FELDER`) und bleibt änderbar. `logik.js` stellt die
Helfer `audioDatenUrl`/`audioPruefen` (mit 5 neuen Tests, zusammen 171, alle grün);
`logik.js?v=14` gegen alte Kopien.

**Geprüft:**

- `node --test`: **171 von 171 grün** (kein Netz, kein Datum im Spiel).
- Alle 4 Inline-Skripte `node --check`: sauber.
- Stub-Lauf (Node, erfundener Bildschirm/Mikrofon/Netz): **ganzer Ablauf** Klick →
  Mikrofon-Frage → Proben sammeln → „Zweiter Versuch woanders abgelehnt" → Stopp →
  WAV gesendet (Kopf geprüft: RIFF, PCM Art 1, mono, 16 Bit, 16.000 Hz, ~1 s Dauer
  bei 1 s Ton) → Ausweis `Bearer …` im Kopf → Text steht im Feld a1. Zusätzlich
  Grenzen: 30 s = 1.280.082 Base64-Zeichen (unter 2 Mio), `audioPruefen` lehnt
  zu großes ab, keine Konsolen-Ausgabe von Aufnahme/Text (Zähler blieb 0).
- Alte Referenzen zu ausgetauschten Helfern entfernt (grep leer).
- DESIGN.md: neuer Abschnitt „Sprechen statt tippen" (vor „Übungs-Sperre");
  TESTS.md: Fälle 49–56.

### Findings

| Nr | Fund | Datei und Zeile | Schwere | Vorschlag | Entscheidung |
|----|------|-----------------|---------|-----------|--------------|
| 1 | Modell-Name `voxtral-mini-transcribe-3` konnte öffentlich nicht bestätigt werden (Ollama-Modelliste zeigt 31 Cloud-Modelle, keins mit Audio). Liefert der erste echte Versuch „Die Spracherkennung antwortet gerade nicht", ist vermutlich genau diese Zeile schuld — sie ist bewusst die Einzige, die man dann ändert. | api/sprache.js, Zeile 27 | Hinweis | Erst Live-Test (Fall 49); wenn nötig Modell-Zeile tauschen — die loggen nur Status, kein Inhalt. | |
| 2 | `spracheStoppen` hält seinen Zustand in `spracheStoppen.zustand` (eine Aufnahme zugleich, global). Sauber für die Hausregel „nur eine Aufnahme"; bei späteren Ideen (mehrere Teile gleichzeitig) umbauen. | index.html (spracheStoppen.zustand) | Hinweis | So lassen — die Sperre ist gewollt und greift (Stub-Test 54-Verhalten bestätigt). | |
| 3 | Die Dauer-Grenze des Servers ist 31 s, der Auto-Stopp 30 s — klickt man „Stopp" erst bei ~30,5 s (Auto-Stopp feuert zuerst), bleibt alles grün. Nur falls später manuell länger aufgenommen werden soll: beides anpassen (Server `DAUER_MAX_S`, Browser `SPRACHE_MAX_MS`). | api/sprache.js (31 s) + index.html (30 s) | Hinweis | So lassen; bewusste Luft von einer Sekunde. | |
| 4 | Ein reines Abmelden während einer laufenden Aufnahme stoppt sie nicht sofort — erst der Stopp-Klick/Auto-Stopp merkt, dass kein Ausweis mehr da ist (Meldung „Bitte melde dich an."). Kein Sicherheits-Leck: Aufnahme geht nur mit gültigem Ausweis weg, und nur an die eigene Freigabe gekoppelt. | index.html (spracheStoppen) | Hinweis | Optional später: Auf Abmelden-Hörer den Lauf stoppen. Für Version 1 unnötig. | |

**Sicherheit:** Kein Schlüssel, kein Passwort, keine E-Mail-Adresse in den
geänderten Zeilen; `OLLAMA_API_KEY` nur in `api/sprache.js` aus `process.env`;
Aufnahme und Text laufen nie in die Konsole (Stub-Zähler = 0); nichts wird
gespeichert; das GDPR-freundliche Datenschutz-Statement steht wörtlich an allen
20 Stellen.


## Review vom 28.12.2026 — Helfer-Karten unter die Aufgabe verschoben (Reihenfolge)

**Änderung:** Die Karte „Mit KI ausfüllen" (alle fünf Themen) und die Karte „Mit Foto üben (Probe)" (nur Zuschlagskalkulation) standen zwischen Ausgangssituation und Aufgabentext — die Nutzerin sah vor der eigentlichen Aufgabe nur Helfer-Blöcke („Es ist alles so unnötig und verwirrend … Ich muss erstmal wissen, was für eine Aufgabe zu lösen ist"). Beide Karten stehen jetzt **nach** der Bewertungs-Karte („✅ Antworten bewerten" mit Musterlösung) und **vor** der Notiz-Karte. Reine Verschiebung: 139 entfernt/139 hinzugefügt, maschinell verglichen — jede verschobene Zeile byte-gleich, kein Text geändert. IDs, onclick-Verweise und Kommentar-Blöcke wanderten mit.

**Geprüft:**

- Reihenfolge je Thema maschinell verifiziert (Aufgabe → Ausgangssituation → Teilaufgaben → Bewerten → KI-Ausfüllen → [Foto] → Notiz); div-Balance 313/313; sechs neu entstandene Doppel-Leerzeilen an den Nähten geglättet (Rest sind die fünf alten aus HEAD).
- 163/163 Tests grün (nur `node --test`, keine Netz-Anfragen); Stub-Lauf aller vier Script-Blöcke + logik.js ohne Fehler. Der einzige Unterschied zum Stub-Lauf von HEAD: zwei asynchrone `nurMeine is not defined`-Meldungen — Gegenprobe gegen HEAD geprüft, **treten dort identisch auf** (Stub-Umgebung, `notizAnzeigeHolen`-Zweig), kein Regressionssignal.
- Die KI-Funktionen sind von der Verschiebung unberührt: `kiAusfuellen` und `kiFelderListe` arbeiten über `getElementById`/`label[for=…]`, nicht über Block-Reihenfolge.
- DESIGN.md: Bauplan-Block 1 von „vor der ersten Aufgaben-Karte" auf „nach der Bewertungs-Karte, vor der Notiz-Karte" berichtigt; Foto-Abschnitt ergänzt. TESTS.md: neuer Fall 43 (Reihenfolge). Sicherer Inhalt nicht berührt (keine Schlüssel, keine Anfragen, kein SQL).

### Findings

| Nr | Fund | Datei und Zeile | Schwere | Vorschlag | Entscheidung |
|----|------|-----------------|---------|-----------|--------------|
| 1 | Die Verschiebung deckt zwei Wünsche der Nutzerin nur teilweise: Das „Mit KI ausfüllen"-Feld selbst (`.notiz-zeile` mit Label) ist betroffen — diktierbar ist es am Handy trotzdem nur, wenn die Tastatur erscheint, die seit fec6464 überall der Fall sein sollte. Das Vorlesen pro Feld (fec6464) steht an allen Feldern inkl. der verschobenen Karten. Beides bitte im Browser prüfen (Fälle 41–43); falls das Diktieren in Teil a)–c) weiter fehlt, ist die wahrscheinliche Ursache die Geräte-Tastatur (Gboard-Einstellung „Spracheingabe" abgeschaltet), nicht das Feld. | index.html (Felder a1–c1, alle Themen) | Hinweis | Erst Fall 42 am Handy gegenprüben; erst dann weiterer Code-Schritt. | |
| 2 | Die Karte „Mit KI prüfen" (Blöcke nach „Meine Notiz") und die Stoppuhr-/Reset-Knöpfe bleiben an ihren alten Stellen — die neue Reihenfolge ist bewusst nur: Aufgabe → Bewertung → Ausfüll-Helfer → Foto → Notiz → KI-Prüfen. Wenn die gewünschte Endreihenfolge anders ist (z. B. KI-Prüfen mit unter die Bewertung), bitte sagen. | index.html | Hinweis | So lassen, wenn die Reihenfolge so passt. | |

---

## Review vom 18.12.2026 — Nachgeholt: Doku-Commit d02b759 vom 17.12. (Dokumentation + Löschung von api/pruefen.js)

**Vorbemerkung:** Am 18.12.2026 selbst gab es keine Commits, und das Arbeitsverzeichnis ist unverändert — auf Wunsch wurde deshalb der letzte Commit von gestern (d02b759, 17.12.2026, 14:25) nachgeholt geprüft. Er enthält nur Dokumentation (SPEC.md, TESTS.md, README.md, DATEN.md, DESIGN.md) und die Löschung der alten, unbenutzten Datei `api/pruefen.js` — keinen App-Code und keine SQL-Blöcke. Mitgeprüft ist der kleine Buchhaltungs-Commit c9884a4 (Entscheide in REVIEW.md, Haken für die Fälle 24/25 in TESTS.md, Bautagebuch). Keine Anfragen ins Netz gemacht; die automatischen Tests laufen grün (123 von 123, selbst ausgeführt).

### Findings

| Nr | Fund | Datei und Zeile | Schwere | Vorschlag | Entscheidung |
|----|------|-----------------|---------|-----------|--------------|
| 1 | Widerspruch beim KI-Limit: Der Kommentar über Block 16 in der Hausregel-Datei sagt, die App „stoppt bei 20" Anfragen. Gebaut und überall sonst beschrieben sind aber 50 in 24 Stunden (so zählt es der Helfer api/ki.js, und so steht es seit diesem Commit auch in README.md und DATEN.md). Nur dieser eine Kommentar ist noch alt. | datenbank.sql, Zeile 673 | sollte | Beim nächsten SQL-Block den Kommentar auf „50 in 24 Stunden" berichtigen. Ein reiner Kommentar-Block geht auch allein: Er ändert nichts an den Tabellen und darf mehrfach ausgeführt werden. | |
| 2 | Seitenzahl noch in zwei Dokustellen: Deine Regel lautet, Verlag, Ausgabe und Seitenzahl der Formelsammlung nie zu nennen — nur die Kapitel-Angabe. Das Wort „Seitenzahl" steht aber noch in SPEC.md („Fundstelle (Kapitel, Seitenzahl)") und in der alten kleinen Entwurfsdatei spec.md („Kapitel + Seitenzahl der Formelsammlung"). Beide Zeilen sind älter als dieser Commit — beim Überholen der Dokumentation sind sie durchgerutscht. In der App selbst steht keine Seitenzahl; dort werden nur Kapitel genannt. | SPEC.md, Zeile 52; spec.md, Zeile 34 | sollte | In SPEC.md das Wort „, Seitenzahl" streichen, sodass es „Fundstelle (Kapitel)" heißt. Die Datei spec.md gehört zum Aufräum-Vorschlag aus Finding 5. | |
| 3 | Der gespeicherte Ampel-Text wird beim Laden als HTML zurückgesetzt. Geprüft: In diesen Text kann heute nichts von einer Person fließen — die Ampel-Sätze stehen fest im Code, und die Stichworte der Text-Bewertung kommen aus einer festen Liste (nur diese, nie der eigene Antworttext). Zusätzlich holt die App beim Laden nur den EIGENEN Stand (nach Kontokennung gefiltert) — wer „gefährliches HTML" speichern wollte, könnte nur sich selbst etwas zeigen. | index.html, Zeile 3897 | Hinweis | So lassen. Sollte später einmal eigener Text in den Ampel-Kasten fließen, vorher auf den Text-Weg umstellen (textContent) — so machen es die KI-Kästen und die Listen heute schon. | |
| 4 | Tippfehler „gezhält" — richtig wäre „gezählt". Die Stelle liegt nicht in diesem Commit (die Datei wurde hier nicht angefasst), ist mir beim Prüfen der Namen aber aufgefallen. | api/ki.js, Zeile 14 | kann | Bei der nächsten Berührung von api/ki.js mitkorrigieren — keine eigene Änderung wert. | |
| 5 | Alte Arbeitsdateien vom Projekt-Anfang liegen noch im Ordner und sind hochgeladen: die kleine spec.md (neben der großen SPEC.md), entwurf.html, skizzen.html, styleguide.html, mindmap.html, idee.md, plan.md und design-check.md. Sie stammen vom 2./3. Dezember und sagen teils etwas anderes als der heutige Stand (siehe Finding 2). Wer später darin sucht, liest leicht die alten Regeln. | spec.md, entwurf.html, skizzen.html, styleguide.html, mindmap.html, idee.md, plan.md, design-check.md | kann | In einem späteren Aufräum-Commit löschen oder in einen Ordner „archiv" legen — deine Entscheidung. | |

### Was gut war (zu den fünf Prüfpunkten)

- **Sicherheit:** Kein Schlüssel, kein Passwort, keine E-Mail-Adresse in den geänderten Zeilen. Der Publishable Key bleibt nur an seinen zwei bekannten, erlaubten Stellen (config.js und als Konstante oben in api/ki.js). Die gelöschte Datei habe ich zusätzlich in ihrem Vorher-Stand angesehen: Sie enthielt keinen Schlüssel, nur den Zugriff auf die Umgebungs-Variable.
- **Hausregeln:** Der neue README-Abschnitt gibt die Regeln korrekt wieder — Lesen für alle, Eintragen, Ändern und Löschen nur für die Besitzerin, und beim KI-Zähler die schärfste Regel (Ändern und Löschen für niemanden). DATEN.md und DESIGN.md sagen jetzt überall fünf Themen und nennen api/ki.js statt der alten Datei.
- **Fehlerbehandlung:** Der Commit selbst schickt keine Anfragen (nur Text-Änderungen und eine Löschung); die KI-Fragen laufen weiter über api/ki.js, wo jede Antwort auf „ok" geprüft wird und danach eine verständliche Meldung erscheint.
- **Namen und toter Code:** Es gibt keine neuen Funktionen zu benennen. Der Commit hat toten Code weggeräumt (api/pruefen.js) — keine Datei verweist mehr darauf: die App ruft nur /api/ki, der GitHub-Testlauf braucht die Datei nicht, die Dokumentation nennt sie nur noch als „gelöscht". Keine auskommentierten Code-Blöcke gefunden; die Konsole-Zeilen in api/ki.js schreiben bewusst nur Status-Codes, nie Schlüssel, Fragen oder Antworten.
- **Tests:** Kein bestehender automatischer Test wurde verändert (tests/logik.test.js in diesem Commit nicht angefasst); 123 von 123 Tests laufen grün. In TESTS.md sind nur der Stand, das Tabellen-Format und die bestandenen Haken neu — die Wenn/Dann-Texte der Fälle blieben inhaltlich gleich.

---

## Review vom 17.12.2026 — Tag 10, Etappe 3: Rechner optimaleBestellmenge (logik.js) + Seite „Material, Produktion und Absatz" in index.html (Station ⑥)

**Zwei Schritte in einem Zug** (der Rechner war schon reviewt — siehe unten —, hier kommt die Seite dazu):

1. **Rechner** (Commit 1d8053b): `optimaleBestellmenge` in logik.js — Wurzel aus (2 × Bestellkosten × Jahresbedarf ÷ (Stückpreis × Lagerhaltungssatz)), Eingaben als deutsche Zahltexte über `zuZahl`, Ergebnis auf eine Nachkomma-Stelle gerundet; NaN bei unverständlichen Eingaben, 0 % Lagerhaltungssatz und negativer Bedarf/Preis. 5 Tests zuerst rot, dann grün (zusammen 123).
2. **Seite** (dieser Commit): Der fünfte Themen-Bereich `material` in index.html — Dropdown-Eintrag, drei Reiter (Nachlesen/Formeln/Bearbeiten), Aufgabe „Schrauben-Päckchen QB 300" (erfundene Daten: Schnellbaustein GmbH, 50 € Bestellkosten, 1.800 Päckchen Bedarf, 20 € Stückpreis, 10 % Lagerhaltungssatz) mit Teilen a–d, Stoppuhr, „Mit KI ausfüllen", KI-Fragen-Knöpfe, Musterlösung, Notiz-Bereich, „Mit KI prüfen", Übungsstände-Liste. Verdrahtet in AUFGABEN (9 Felder, 20 Punkte, zielMinuten 25, eigener speicherKey), uhren, PRUEFER (vier check-Funktionen — Teil b und c nutzen den fertigen Rechner `optimaleBestellmenge`), TEIL_FELDER, KI_AUFGABE, NOTIZ_THEMEN, THEMA_NAMEN, der Themen-Liste der Ausfüll-Meldungen und der Footer-Zeile. Alle 123 Tests grün; alle 4 Skript-Blöcke und logik.js syntaxgeprüft; div/section-Balance geprüft (309/309, 15/15); alle 45 neuen IDs vorhanden, keine neuen doppelten IDs außer dem bestehenden reset-knopf-Muster (siehe Finding 3).

**Datenbank:** SQL-Block 18 in datenbank.sql (thema „material" in den Prüfungen von versuch und notiz + notiz-Eintrag-Policy; mehrfach ausführbar) — ist laut Nutzerin bereits ausgeführt („Success. No rows returned"). **TESTS.md:** Neue Fälle 24 (Bestellmenge-Teil b) und 25 (Teil c) sind dort mit Kommentar „seit 17.12.2026" beschrieben — sichtbar mit dieser Seite, Abhaken Laptop/Handy bleibt offen.

### Findings

| Nr | Fund | Datei und Zeile | Schwere | Vorschlag | Entscheidung |
|----|------|-----------------|---------|-----------|--------------|
| 1 | Die Prüfer von Teil b) und c) lesen die Zielwerte aus denselben Feldern, die die Person in Teil a) ausfüllt — trägt sie dort plausible Zahlen ein, sind die Bestellmengen automatisch „richtig" und nur das Ergebnis-Feld entscheidet. Gleiches Muster wie bei invest (Review vom 16.12., Finding 2, dort „so lassen" entschieden). | index.html, checkMaterialB/checkMaterialC | Hinweis | So lassen — konsistent mit der invest-Entscheidung; die Musterlösung zeigt die richtigen Zahlen. |so lassen |
| 2 | `checkMaterialB`/`checkMaterialC` rechnen die Nebenrechnung (Bestellungen je Jahr) selbst (Division im Skript), statt eine reine Funktion aus logik.js zu nutzen — anders als die Bestellmenge selbst. Die Division ist trivial (bedarf / menge), aber sie bricht mit dem Hausgrundsatz „rechnen gehört in logik.js" und ist deshalb nicht automatisiert getestet. | index.html, checkMaterialB (mb2), checkMaterialC (mc2) | sollte | Entweder akzeptieren (triviale Division, mit NaN/0-Schutz), oder später eine Funktion `bestellungenJeJahr(bedarf, menge)` in logik.js nachziehen — dann mit Test. | |
| 3 | Die Reset-Knopf-IDs kommen doppelt vor (Stoppuhr-Karte und Bewertungs-Karte) — `id="material-reset-knopf"` zweimal im Dokument. Das kopiert ein **bestehendes Muster**: deckung, breakeven und invest haben exakt dieselbe Verdopplung, und die ID wird nirgends per `getElementById` gelesen (der Knopf läuft über `onclick="allesZuruecksetzen('material')"`). Bestehender Schönheitsfehler, nicht neu. | index.html, Zeilen 2027/2245 | Hinweis | So lassen — konsistent mit den vier alten Themen; eine Bereinigung müsste alle fünf Themen zusammen anfassen. |so lassen |

### Was gut war

- Keine Schlüssel, Passwörter oder E-Mail-Adressen im Code; Beispieldaten erfunden (Schnellbaustein GmbH, QB 300).
- Nur vorhandene Bausteine und Tokens — keine neuen Komponenten, keine festen Farbwerte; Sperr-Karte, Stoppuhr, KI-Blöcke und Listen wie in den vier alten Themen.
- Die Rechen-Logik bleibt in logik.js (optimaleBestellmenge) — die Seite ruft sie nur auf (ein Baustein, siehe Finding 2).
- Kein bestehender Test geändert; 123/123 grün; script-Tag bleibt ?v=8 (logik.js selbst wurde in diesem Schritt nicht verändert — die ?v=8 stammt aus dem Rechner-Commit von heute).
- SQL-Block 18 mehrfach ausführbar und nur in datenbank.sql (Ausführung bleibt bei dir).
- Tag-Balance des HTML geprüft (div 309/309, section 15/15) — der neue Bereich ist vollständig geschlossen.

---
