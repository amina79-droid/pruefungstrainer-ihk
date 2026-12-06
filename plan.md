# plan.md — Punkt: Stand aller drei Themen bleibt erhalten

**Punkt von heute:** Antworten, Ampel, Punkte und die laufende Stoppuhr bleiben
bei allen drei Themen erhalten — beim Wechsel im Browser und beim Neuladen.

**Lage (6.12.2026):** Der letzte Commit (1b9b85b) hat das Herzstück schon
gebaut: `themaWechseln()` ruft für jedes Thema `laden()` auf, das Antworten,
Ampeln, Punkte, Gesamtergebnis und Stoppuhr-Zustand zurückholt. Die Schritte
heute prüfen das durch („Fertig ist er, wenn: Test") und schließen Lücken, die
sich beim Testen zeigen.

## Die Schritte

1. **Test „Themenwechsel ohne Neuladen":** Im Reiter Bearbeiten von Thema 1 (Zuschlagskalkulation) eine Zahl tippen und „Auswerten" drücken, dann über das Dropdown zu Thema 2 und zurück wechseln — Antwort, Ampel und Punkte müssen unverändert da sein.
2. **Test „laufende Stoppuhr beim Wechsel":** Die Stoppuhr von Thema 1 laufen lassen, zu Thema 2 wechseln und wieder zurück — die Uhr darf nicht auf 0 fallen und nicht doppelt so schnell laufen; ein Wechsel darf sie aber auch nicht stoppen.
3. **Test „Neuladen bei allen drei Themen":** Die Seite neu laden und alle drei Themen der Reihe nach besuchen — bei jedem Thema müssen Antworten, Ampel, Punkte und der Uhrstand (auch „läuft gerade") zurückkommen.
4. **Lücken schließen:** Alles, was in den Tests 1–3 abweicht, in kleinen Änderungen an `index.html` reparieren — jeder Fix direkt danach in der App an derselben Stelle nachprüfen.

**Fertig ist der Punkt, wenn:** Alle drei Tests fehlerfrei durchlaufen — dann steht der Punkt aus der Aufgabe ganz.

Jeder Schritt dauert höchstens 45 Minuten.
