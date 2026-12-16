# Bautagebuch — Prüfungstrainer IHK

Mein täglicher Stand: Was ist neu, was ist live, wo hänge ich.

## Tag 10 · Bauen mit Netz · Prüfungstrainer IHK (16.12.2026) — in Arbeit

Live-Adresse: https://pruefungstrainer-ihk.vercel.app
GitHub: https://github.com/amina79-droid/pruefungstrainer-ihk
Hausregeln: Lesen: alle · Eintragen: nur Angemeldete · Ändern: nur der Besitzer · Löschen: nur der Besitzer

Gebaut (Stationen ①–③, noch nicht hochgeladen): Zuerst die zwei Rechner in logik.js — Test zuerst, 9 Tests waren rot, dann gebaut (`barwert` zinst eine Zahlung auf heute ab, `kapitalwert` zieht die Anfangs-Auszahlung von der Summe der Barwerte ab; 118 Tests grün). Danach die neue Seite „Finanzierung und Investition": Eintrag im Dropdown, drei Reiter, Aufgabe „Abpackmaschine Paketa 5" (erfundene Daten) mit den Teilen a–d, Stoppuhr, „Mit KI ausfüllen", KI-Fragen-Knöpfe, Musterlösung, Notiz-Bereich, „Mit KI prüfen" und Übungsstände-Liste. Die Prüfer rechnen die Zielwerte mit `barwert`/`kapitalwert` aus logik.js aus — Review-Hinweis 1 von Station ① ist damit auf der Seite umgesetzt (Zins wird vorher per Feldprüfung gesichert).

Wichtig für das Live-Gehen (Station ④): SQL-Block 17 in datenbank.sql ist vorbereitet (das Thema „invest" in den Prüfungen der Tabellen versuch und notiz, mehrfach ausführbar) — du führst ihn selbst im SQL-Editor aus, sonst kann die neue Seite nicht speichern.

Offen: dein Entscheid im Review (REVIEW.md, zwei Funde), Station ④ (Commit + Hochladen nur mit deinem Ja), dann Etappe 3 (⑤–⑦). Nebenbei: Fall 21 auf dem Handy.

## Tag 7 · Anmeldung · Prüfungstrainer IHK (8.12.2026)

Live-Adresse: https://pruefungstrainer-ihk.vercel.app
GitHub: https://github.com/amina79-droid/pruefungstrainer-ihk
Hausregeln: Lesen: alle · Eintragen: nur Angemeldete · Ändern: nur der Besitzer · Löschen: nur der Besitzer

Gebaut: Heute (8.12.2026) gebaut: Ich habe in der App den Knopf „Passwort vergessen?" ergänzt (per E-Mail-Link neues Passwort setzen) und das Lesen auf die Kontokennung umgestellt, sodass Übungsnotizen, Zähler und "Erledigt-Haken" auf allen Geräten demselben Konto folgen und ein Haken nur an der eigenen Notiz erlaubt ist. Dazu kam der neue README-Abschnitt „Anmeldung und Datenschutz", eine saubere Geheimnisse-Prüfung und der Upload zu GitHub — alles ist sicher und bereits online.

Zwei-Personen-Test: ✓ · Passwort vergessen: ✓ · Security Advisor ohne Errors: ✓
Nur meine: live ✓
Anzeigename statt E-Mail: live ✓

Eigene Verbesserung:
1. Lesen über das Konto: Wer angemeldet ist, bekommt Übungsstand, Lern-Zähler und Haken nach der Kontokennung — der Stand folgt damit auch aufs andere Gerät.
2. Sicherer Haken: „✓ erledigt" erscheint nur noch an eigenen Notizen, und die Datenbank-Hausregel (Block 15) verbietet fremde Haken zusätzlich — so kann niemand mehr die Notiz eines anderen Kontos abhaken.
3. Datenschutz-Hinweis: Die Anmelde-Leiste erklärt jetzt in ganzen Sätzen, was gespeichert wird und dass niemand außer dir die E-Mail-Adresse sieht. (live ✓)

README Anmeldung und Datenschutz: ✓ · Leck-Check: ✓

Hier hänge ich: nirgends

## Tag 9 · Testen · Prüfungstrainer IHK (14.12.2026)

Live-Adresse: https://pruefungstrainer-ihk.vercel.app
GitHub: https://github.com/amina79-droid/pruefungstrainer-ihk
Hausregeln: Lesen: alle · Eintragen: nur Angemeldete · Ändern: nur der Besitzer · Löschen: nur der Besitzer

Gebaut: Heute (14.12.2026) habe ich die App gegen Fehler geschützt und das Testen eingerichtet. Fehlermeldungen zeigen jetzt freundliche Sätze ohne technische Details, und die Listen zeigen die neuesten Einträge zuerst sowie wirklich nur meine eigenen. Der Test für ein unmögliches Datum (31.04.) war zuerst rot und deckte damit einen echten Fehler auf, den ich repariert habe. Im README steht der neue Abschnitt „So testest du die App", und auf GitHub läuft bei jedem Hochladen automatisch „node --test". Zuletzt werden gute Antworten der KI im Übungsstand gespeichert: Nach dem Neuladen stehen sie noch da und lassen sich mit einem Kopier-Knopf zurück in die Übung holen.

Fehler mit Test zuerst repariert: 1 (unmögliches Datum 31.04., am 14.12.2026)
Automatische Tests: 109 grün (node --test)
Testplan TESTS.md: Fälle 18 bis 21 neu · Fall 21 auf dem Laptop ✓
Code Review: REVIEW.md, jeder Fund entschieden ✓
Prüfprogramm Hausregeln: Alles richtig ✓
Drei Grenzfälle mehr: live ✓
Fehler freundlich: live ✓
Eigene Prüfung: Die Liste ist nach Datum sortiert. „Nur meine" zeigt wirklich nur meine. (live ✓)
README So testest du die App: ✓ · Leck-Check: ✓

Hier hänge ich: nirgends — nur Fall 21 fehlt noch auf dem Handy.

## Tag 10 · Bauen mit Netz · Prüfungstrainer IHK (16.12.2026)

Live-Adresse: https://pruefungstrainer-ihk.vercel.app
GitHub: https://github.com/amina79-droid/pruefungstrainer-ihk
Hausregeln: Lesen: alle · Eintragen: nur Angemeldete · Ändern: nur der Besitzer · Löschen: nur der Besitzer

Gebaut: Heute (16.12.2026) habe ich den Kreislauf „Test zuerst · grün · live“ für das neue Thema Finanzierung und Investition (Etappe 2) angefangen: Der erste Test für die Barwert-Rechnung war zuerst rot (die Funktion fehlte), dann habe ich `barwert` in logik.js gebaut — sie zinst eine Zahlung aus der Zukunft auf heute ab, mit deutschem Zahlenformat wie überall. Zusammen 113 Tests, alle grün. Die Seite dazu in der App kommt im nächsten Schritt des Kreislaufs.

Automatische Tests: 113 grün (node --test)
Testplan TESTS.md: Fall 22 neu (Laptop und Handy noch offen)

Hier hänge ich: Fall 22 — die Barwert-Seite ist noch nicht gebaut.
