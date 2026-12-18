# DATEN.md — Was die App dauerhaft merken muss

Seit dem **7. Dezember 2026** lagern die Daten am **Server bei Supabase**:
Angemeldete Personen lesen ihre Dinge über die **Kontokennung** (`user_id`),
ohne Anmeldung über die Geräte-Kennung (`person_kennung`) wie bisher. Nur die
**Ansicht-Einstellungen (Ding 3)** bleiben im Browser-Speicher — sie betreffen
nur dieses eine Gerät. Diese Datei listet, **welche Dinge** der Server merkt,
**welche Felder** jedes Ding hat und **wer sie sehen und ändern darf** (die
Hausregeln stehen als Blöcke in `datenbank.sql`).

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

*Hinweis (seit 14. Dezember 2026 erledigt): Die KI-Bewertungen aus den
„🤖 KI fragen"-Knöpfen gehören jetzt **mit** zum Übungsstand — im Teil „ki"
des JSON in der Spalte `stand`. Gespeichert werden nur fertige, gelungene
Antworten; „Die KI denkt …"-Hinweise und Fehler-Meldungen werden nie
gemerkt. Nach „Alles zurücksetzen" sind sie mit weg. Das gilt seit dem
17. Dezember 2026 (Tag 10) in **allen fünf Themen**, also auch in
„Finanzierung und Investition" und „Material, Produktion und Absatz".*

*Seit die App mit Supabase verbunden ist (7. Dezember 2026): Weil die Hausregeln
das **Ändern** verbieten, wird jeder Stand als **neue Zeile** in `versuch`
eingetragen (Geschichte) — die App liest immer die **neueste** Zeile zum Thema.
Der ganze Stand (alle Feldeinträge, Ampeln mit Begründungstexten, Uhr,
KI-Ergebnisse) steckt dazu in der Spalte `stand` (JSON). Alte Zeilen bleiben
dabei unberührt — „Alles zurücksetzen" legt eine leere neue Zeile an.*

*Neu seit 18. Dezember 2026 (Datei `trigger.sql`, selbst im SQL Editor
auszuführen): Die Tabelle `versuch` bekommt die zusätzliche Spalte
`geaendert_am` (`timestamptz`, Voreinstellung `now()` — beim Eintragen steht
darin von selbst der Zeitpunkt). Dazu ein **Trigger**, der bei jedem Ändern
(`update`) einer Zeile diese Spalte automatisch auf den jetzigen Zeitpunkt
setzt. Die Spalte steht bewusst **nicht** im Ändern-Recht der App-Rolle
(Block 13 in `datenbank.sql` gibt `update` nur auf die Datenspalten) —
geschrieben wird sie einzig vom Trigger, niemand kann sie auf einen falschen
Wert setzen. Die Trigger-Funktion läuft ohne `security definer` und mit
`set search_path = ''` (Supabase-Empfehlung für sichere Trigger-Funktionen).*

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

Nicht von Nutzern gemacht, aber der App bekannt: die fünf Themen mit
Erklärtext, Formeln und Fundstellen, Aufgabe und Anlage, Musterlösungen und
Prüf-Schlüsseln (was gilt als „richtig"?). Diese liegen heute im HTML (die
Prüf-Schlüssel stecken in der App-Logik); die KI-Rückmeldungen laufen über den
Server-Teil `api/ki.js`, der Musterlösungen nie braucht.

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

Die lernende Person kann zu jeder der fünf Aufgaben eine eigene, mehrzeilige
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
- **Ändern/Löschen:** nach den neuen Hausregeln (8. Dezember 2026, siehe
  unten) darf der Besitzer das — die App macht es bewusst nicht: Eine
  korrigierte Notiz ist einfach ein neuer Eintrag — die alte bleibt in
  der Geschichte.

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
- **Ändern/Löschen:** nach den neuen Hausregeln (8. Dezember 2026, siehe
  unten) darf der Besitzer das — die App macht es bewusst nicht: Ein
  versehentlicher Haken bleibt.

---

## Ding 8: Anzeigename (seit 8. Dezember 2026)

Jede angemeldete Person kann sich einen **Anzeigenamen** geben. Die App zeigt
**nie E-Mail-Adressen an** — in den Listen steht bei jedem Eintrag der
Anzeigename der Besitzerin, daneben tragen eigene Einträge wie bisher das
Zeichen „von dir". Die Anmelde-Leiste zeigt den eigenen Anzeigenamen und hat
den Knopf „Name ändern"; wer noch keinen Namen hat, wird dort danach gefragt.
Gibt es zu einem Eintrag keine Besitzerin (vor der Anmeldung eingetragen),
zeigt die Liste „Gast"; hat die Besitzerin noch keinen Namen, „ohne Namen".

Eintrag in der neuen Tabelle `profile` (`datenbank.sql` Block 14) — **maximal
eine Zeile pro Konto**, weil `id` der Primärschlüssel und selbst die
Kontokennung ist (aus `auth.uid()`); wird ein Konto gelöscht, verschwindet
auch sein Profil.

Felder:

| Feld | Beispiel (erfunden) |
|---|---|
| Kontokennung (`id` = `user_id` des Kontos) | `9f1c…` (eine lange Zeichenfolge) |
| Anzeigename (nicht leer, höchstens 30 Zeichen) | `Alex B.` |

**Wer darf das sehen/ändern?**
- **Sehen:** alle (denn die Listen zeigen die Namen neben Einträgen, die
  alle lesen dürfen).
- **Anlegen und Ändern:** nur der Besitzer — die Datenbank prüft
  `(select auth.uid()) = id`, beim Ändern ist auch nur die Spalte
  `anzeigename` freigegeben. Die App ändert den Namen nur auf Knopfdruck
  in der Anmelde-Leiste.
- **Löschen:** niemand (kein `grant`, keine Policy).

---

## Ding 9: KI-Nutzungs-Zähler (seit 9. Dezember 2026)

Die KI-Bewertung („🤖 KI prüft") ist auf **50 Anfragen in 24 Stunden** pro
Person begrenzt. Um das zu zählen, trägt die App bei **jeder** KI-Anfrage
eine Zeile in der Tabelle `ki_nutzung` (`datenbank.sql` Block 16) ein —
auf den Knopfdruck selbst, ohne dass dafür etwas ausgefüllt werden muss.
Daraus zählt die App die Zeilen des eigenen Kontos der letzten 24 Stunden;
sind es schon 50, bleibt der Knopf ausgeschaltet, bis die ältesten Zeilen
aus dem Zeitfenster fallen. Die Zeilen selbst werden **nicht** zurück-
gesetzt — gezählt wird nur innerhalb des Zeitfensters.

Felder:

| Feld | Beispiel (erfunden) |
|---|---|
| Kontokennung (`user_id` = `user_id` des Kontos) | `9f1c…` (eine lange Zeichenfolge) |
| Erstellt am (die KI-Anfrage) | `2026-12-09 14:20` |

**Wer darf das sehen/ändern?**
- **Sehen und Eintragen:** nur der Besitzer — die Datenbank prüft bei
  beidem `(select auth.uid()) = user_id`. Die App fragt nur die eigenen
  Zeilen nach; was ein anderer lernt und wie oft die KI für ihn prüft,
  sieht niemand.
- **Ändern und Löschen:** niemand (kein `grant`, keine Policy), auch der
  Besitzer nicht — sonst könnte man sein eigenes Limit zurücksetzen.

---

## Wer die Daten bei der KI-Bewertung sonst noch sieht

Beim „🤖 KI prüft"-Knopf schickt der Server-Teil die getippte Antwort plus
Musterlösung an den KI-Dienst (Ollama Cloud). Diese eine Antwort wandert also
kurz zu einem fremden Dienst — mit erfundenen Übungszahlen ist das harmlos,
aber es gehört hier hin, damit es später bei echten Antworten bedacht wird.

---

## Hausregeln für die Datenbank (Stand: 8. Dezember 2026)

Seit der Anmeldung mit **Supabase Auth** (8. Dezember 2026) gehört jede Zeile
einer angemeldeten Person: In der neuen Spalte `user_id` steht die Kennung des
Kontos, zu dem die Zeile gehört. **Besitzer** heißt in diesem Abschnitt immer:
genau diese Person.

Für die Tabellen in `datenbank.sql` (Supabase — `person`, `versuch`, `notiz`,
`notiz_erledigt`, `profile`) gilt **heute** dieser eine Satz Regeln:

| Aktion | Regel |
|---|---|
| Lesen | alle (Rollen `anon` und `authenticated`) |
| Eintragen | nur Angemeldete (Rolle `authenticated`) |
| Ändern | nur der Besitzer (`authenticated` und eigene `user_id`) |
| Löschen | nur der Besitzer (`authenticated` und eigene `user_id`) |

**Ausnahme `profile` (Block 14):** Bei dieser Tabelle ist die Kontokennung
nicht die Spalte `user_id`, sondern der Primärschlüssel `id` selbst — und
es gilt eine eigene Hausregel: **Anlegen und Ändern nur der Besitzer**
(`(select auth.uid()) = id`, mit `with check`), **Löschen = niemand**
(kein `grant`, keine Policy). Lesen gilt wie bei den Einträgen: alle.

**Ausnahme `ki_nutzung` (Block 16):** Bei dem Zähler für die KI-Anfragen
gilt eine **eigene, schärfere** Hausregel: **Lesen und Eintragen nur der
Besitzer** (`(select auth.uid()) = user_id` bzw. `user_id is not distinct
from (select auth.uid())`), **Ändern und Löschen = niemand** (kein
`grant`, keine Policy) — sonst könnte man sein Limit von 50 in 24 Stunden
zurücksetzen. Die Rolle `anon` bekommt bei dieser Tabelle gar nichts.

**Schärfer seit Block 15 (8. Dezember 2026):** Beim Eintragen eines
Erledigt-Hakens in `notiz_erledigt` muss die abgehakte Notiz **demselben
Konto gehören** wie der Haken selbst (`exists`-Prüfung: `user_id` der Notiz
gleich `(select auth.uid())`). Die App zeigt den Knopf „✓ erledigt" deshalb
nur an eigenen Einträgen. Lesen, Ändern und Löschen von Haken bleiben wie
bisher.

**Lesen in der App, gefiltert (8. Dezember 2026):** Angemeldet fragt die App
die Übungsstände, den Lern-Zähler und die Haken nach der **Kontokennung**
(`user_id`) — Stand und Zähler folgen damit aufs andere Gerät. Ohne
Anmeldung fragt sie wie bisher nach der Geräte-Kennung (`person_kennung`).
An der Datenbank-Hausregel (Lesen = alle) ändert das nichts: Das Filtern
geschieht in der App.

Dazu im Einzelnen:

- **Der Besitzer kann niemand fälschen oder ändern.** Beim Eintragen prüft
  die Datenbank, dass `user_id` die eigene Kennung ist (`user_id is not
  distinct from (select auth.uid())`). Beim Ändern ist die Spalte `user_id`
  — wie die `id` — gar nicht freigegeben; freigegeben sind nur die Spalten
  mit den eigentlichen Daten.
- **Ändern und Löschen gehen nur bei Einträgen, die man auch lesen darf.**
  Weil „Lesen = alle" gilt, trifft das auf jede Zeile zu, die dem Besitzer
  gehört. Für „niemand" gibt es weder Policy noch `grant`.
- **Alte Einträge ohne Besitzer** (eingetragen vor der Anmeldung, `user_id`
  = leer) **bleiben stehen**: alle dürfen sie lesen, ändern oder löschen
  kann sie niemand.

Umsetzung in `datenbank.sql` **Block 13**: zuerst die Spalte `user_id` plus
Index je Tabelle, dann löscht eine Schleife (über `pg_policies`) **alle**
Policies dieser Tabellen — auch solche, die nicht in der Datei stehen —,
und `revoke` nimmt alle Rechte von `anon` und `authenticated` zurück. Danach
bekommt jede erlaubte Aktion genau eine Policy und per `grant` genau die
passenden Rechte: Lesen = `select` für beide Rollen; Eintragen = `insert`
nur für `authenticated` (dazu USAGE auf dem Nummern-Zähler der id-Spalte);
Ändern = `update` nur auf den Datenspalten, nie `id` und nie `user_id`;
Löschen = `delete` nur für `authenticated`. Der Block ist mehrfach
ausführbar.

Die App ist noch so gebaut wie vorher: Sie trägt Übungsstände und Notizen
als **neue Zeilen** ein (Geschichte) und ändert oder löscht von sich aus
keine Zeilen. Die schärferen Ändern/Löschen-Regeln sorgen nur dafür, dass
jede Besitzerin das kann — und sonst niemand.
