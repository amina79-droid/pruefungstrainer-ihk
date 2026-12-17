# REVIEW.md — Code-Reviews

Neue Reviews kommen oben in die Datei. Die Spalte Entscheidung bleibt leer und wird von der Nutzerin gefüllt.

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
