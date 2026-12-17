# Bautagebuch — Prüfungstrainer IHK

Mein täglicher Stand: Was ist neu, was ist live, wo hänge ich.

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

## Tag 10 · Bauen mit Netz · Prüfungstrainer IHK (16.12. und 17.12.2026)

Live-Adresse: https://pruefungstrainer-ihk.vercel.app
GitHub: https://github.com/amina79-droid/pruefungstrainer-ihk
Hausregeln: Lesen: alle · Eintragen: nur Angemeldete · Ändern: nur der Besitzer · Löschen: nur der Besitzer

Gebaut: Heute (16.12.2026 und 17.12.2026) habe ich den Kreislauf „Test zuerst · grün · live“ zwei Mal komplett durchlaufen — erst für das neue Thema **Finanzierung und Investition**, dann für **Material, Produktion und Absatz**. Der jeweils erste Test war zuerst rot (die Rechner fehlten), dann habe ich `barwert` und `kapitalwert` sowie `optimaleBestellmenge` in logik.js gebaut — alle mit deutschem Zahlenformat wie überall. Danach kamen die beiden neuen Seiten in der App: Eintrag im Dropdown, drei Reiter, je eine Aufgabe mit erfundenen Daten („Abpackmaschine Paketa 5“, „Schrauben-Päckchen QB 300“ der Schnellbaustein GmbH) mit den Teilen a–d, Stoppuhr, „Mit KI ausfüllen“, KI-Fragen-Knöpfe, Musterlösung, Notiz-Bereich, „Mit KI prüfen“ und Übungsstände-Liste. Die Prüfer rechnen die Zielwerte mit den Rechnern aus logik.js aus. Für beide Themen habe ich je einen SQL-Block vorbereitet (17 für „invest“, 18 für „material“ — mehrfach ausführbar), und du hast beide im SQL-Editor ausgeführt. Zuletzt der Sichttest über die Live-Adresse: Die Finanzierungs-Seite passt, die Material-Seite passt.

Fehler mit Test zuerst repariert: 0 (diesmal war jeder rote Test ein fehlender Rechner, kein Fehler in alter Logik)
Automatische Tests: 123 grün (node --test)
Testplan TESTS.md: Fälle 22 bis 25 neu · Fälle 22, 23, 24 und 25 auf dem Laptop ✓ und auf dem Handy ✓ · Fall 21 weiter nur auf dem Laptop
Code Review: REVIEW.md, jeder Fund entschieden ✓ (ein „sollte“-Hinweis bleibt offen: die kleine Division „Bestellungen je Jahr“ könnte später als eigene Funktion in logik.js mit Test nachkommen — kein Fehler)
SQL-Blöcke ausgeführt: 17 (invest) ✓ · 18 (material) ✓
Sichttest Live-Adresse: bestanden ✓ (beide neuen Seiten)

Hier hänge ich: nirgends — nur Fall 21 fehlt noch auf dem Handy.
