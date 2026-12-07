# DATEN.md — Was die App dauerhaft merken muss

Heute (Version 1) merkt sich die App alles im **Browser-Speicher (localStorage)**.
Das gilt **nur für dieses eine Gerät**. Soll die App für **mehrere Leute auf
mehreren Geräten** klappen, muss all das stattdessen (oder zusätzlich) auf dem
Server liegen. Diese Datei listet, **welche Dinge** das sind, **welche Felder**
jedes Ding hat und **wer sie sehen und ändern darf**.

Alle Beispielwerte sind **erfunden**.

---

## Ding 1: Nutzende Person

Für „mehrere Leute" braucht die App einen Namen pro Person, sonst vermischen
sich die Übungsstände. (Ein echtes Login ist laut SPEC.md „später" — aber
irgendein Erkennen der Person muss dazukommen.)

Felder:

| Feld | Beispiel (erfunden) |
|---|---|
| Kennung (fest, eindeutig) | `person-4821` |
| Angezeigter Name | `Alex Baumann` |
| Ansprech-Thema (zuletzt offen) | `deckung` |
| Zuletzt geöffnet am | `2026-12-07 10:05` |

**Wer darf das sehen/ändern?** Nur **Alex selbst** (und die App für ihn).
Niemand sonst sieht, welche Themen ein anderer lernt.

---

## Ding 2: Versuch (Übungsstand für ein Thema)

Das wichtigste Ding — heute als ein Speicherblock **pro Thema** abgelegt
(`pruefungstrainer-v1-stand[-deckung|-breakeven]`). Einer Person gehört
**einer pro Thema** (ein neuer Versuch ersetzt den alten über „Alles
zurücksetzen").

Felder:

| Feld | Beispiel (erfunden, Thema Zuschlagskalkulation) |
|---|---|
| Thema | `zuschlag` |
| Antwort a) Materialzuschlag | `50 %` |
| Antwort a) Fertigungszuschlag | `120 %` |
| Antwort b) Selbstkosten gesamt | `960000` |
| Antwort c) Angebotspreis netto je Stück | `168` |
| Antwort d) Beurteilung (Text) | `Preis über Konkurrenz — Kosten senken oder Gewinn akzeptieren` |
| Ampel je Teil | a: `grün`, b: `grün`, c: `gelb`, d: `rot` |
| Punkte je Teil | a: `4`, b: `8`, c: `3`, d: `1` |
| Gesamtergebnis | `16 von 20 Punkten` |
| Stoppuhr: Sekunden | `1487` (24 min 47 s) |
| Stoppuhr: läuft gerade? | `nein` |
| Zuletzt geändert am | `2026-12-07 10:02` |

**Wer darf das sehen/ändern?** Nur **Alex selbst**, auf allen seinen Geräten.
Das ist Lern-Privatdiplom-Arbeit — kein anderer Lernender sieht sie. Die App
selbst ändert es nur durch Eingaben, „Auswerten" und „Alles zurücksetzen".

*Hinweis: Die KI-Bewertungen aus den „🤖 KI prüft"-Knöpfen werden heute **nicht**
gespeichert — nach einem Neuladen sind sie weg. Solle das Ding „Versuch" auf
den Server wandern, gehören sie mit dazu (Feld: Text der KI-Bewertung je Teil).*

*Seit die App mit Supabase verbunden ist (7. Dezember 2026): Weil die Hausregeln
das **Ändern** verbieten, wird jeder Stand als **neue Zeile** in `versuch`
eingetragen (Geschichte) — die App liest immer die **neueste** Zeile zum Thema.
Der ganze Stand (alle Feldeinträge, Ampeln mit Begründungstexten, Uhr,
KI-Ergebnisse) steckt dazu in der Spalte `stand` (JSON). Alte Zeilen bleiben
dabei unberührt — „Alles zurücksetzen" legt eine leere neue Zeile an.*

---

## Ding 3: Ansicht-Einstellungen

Kleine Komfort-Sachen, heute ebenfalls im Gerät:

| Feld | Beispiel (erfunden) |
|---|---|
| Hell/Dunkel | `dunkel` (oder leer = dem Gerät folgen) |
| Ausgewähltes Thema im Dropdown | `Deckungsbeitrag` |
| Ausgewählter Reiter | `Formeln` |

**Wer darf das sehen/ändern?** Nur **Alex selbst**. Es ist keine Prüfungs- oder
Lerninfo — nur Bequemlichkeit. Ändern darf sie nur Alex (über die Knöpfe der
App).

---

## Ding 4: Aufgaben mit Musterlösungen (App-Inhalt)

Nicht von Nutzern gemacht, aber der App bekannt: die drei Themen mit
Erklärtext, Formeln und Fundstellen, Aufgabe und Anlage, Musterlösungen und
Prüf-Schlüsseln (was gilt als „richtig"?). Diese liegen heute teils im HTML,
teils beim Server-Teil (`api/pruefen.js`).

Felder (je Thema): Erklärtext, Formelliste mit Fundstelle, Ausgangssituation,
Anlagetabelle, Teilaufgaben a–d, Musterlösung je Teil, Schlüsselwörter bzw.
Zahl-Werte mit Toleranz je Teil, Bearbeitungszeit, Gesamtpunktzahl.

**Wer darf das sehen/ändern?**
- **Sehen:** alle, die die App öffnen — der Aufgaben- und Erklärtext-Teil ist
  öffentlich.
- **Ändern:** nur du (die Entwicklerin). Lernende dürfen das **nie** ändern,
  und die Musterlösungen/Schlüssel bleiben auf dem **Server** — sie wandern
  erst nach „Auswerten" als Anzeige in den Browser, nie als Datei.

---

## Ding 5: Geheimnisse (API-Zugangsschlüssel)

Für die KI-Bewertung braucht der Server-Teil einen Schlüssel (heute für Ollama
Cloud). Das ist Daten, die **niemals dauerhaft mitgespeichert** werden außer in
`.env`:

**Wer darf das sehen/ändern?** Nur du. Weder die App im Browser, noch das Git-
Repository, noch die Datenbank dürfen den Schlüssel je enthalten ( `.env` ist
ignoriert — das haben wir geprüft).

---

## Ding 6: Notiz zur Aufgabe (seit 7. Dezember 2026)

Die lernende Person kann zu jeder der drei Aufgaben eine eigene, mehrzeilige
Notiz festhalten (zum Beispiel „Zuschlagssätze nochmal üben"). Geschrieben
wird sie im Notizfeld am Ende des Bearbeiten-Reiters, gemerkt wird sie nur
mit dem Knopf **„Notiz merken"** — beim bloßen Tippen wird nichts mitgespeichert.

Jede gemerkte Notiz ist ein **eigener Eintrag mit Datum** (eine Zeile in der
neuen Tabelle `notiz` — `datenbank.sql` Block 10). Die Liste unter der
Aufgabe zeigt die zuletzt gemerkten Notizen (neueste oben, 10 St.); der
neueste Eintrag steht zugleich im Notizfeld, wenn die App neu geöffnet wird.

Felder:

| Feld | Beispiel (erfunden, Thema Zuschlagskalkulation) |
|---|---|
| Person-Kennung | `person-4821` |
| Thema | `zuschlag` |
| Notiz-Text | `Zuschlagssätze nochmal üben` |
| Gemerkt am | `2026-12-07 11:30` |

**Wer darf das sehen/ändern?**
- **Sehen:** dieselben Hausregeln wie bei Versuch — in der Datenbank
  darf heute jeder lesen; in der App sieht eine Person die Notizen zur
  eigenen Person-Kennung.
- **Ändern/Löschen:** niemand (auch die App nicht). Eine korrigierte Notiz
  ist einfach ein neuer Eintrag — die alte bleibt in der Geschichte.

---

## Ding 7: Erledigt-Haken zu einer Notiz (seit 7. Dezember 2026)

Eine gemerkte Notiz kann als **erledigt abgehakt** werden (Knopf „✓ erledigt"
an jedem Listen-Eintrag). Weil die Hausregeln das Ändern von Zeilen
verbieten, ist der Haken **keine Änderung der Notiz**, sondern ein eigener
Eintrag in der neuen Tabelle `notiz_erledigt` (`datenbank.sql` Block 11) —
genau einer pro Häkchen. Ein Haken bleibt für immer (Ändern oder Löschen
gibt es auch hier nicht); die Notiz selbst und ihre Geschichte bleiben
unberührt.

Felder:

| Feld | Beispiel (erfunden) |
|---|---|
| Person-Kennung | `person-4821` |
| Notiz-Nummer (welche Notiz) | `3` |
| Gehakt am | `2026-12-08 09:15` |

**Wer darf das sehen/ändern?**
- **Sehen:** dieselben Hausregeln wie bei Notiz und Versuch.
- **Ändern/Löschen:** niemand. Ein versehentlicher Haken bleibt — das ist
  mit der Hausregel (kein Ändern, kein Löschen) heute so gewollt.

---

## Wer die Daten bei der KI-Bewertung sonst noch sieht

Beim „🤖 KI prüft"-Knopf schickt der Server-Teil die getippte Antwort plus
Musterlösung an den KI-Dienst (Ollama Cloud). Diese eine Antwort wandert also
kurz zu einem fremden Dienst — mit erfundenen Übungszahlen ist das harmlos,
aber es gehört hier hin, damit es später bei echten Antworten bedacht wird.

---

## Hausregeln für die Datenbank (Stand: 7. Dezember 2026)

Für die Tabellen in `datenbank.sql` (Supabase) gilt **heute** dieser eine Satz
Regeln für die Rollen `anon` und `authenticated` („alle"):

| Aktion | Regel |
|---|---|
| Lesen | alle |
| Eintragen | alle |
| Ändern | niemand |
| Löschen | niemand |

Es gibt also zu jeder erlaubten Aktion genau eine Policy, danach `revoke all`
und `grant` nur für Lesen und Eintragen. Für Ändern und Löschen existieren
weder Policy noch Recht — auch die App darf heute nichts überschreiben.
Später (mit Login) wird das schärfer: dann darf eine Person nur die eigenen
Zeilen lesen und ändern.

Diese Hausregeln sind in `datenbank.sql` umgesetzt (Stand: 7. Dezember 2026):
pro Tabelle zuerst `revoke all` für `anon` und `authenticated`, dann `grant`
nur für Lesen (select) und Eintragen (insert — dazu USAGE auf dem Nummern-Zähler
der id-Spalte), und je eine Lesen- und eine Eintragen-Policy für beide Rollen.
Für Ändern und Löschen gibt es dort weder Policy noch Recht. Die Tabellen sind
die zwei wichtigsten Dinge aus dieser Datei: Ding 1 (Nutzende Person → Tabelle
`person`) und Ding 2 (Versuch → Tabelle `versuch`). Seit 7. Dezember 2026
gehören auch die Tabelle `notiz` dazu (Ding 6 — Notiz zur Aufgabe) und —
ebenfalls seit 7. Dezember 2026 — die Tabelle `notiz_erledigt` (Ding 7 —
Erledigt-Haken zu einer Notiz), jeweils mit denselben Regeln und demselben
Aufbau.
