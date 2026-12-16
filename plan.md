# plan.md — Landkarte für Tag 10: Bauen mit Netz (16.12.2026)

Der alte Punkt in dieser Datei („Stand aller drei Themen bleibt erhalten",
6.12.2026) ist längst fertig — er liegt im Git-Verlauf. Hier liegt jetzt
die Landkarte für heute.

**Die Karte von heute:** Etappe 2 und 3 ausbauen — die zwei Themen, die
nach dem Rechnungswesen kommen. Jeder Schritt durchläuft denselben
Kreislauf:

    1. Test zuerst    — der Fall steht in TESTS.md, der Test ist rot
    2. Bauen          — ich baue nur diesen Schritt
    3. Grün und live — alle Tests grün, Commit, hochladen, Rauchtest
    ↺ und dann der nächste Schritt

**Hochladen geht nur mit deinem Ja.** An den Knackpunkten ④ und ⑦ frage
ich dich vorher.

## Die Landkarte

START — Tag 9 ist fertig (14.12.2026): 109 Tests grün, alles live.
   │
   ①  Die Barwert-Rechnung in logik.js (Etappe 2)         ✅ fertig
   │    Test zuerst: 4 Fälle waren rot, dann gebaut.
   │    Noch offen: dein Entscheid im Review, Commit mit ④ zusammen.
   │
   ②  Die Kapitalwert-Rechnung in logik.js                ✅ fertig
   │    Fall 23 und 5 Tests waren zuerst rot, dann gebaut.
   │    Alle 118 Tests grün. Review und Commit mit ④ zusammen.
   ▼
   ③  Die Seite „Finanzierung und Investition“            ✅ fertig
   │    Eintrag im Dropdown, drei Reiter, Aufgabe a–d mit Feldern
   │    und Prüfern — die Fälle 22 und 23 werden damit sichtbar.
   │    SQL-Block 17 (thema „invest“) liegt in datenbank.sql bereit —
   │    Ausführung nur durch dich im SQL-Editor, sonst kein Speichern.
   ▼  ← DU BIST HIER
   ④  Grün und live — Etappe 2                            ❗ ich frage dich
   │    Commit, hochladen, Rauchtest, Fall 22 und 23 am Laptop abhaken.
   ▼
   ⑤  Die Rechnung zur Bestellmenge in logik.js (Etappe 3) ⬜ offen
   │    Mein Vorschlag: die optimale Bestellmenge. Test zuerst rot.
   ▼
   ⑥  Die Seite „Material, Produktion und Absatz“          ⬜ offen
   │    Wie ③ — ein neuer Fall in TESTS.md.
   ▼
   ⑦  Grün und live — Etappe 3                             ❗ ich frage dich
   │    Commit, hochladen, Rauchtest, neuer Fall am Laptop abgehakt.
   ▼
ZIEL — Beide neuen Themen stehen im Dropdown. Alle Tests laufen grün,
       die neuen Fälle in TESTS.md sind abgehakt, das Bautagebuch
       für Tag 10 ist fertig geschrieben.

**Wenn die Zeit nicht reicht** (die Karte sagt: ca. 2 Stunden):
dann werden ① bis ④ zu Ende geführt — Etappe 2 zuerst. Die Stationen
⑤ bis ⑦ rutschen auf den nächsten Tag.

**Nebenbei offen von Tag 9:** Fall 21 auch auf dem Handy abhaken, wenn
die App gerade ohnehin geprüft wird.
