# REVIEW.md — Code-Reviews

Neue Reviews kommen oben in die Datei. Die Spalte Entscheidung bleibt leer und wird von der Nutzerin gefüllt.

---

## Review vom 14.12.2026 — KI-Rückmeldungen im Übungsstand speichern (logik.js + index.html)

Neu: `kiKaestenSammeln` und `kiKaestenAnwenden` in logik.js (reine Funktionen), in index.html an vier Stellen angeschlossen (Sammeln nach jeder fertigen KI-Antwort in `kiTeilPruefen`, mit Speicher-Anstoß; Teil `ki` im Stand-JSON in `speichern`; Wiederherstellen in `standAnwenden`; Leeren in `ansichtLeeren` mit `delete kiStandFrisch[thema]`). Nur fertige, gelungene Antworten werden gemerkt — „Die KI denkt …" und Fehler-Meldungen (rote Randfarbe) nie. 7 neue Tests (zusammen 109, alle grün), TESTS.md Fall 21, script-Tag auf `?v=6`. Keine Datenbank-Änderung: Der Teil `ki` liegt im bestehenden JSON der Spalte `stand` (Tabelle `versuch`, Hausregeln unverändert). DATEN.md Ding 2 aktualisiert (alter Hinweis „KI-Bewertungen werden nicht gespeichert" ist damit erledigt). Geprüft mit `git diff`; Syntax-Check: logik.js und alle 4 Skript-Blöcke fehlerfrei.

### Findings

| Nr | Fund | Datei und Zeile | Schwere | Vorschlag | Entscheidung |
|----|------|-----------------|---------|-----------|--------------|
| 1 | `kiStandMerken` liest `box.style.borderColor` als entscheidendes Merkmal für „Fehler" — steht dort aus irgendeinem Grund ein anderer Text als `var(--farbe-fehler)`, gilt ein Kasten als ok. Die App setzt die rote Farbe aber nur an den zwei bekannten Stellen (Fehler-Anzeige), sonst `''`. | index.html, Funktion `kiStandMerken` | Hinweis | So lassen — die zwei setter-Stellen sind vollständig bekannt und beide liefern nur `var(--farbe-fehler)` oder `''`. | (offen) |
| 2 | In `standAnwenden` wird der Kopier-Knopf über `kiKopierKnopfZeigen` neu erzeugt, wenn der Kasten sichtbar gesetzt wird — die Funktion hängt den Knopf hinter die Box. Beim Wiederherstellen mehrerer Themen (Dropdown-Wechsel) bleibt das Verhalten identisch zum frischen „KI fragen". | index.html, in `standAnwenden` | Hinweis | Kein Handlungsbedarf — nur dokumentiert, dass die Wiederherstellung denselben Weg nimmt wie eine frische Antwort. | (offen) |

### Was gut war

- Keine Schlüssel, Passwörter oder E-Mail-Adressen im Commit.
- Keine Datenbank-Änderung nötig — der Stand-JSON trägt die KI-Rückmeldungen mit; Hausregeln bleiben unberührt.
- Neue Tests mit erfundenen Kästen, netzfrei, datumsfrei, ohne Bildschirm; die Eingabe bleibt in `kiKaestenSammeln` unverändert (separater Test).
- Fehler und Denk-Hinweise werden bewusst nie gespeichert (durch Test abgesichert).
- „Alles zurücksetzen" und Abmelden leeren auch den gemerkten KI-Teil — kein Restbestand im Speicher-JSON.
- script-Tag auf `?v=6` nach der logik.js-Änderung (Frisch-Link-Praxis).

---

## Review vom 14.12.2026 — Zweite Sicherung für Notiz- und Übungsstände-Liste (logik.js + index.html)

Neu: `listeSortieren` und `nurMeineZeilen` in logik.js (reine Funktionen, zweite Sicherung hinter der Datenbank-Antwort), in index.html an zwei Stellen nachgehängt (Notiz-Liste, Übungsstände-Liste), 9 Tests dazu (zusammen 102, alle grün), TESTS.md Fall 19 und 20 (sichtbar), script-Tag noch nicht erhöht — **aber logik.js hat sich geändert, deshalb auf `?v=5` vor dem Push erhöhen.** Geprüft mit `git diff`.

### Findings

| Nr | Fund | Datei und Zeile | Schwere | Vorschlag | Entscheidung |
|----|------|-----------------|---------|-----------|--------------|
| 1 | script-Tag zeigt noch `?v=4`, logik.js hat sich aber geändert (zwei neue Funktionen) — Browser könnten die alte Kopie weiterverwenden, dann fehlt `listeSortieren` und die Listen brechen mit einem Fehler ab. | index.html, Zeile 1506 | muss | Vor dem Push `?v=4` auf `?v=5` erhöhen. | (offen) |

### Was gut war

- Keine Schlüssel, Passwörter oder E-Mail-Adressen im Commit.
- Neue Tests mit erfundenen Zeilen und festen Zeitstempeln aus der Vergangenheit — netzfrei, datumsfrei.
- Die Datenbank macht Sortieren/Filtern weiter; die App prüft nur nach (keine doppelte Logik-Rose).
- `listeSortieren` verändert die Ausgangsliste nicht (separater Test dafür).

---

## Review vom 14.12.2026 — Freundliche Fehler-Sätze (fehlerText in logik.js + 7 Fehlerstellen)

Neu: `fehlerText` in logik.js (macht aus Netz-/Datenbank-Fehlern kurze Sätze in einfacher Sprache, nie technische Details, nie Schlüssel), 12 Tests dazu (zusammen 93, alle grün), 7 Fehlerstellen in index.html nutzen die Funktion, TESTS.md Fall 18, script-Tag auf `?v=4`. Geprüft mit `git diff`; Syntax-Check: alle 4 Skript-Blöcke und logik.js fehlerfrei.

### Findings

| Nr | Fund | Datei und Zeile | Schwere | Vorschlag | Entscheidung |
|----|------|-----------------|---------|-----------|--------------|
| 1 | Die Stelle „kein Datenbank-Client" in `notizMerken` baut ein erfundenes Fehlerobjekt (`{ message: 'connection refused' }`), damit `fehlerText` den Satz „Die Datenbank antwortet gerade nicht" liefert — umständlich, aber im Verhalten richtig. | index.html, Zeile 2890 | Hinweis | So lassen, oder später `fehlerText` einen direkten Zweig für „kein db-Client" geben. | (offen) |

### Was gut war

- Keine Schlüssel, Passwörter oder E-Mail-Adressen im Commit; die Schlüssel-artigen Prüfstrings im Test sind erfunden (ABCDE…, „irgendwas.geheim").
- Alle neuen Tests mit erfundenen Fehlerobjekten, netzfrei, datumsfrei.
- Felder werden auf keinem Fehlerpfad geleert — geleert wird nur nach Erfolg oder bewusst (Zurücksetzen/Abmelden).
- script-Tag auf `?v=4` nach der logik.js-Änderung (Frisch-Link-Praxis).

---

## Review vom 14.12.2026 — Grenzfälle in tests/logik.test.js (+ Reparatur logik.js)

13 neue Tests in 5 Grenfall-Gruppen (Umlaute/Emojis, 1 Zeichen/300 Zeichen, Rand-Leerzeichen, Schaltjahr/unmögliches Datum, leere Schlüsselwort-Liste). Der 31.04.-Test war zuerst rot und deckte einen echten Fehler in `notizDatum` auf: JavaScript dreht unmögliche Angaben still weiter (31.04. → 01.05.) — die Reparatur steht in logik.js (Rundlauf-Prüfung), der Test blieb unverändert. Alle 81 Tests grün. Das script-Tag trägt jetzt `?v=3` (Frisch-Link-Hauspraxis).

### Findings

| Nr | Fund | Datei und Zeile | Schwere | Vorschlag | Entscheidung |
|----|------|-----------------|---------|-----------|--------------|
| 1 | Die neue Rundlauf-Prüfung in `notizDatum` zerschneidet echte Datumsangaben nicht, prüft aber nur Datums-Vorspann gegen Ortszeit — bei Zeitstempeln mit Zeit-Zone (Supabase: `…+00:00`) ist sie bewusst ausgeschaltet. Wer in ferner Zukunft Datumsangaben **ohne** Zone aber mit absichtlicher Zeit-Drehung prüfen will, müsste das dort nachrüsten. | logik.js, Zeilen 112–128 | Hinweis | So lassen — für die App (Notiz-Zeitstempel von Supabase, immer mit Zone) ist das Verhalten genau richtig. | erledigt (Commit a01922a) |

### Was gut war

- Keine Schlüssel, Passwörter oder E-Mail-Adressen im Commit.
- Der rote Test wurde nicht angefasst — Fehler zuerst lokalisiert (logik.js), dann repariert.
- Neue Tests nutzen erfundene Werte, kein Netz, kein heutiges Datum.

---

## Review vom 14.12.2026 — Commit 78c3338 (Notiz-Prüfung nach logik.js)

Geprüft mit `git show HEAD`, weil `git diff HEAD` leer war (alles ist bereits committet). Die 68 automatischen Tests laufen grün. Die drei neuen Tests zu `notizTextPruefen` decken die Grenzfälle gut ab (echter Text, nur Leerraum, leer/null/undefined) — kein bestehender Test wurde verändert.

### Findings

| Nr | Fund | Datei und Zeile | Schwere | Vorschlag | Entscheidung |
|----|------|-----------------|---------|-----------|--------------|
| 1 | `logik.js` wurde in diesem Commit geändert (neue Funktion `notizTextPruefen`), aber die Versionsnummer im script-Tag blieb bei `?v=1`. Nach der Hauspraxis (Frisch-Links) sollte die Nummer bei jeder Änderung steigen, sonst können Browser des Besucherinnen-Kreises die alte `logik.js` aus dem Cache weiterverwenden — dann fehlt ihnen `notizTextPruefen` und der Notiz-Knopf bricht mit einem Fehler ab. | index.html, Zeile 1506 | sollte | Das `?v=1` im script-Tag auf `?v=2` erhöhen (am besten als eigenen kleinen Commit). | erledigt (Commit 15efa05) |
| 2 | Der Notiz-Eintrag (`db.from('notiz').insert(...)`) hat kein `.catch`. Prüft die Datenbank ordnungsgemäß mit `antwort.error`, ist alles gut — aber wenn die Anfrage gar nicht ankommt (Netzwerk weg), sieht die Besucherin keine Meldung, es passiert nur ein unerwarteter Fehler in der Konsole. | index.html, Zeile 2894 | sollte | Ein `.catch` ergänzen, das die gleiche freundliche Meldung zeigt wie die anderen Datenbank-Fehler („⚠️ Notiz nicht gemerkt — bitte noch einmal drücken“). Das ist bestehend, nicht neu in diesem Commit — kann also auch in einem eigenen Schritt kommen. | erledigt (Commit 15efa05) |

### Was gut war

- Keine Schlüssel, Passwörter oder E-Mail-Adressen im Commit.
- Die Notiz-Liste gibt Benutzereingaben sicher aus (`createTextNode`, kein `innerHTML` mit Eingaben).
- Klare Namen (`notizTextPruefen`, `geprueft`) und verständliche Kommentare; die Prüfung wohnt in `logik.js` und ist damit automatisch getestet.
- Das Verhalten von `notizMerken` bleibt für echte Eingaben genau wie vorher (leer nur Leerraum → Meldung, kein Eintrag).

---
