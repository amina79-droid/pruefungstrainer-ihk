# Design-Check für index.html (aus UI-Designer-Sicht)

Datum: 3. Dezember 2026 — die 5 größten Probleme beim Aussehen und bei der Bedienung.

---

## 1. Wichtiges zuerst — der Button „Antworten bewerten" liegt ganz unten

Der wichtigste Knopf der App steht am Ende einer sehr langen Seite, hinter allen
Teilaufgaben a)–d), den Taschenrechner-Buttons und den Lösungswegen. Wer nur
Teilaufgabe a) ausprobieren will, muss weit nach unten scrollen, um eine Rückmeldung
zu bekommen. Auch das Gesamtergebnis (Punkte) sieht man nur dort und muss wieder
hochscrollen, um an den Antworten etwas zu verbessern.

**Besser:** Es gibt einen „Bewerten"-Button (oder pro Teilaufgabe ein „Prüfen") direkt
dort, wo man gerade arbeitet, oder den Bewertungs-Button am Ende oben fixieren.

---

## 2. Luft lassen — die Seite ist eine dichte Text-Wand

Die Begriffsliste in „Nachlesen" (dl mit 9 Einträgen), die Anlage-1-Tabelle, die
Musterlösungstabelle (15 Zeilen) und die Formelseite stehen ohne sichtbare Pausen
untereinander. Tabellenzellen haben nur 0,45 rem Innenabstand, die Karten folgen direkt
aufeinander. Alles ist wichtig, aber nichts bekommt Raum zum Atmen — beim Lesen
verliert man schnell die Orientierung, wo ein Block endet und der nächste beginnt.

**Besser:** Mehr Innenabstand in Tabellen, größere Abstände zwischen den Karten,
die Begriffsliste in kleinere Gruppen (z. B. „Material", „Fertigung", „Ergebnis") aufteilen.

---

## 3. Lesbar — das Kalkulationsschema in „Nachlesen" zerfällt

Im Block „So läuft die Rechnung ab (Grobbild)" sind die Rechenwege mit vielen
Leerzeichen und Absätzen eingerückt — aber normaler Fließtext in HTML **schließt
mehrere Leerzeichen zusammen**. Auf der Seite kleben dadurch „Materialeinzelkosten +
Materialgemeinkosten = Fertigungsmaterialkosten" und die nächste Zeile in einem
unlesbaren Riesen-Absatz; die geplante Spaltenform passt nicht mehr.

**Besser:** Das Schema als `<pre>`-Block (behält Leerzeichen und Zeilenumbrüche) oder
als kleine Tabelle aufbauen.

---

## 4. Einheitlich — Buttons und Eingabefelder sind uneinheitlich gestylt

- Die Textfelder für Zahlen sind auf max. 420 px begrenzt, das Textfeld für Aufgabenteil d)
  läuft aber über die volle Breite — zwei verschiedene Feldbreiten ohne Grund.
- Es gibt blaue Haupt-Buttons, graue „Zweit"-Buttons und die Taschenrechner-Umschalte-
  Buttons — die sehen aus wie alle anderen Zweit-Buttons, tun aber etwas ganz anderes
  (ein- und ausklappen). Man kann sie nicht von „Zurücksetzen" oder „Musterlösung
  anzeigen" unterscheiden.
- Dazu einzelne Inline-Styles (`style="margin-top:.6rem;"`, `style="margin-top:0;"`),
  die die zentralen CSS-Regeln umgehen.

**Besser:** Eine feste Feldbreite für alle Antwortfelder und einen eigenen, klar
unterscheidbaren Stil für Aufklapp-Buttons (z. B. mit Pfeil ▸/▾).

---

## 5. Daumen-tauglich — Rechner-Tasten knapp unter der Empfehlung

Die Taschenrechner-Tasten sind circa 42 px hoch — die übliche Empfehlung für
Finger-Ziele ist mindestens 44–48 px. Gleichzeitig liegen die winzigen Tasten √, x²,
1/x und ± direkt über C und ⌫: Wer schnell tippt, rutscht leicht auf die falsche Taste
und löscht aus Versehen die ganze Eingabe. Die Tasten haben auch keinen gedrückten
Zustand, man sieht beim Tippen auf dem Handy nicht, was man grade getroffen hat.

**Besser:** Tasten mindestens 48 px hoch machen, einen größeren Abstand zwischen den
wissenschaftlichen Tasten und C/⌫ einbauen, und einen sichtbaren Druck-Zustand
(:active) ergänzen.
