# CLAUDE.md — Projekt Prüfungstrainer IHK

## Worum es geht

Die App ist ein Prüfungstrainer für die IHK-Weiterbildung (Technische Betriebswirte und Fachwirte): Sie zeigt echte Prüfungsaufgaben und führt per Klick Schritt für Schritt durch den Lösungsweg — mit Formel, Fundstelle in der Formelsammlung und kurzer Erklärung „Was mache ich — und warum?". Verständlichkeit der Erklärungen hat Vorrang vor jedem anderen Merkmal der App.

## Wichtigste Datei

**SPEC.md** liegt im Projektordner und beschreibt Version 1 (Problem, Nutzer, Funktionen, Bildschirme, Beispieldaten, Fertig-Kriterien). Lies sie vor jeder größeren Aufgabe vollständig.

## Design

- Halte dich bei jeder Änderung an **DESIGN.md**.
- Nutze nur Farben, Schriften und Abstände aus den **Tokens in `styles.css`**. Keine festen Farbwerte im Code.
- Neue Komponenten trägst du **zuerst in DESIGN.md** ein.
- **Öffne keinen Browser und starte keinen Server.** Ich prüfe selbst in der Vorschau.

## Sicherheit

- Schreibe nie Passwörter, Schlüssel oder Tokens in Code-Dateien. Geheimnisse stehen nur in `.env`.
- Lies die `.env` nicht und zeig ihren Inhalt nie an.
- Die `.env` muss immer in der `.gitignore` stehen.
- Lade nichts zu GitHub hoch, ohne mich vorher zu fragen.

## Datenbank

- Die Daten liegen in **Supabase**. Tabellen und Hausregeln stehen in `datenbank.sql`. Jede Änderung an Tabellen schreibst du zuerst als neuen Block in `datenbank.sql` und zeigst ihn mir — ich führe ihn selbst im SQL Editor aus.
- Jede neue Tabelle bekommt **Row Level Security**, Policies und passende Grants.
- Im Code steht nur der **Publishable Key** aus `config.js`. Einen Secret Key (`sb_secret_` oder `service_role`) oder das Datenbank-Passwort schreibst du nie in eine Datei. Die `.env` liest du nicht.
- Nur **erfundene Testdaten**.
- Jeder Block in `datenbank.sql` lässt sich mehrmals ohne Fehler ausführen.
- Neue Spalten, die man ändern darf, bekommen ein eigenes `grant update`.

## Anmeldung

- Die Anmeldung läuft über **Supabase Auth** mit E-Mail und Passwort. Jede Tabelle mit Einträgen hat die Spalte `user_id` mit `default auth.uid()`. In `profile` ist `id` selbst die Nutzer-ID.
- Die Datenbank entscheidet mit den Hausregeln in `datenbank.sql`; die App zeigt nur die erlaubten Knöpfe. Jede Änderung an Hausregeln schreibst du zuerst als neuen Block in `datenbank.sql` und zeigst ihn mir.
- Passwörter speicherst du nie selbst und schreibst sie nie in die Konsole. Die App zeigt nie die E-Mail-Adresse einer anderen Person.
- Nur Testkonten mit meinen eigenen Adressen. Schick selbst keine Anfragen an Supabase, leg keine Konten an und verschick keine Mails. Testen mache ich im Browser.
- Jeder Block in `datenbank.sql` lässt sich mehrmals ohne Fehler ausführen. Neue Spalten, die man ändern darf, bekommen ein eigenes `grant update`.

## KI

- Meine App fragt die KI bei **Ollama Cloud** nur über den Helfer `api/ki.js`. Der Schlüssel steht nur bei Vercel als `OLLAMA_API_KEY`. Im Code steht nur `process.env.OLLAMA_API_KEY` in `api/ki.js`, nie ein Wert, nie im Browser, nie in einer Datei im Ordner. `ollama.com/api/chat` kommt nur in `api/ki.js` vor.
- Kein `vercel env pull`, kein `vercel dev`. Du holst nie Werte von Vercel in den Ordner.
- Der Helfer nimmt nur Angemeldete an, begrenzt Fragen auf 2000 Zeichen und Antworten auf 400 Token und hat ein Limit von 50 Anfragen pro Person in 24 Stunden (Tabelle `ki_nutzung`). Klappt das Zählen nicht, fragt er die KI nicht.
- Modell (aktuell `glm-5.3-flash`), System-Prompt und Antwortlänge stehen nur in `api/ki.js`. Der Browser schickt nur den Text.
- Antworten der KI zeigt die App nur als Text, nie als HTML. Sie lösen nichts aus und ändern keine Daten.
- Schlüssel, Ausweise, Fragen und Antworten kommen nie ins Log oder in die Konsole.
- Du schickst selbst keine Anfragen an Supabase oder Ollama Cloud und legst keine Konten an. Getestet wird im Browser auf der Live-Adresse.
- Keine Pakete, keine `package.json`.

## Testen

- Teile, die nur rechnen oder prüfen, stehen in `logik.js`, ohne `fetch` und ohne Bildschirm. Die Tests stehen in `tests/logik.test.js` und laufen mit `node --test`, ohne Pakete und ohne `npm install`. Leg keine `package.json` an. Liegt schon eine im Ordner, ändere sie nicht, sondern sag es mir und warte.
- Nach jeder Änderung führst du `node --test` aus. Hochgeladen wird nur, wenn alles grün ist.
- Ein Fehler bekommt zuerst einen Test, der rot ist. Erst dann reparierst du.
- Einen bestehenden Test änderst du nie, nur damit er grün wird. Ist ein Test falsch, sagst du es mir und wartest.
- Tests schicken keine Anfragen ins Netz, auch nicht an eine KI. Antworten von außen stellst du mit erfundenen Daten nach. Tests hängen nie vom heutigen Datum oder der Uhrzeit ab. Braucht eine Funktion „heute", bekommt sie es als Parameter.
- `pruefen/hausregeln.mjs` führst du nie selbst aus. Es spricht mit meiner echten Datenbank, das starte ich. Es fasst nur Zeilen an, deren Text mit „Test von außen" beginnt. Prüfprogramme heißen nie `*.test.*` und liegen nie in einem Ordner `test/`.
- Änderungen an der App lasse ich vor dem Speichern mit einem Review prüfen. Beim Review änderst du nur `REVIEW.md`. Schlüssel, Passwörter und E-Mail-Adressen kommen nie hinein. Ich entscheide, was übernommen wird.
- `TESTS.md` ist mein Testplan für alles, was man sehen muss. Neue Funktionen bekommen dort neue Fälle.
- Testdaten sind erfunden, E-Mail-Adressen nur mit `@example.com`.

## Regeln für den Umgang

- Antworte auf Deutsch und in einfacher Sprache — die Nutzerin ist Anfängerin.
- Baue immer nur **einen Schritt** pro Runde und erkläre danach in 3 Sätzen, was du gemacht hast.
- Nutze nur **erfundene Beispieldaten** (keine echten Prüfungsaufgaben oder Firmendaten).
- Halte dich an **Version 1 aus SPEC.md**. Frag nach, bevor du etwas Größeres hinzufügst (z. B. KI-Bewertung, Login, weitere Themen — das ist laut SPEC alles „später").
