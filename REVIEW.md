# REVIEW.md — Code-Reviews

Neue Reviews kommen oben in die Datei. Die Spalte Entscheidung bleibt leer und wird von der Nutzerin gefüllt.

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
